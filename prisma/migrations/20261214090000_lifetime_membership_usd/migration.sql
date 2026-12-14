-- Preserve the original currency of immutable receipts.
ALTER TABLE club_payment_event ADD COLUMN amount_usd numeric(10,2)
  CHECK (amount_usd >= 0 AND (amount_usd IS NULL OR amount_mur IS NULL));

-- A correction supersedes only its own term. Cup entries and fee waivers
-- never buy lifetime membership. Keep the original receipts in the ledger.
CREATE VIEW club_lifetime_payment AS
SELECT DISTINCT ON (kid_id) *
FROM (
  SELECT DISTINCT ON (kid_id, term) *
  FROM club_payment_event
  WHERE term NOT LIKE 'cup-%'
  ORDER BY kid_id, term, recorded_at DESC, id DESC
) latest
WHERE status = 'paid'
ORDER BY kid_id, recorded_at DESC, id DESC;
