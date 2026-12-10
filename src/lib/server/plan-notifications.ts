import { randomUUID } from "node:crypto";
import type pg from "pg";
import { getDatabase } from "./db";
import { sendMail } from "./email";
import { getSiteUrl } from "../email/client";
import { formatDay, statusLabels, type TaskStatus } from "../plan";

// The task team requested by Andras. Server-only: not part of public page data.
export const taskNotificationRecipients = [
  "onody.dora@gmail.com",
  "tamas.kovacs@sunrise.ch",
  "niki.este.2022@ksz.edu-zg.ch",
  "andras@hejj.xyz",
];

type Mail = { to: string[]; subject: string; text: string };
/** Must run inside the task transaction: a failed save never queues an email. */
export async function queueTaskNotification(db: pg.PoolClient, taskId: string, actor: string, action: "created" | "changed" | "commented", detail: string) {
  // Explicitly enabled in production; local/preview edits must not mail the team.
  if (process.env.PLAN_TASK_EMAILS_ENABLED !== "true") return null;
  const result = await db.query<{ text: string; status: TaskStatus; due_on: string | null; owner: string; milestone: string; author: string }>(`
    SELECT t.text,t.status,t.due_on::text,COALESCE(p.name,'Unassigned') AS owner,m.title AS milestone,
      COALESCE((SELECT name FROM plan_person WHERE email=$2),(SELECT name FROM branding_access WHERE email=$2),$2) AS author
    FROM plan_task t JOIN plan_milestone m ON m.id=t.milestone_id LEFT JOIN plan_person p ON p.id=t.owner_id WHERE t.id=$1`, [taskId, actor]);
  const task = result.rows[0];
  if (!task) throw new Error("Cannot notify about a missing task.");
  const label = action === "created" ? "New task" : action === "commented" ? "New task comment" : "Task changed";
  const verb = action === "created" ? "created a task" : action === "commented" ? "commented on a task" : "changed a task";
  const payload: Mail = {
    to: taskNotificationRecipients,
    subject: `${label}: ${task.text.replace(/\s+/g, " ").slice(0, 90)} — Sunset Duckies`,
    text: `${task.author} ${verb}.\n\n${task.text}\n\nOwner: ${task.owner}\nDue: ${task.due_on ? formatDay(task.due_on) + " " + task.due_on.slice(0, 4) : "Not set"}\nStatus: ${statusLabels[task.status]}\nGroup: ${task.milestone}${detail ? `\n\n${detail}` : ""}\n\nOpen task: ${getSiteUrl()}/branding-plan/tasks/${taskId}\n\nSunset Duckies`,
  };
  const id = randomUUID();
  await db.query("INSERT INTO plan_task_notification(id,task_id,payload) VALUES($1,$2,$3)", [id, taskId, JSON.stringify(payload)]);
  return id;
}

async function deliverTaskNotification(id: string) {
  const db = await getDatabase().connect();
  try {
    await db.query("BEGIN");
    const result = await db.query<{ payload: Mail }>(`SELECT payload FROM plan_task_notification
      WHERE id=$1 AND sent_at IS NULL AND attempts=0 FOR UPDATE SKIP LOCKED`, [id]);
    const row = result.rows[0];
    if (row) {
      const providerId = await sendMail(row.payload, { idempotencyKey: `plan-task/${id}` }).catch(() => null);
      await db.query(`UPDATE plan_task_notification SET attempts=1,first_attempt_at=now(),provider_id=$2::text,
        sent_at=CASE WHEN $2 IS NOT NULL THEN now() END,
        last_error=CASE WHEN $2 IS NULL THEN 'Email delivery unavailable.' END WHERE id=$1`, [id, providerId]);
    }
    await db.query("COMMIT");
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  } finally { db.release(); }
}

/** Delivery trouble must never turn a committed task save into a retryable error. */
export async function sendQueuedTaskNotification(id: string | null) {
  if (!id || process.env.PLAN_TASK_EMAILS_ENABLED !== "true") return;
  try { await deliverTaskNotification(id); }
  catch { console.error("Could not complete the task notification."); }
}
