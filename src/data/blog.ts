import type { ShareConfig } from "../lib/share-media";
import { site } from "./site";
import { cupContentPlan } from "./cup-content-plan";
import { cupEventPlan } from "./cup-event-plan";
import type { EventPlan } from "../lib/event-plan";

// Posts with Nextcloud media use the checked-in filenames as an offline fallback.

export interface BlogIllustration {
  src: string;
  alt: string;
  caption: string;
}

export interface BlogGif {
  src: string;
  poster: string;
  alt: string;
  caption: string;
  sourceUrl: string;
  credit: string;
  width: number;
  height: number;
}

export interface BlogPostSection {
  title: string;
  accent: "coral" | "teal" | "sun" | "pink" | "lilac";
  body: string;
}

export interface BlogRoll {
  title: string;
  titleAccent: string;
  photos: { slug: string; alt: string }[];
  clips: { slug: string; title: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  titleAccent: string;
  kicker: string;
  dateLabel: string;
  dateISO: string;
  location: string;
  excerpt: string;
  facts: { value: string; label: string }[];
  intro: string[];
  sections: BlogPostSection[];
  eventPlan?: EventPlan;
  outro?: string;
  heroImage?: string;
  cover?: BlogIllustration;
  storyImage?: BlogIllustration;
  gif?: BlogGif;
  heroGlyphs?: string;
  cta: {
    kicker: string;
    title: string;
    titleAccent: string;
    body: string | string[];
    photo?: BlogIllustration;
    invitation?: string;
    signoff?: string;
    primary: { label: string; href: string; external?: boolean };
    secondary?: { label: string; href: string };
  };
  media?: ShareConfig & { shareUrl: string };
  /** Club photos and clips (public/media/logbook/roll/<slug>…) shown as the post's roll. */
  roll?: BlogRoll;
}

export const blog = {
  name: "The Logbook",
  tagline:
    "Field notes from the Duckies, from the shorebreak at Tamarin to the reefs off Le Morne.",
  posts: [
    {
      slug: "follow-the-swell",
      title: "One semester",
      titleAccent: "following the swell",
      kicker: "A note from Andras",
      dateLabel: "14 December 2026",
      dateISO: "2026-12-14",
      location: "Tamarin & Le Morne, Mauritius",
      excerpt: "We picked a date for the Cup. The ocean gave us a flat day. Next semester, we’re letting the waves pick our training days.",
      facts: [
        { value: "1 semester", label: "to try this out" },
        { value: "7–15", label: "roughly the age of the crew" },
        { value: "Little Reef", label: "on a one-metre day" },
        { value: "WhatsApp", label: "when and where to meet" },
      ],
      intro: [
        "One of my favourite things about this year was watching the parents get better at surfing. You go in to help your kid catch a wave and a few months later you’re both paddling out to the reef.",
        "On Mondays and Fridays we’d warm up together on the sand in Tamarin. Then some families would head for the shorebreak and others would paddle out to Dal. Then came the early mornings in La Gaulette, loading boards onto boats for Little Reef. Some kids were working on their first take-off. Others wanted to know how to get one more turn out of a wave.",
        "It’s a lot to put together twice a week. You need parents in the water, someone to coach, and on boat days you’ve got to line up the crew and the instructors. Then you need waves. Anyone who was at our very flat Cup this year knows how much say we get in that last bit.",
      ],
      sections: [
        {
          title: "Good news for the bay",
          accent: "sun",
          body: "Local surf schools have offered to put together regular sessions for kids at Tamarin Bay. I’m really happy about that. Having a familiar spot and seeing the same friends every week is a big part of what got our kids hooked. The details are still taking shape and I can’t wait to see what the schools come up with.",
        },
        {
          title: "Even if it’s six in the morning",
          accent: "teal",
          body: "For one semester, Sunset Duckies is giving up the Monday and Friday slot. We’ll go when the swell suits the kids. That might mean a 6am boat to Little Reef or Manawa at Le Morne, a paddle out at Dal around lunchtime, or an afternoon at Blackstone or Tamarin Bay. There’s no set number of sessions a week. We’ll share the plan on WhatsApp, including where to meet and whether we’re paddling or taking a boat.",
        },
        {
          title: "What can your duckie ride already?",
          accent: "coral",
          body: "Think Little Reef on a day when the waves are about a metre. Can your child pick one, catch it and ride along the face? That’s roughly where we’re starting. The crew will mostly be aged 7 to 15. There’s no need to have a great cutback or a heat under your belt. If you’re still working on standing up in the whitewater, a local surf school is a good place to start.",
        },
        {
          title: "What happens after the take-off?",
          accent: "lilac",
          body: "That’s the bit I’m excited about. Where can you find speed on this wave? Can you make it past that section and get another turn in? And if you’ve got two minutes left in a heat, do you take the next wave or let it go? We want kids who love those questions to get a proper go at performance surfing. For some, that might lead to competing here in Mauritius and eventually overseas.",
        },
        {
          title: "Already chipped in? You’re in for life.",
          accent: "sun",
          body: `If you paid for club membership this year or in an earlier semester, you’re a lifetime member. No top-up, no renewal. New families pay ${site.membership.feeLabel}. ${site.membership.fundingNote}`,
        },
      ],
      outro: "Thanks to every parent who got wet, the boat crews from La Gaulette and the coaches who took the kids out this year. Let’s give it a semester and see where the waves take us.",
      cover: {
        src: "/media/logbook/roll/little-reef-paddle-out.webp",
        alt: "Young Duckies paddling out over Little Reef at first light.",
        caption: "Little Reef, Le Morne. Sometimes the Sunset Duckies are up for sunrise.",
      },
      roll: {
        title: "A day at",
        titleAccent: "Little Reef",
        photos: [{ slug: "little-reef-lineup", alt: "The crew waiting for a set at Little Reef." }],
        clips: [
          { slug: "little-reef-kids-on-wave", title: "Sharing a wave" },
          { slug: "little-reef-long-wave", title: "One long ride at Little Reef" },
        ],
      },
      cta: {
        kicker: "Joining the crew",
        title: "Where does your",
        titleAccent: "duckie surf?",
        body: "Tell us about the waves your child rides and what they’d like to work on. One parent or guardian from each family joins us in the water for the whole session, including the first one.",
        primary: { label: "Talk to us on WhatsApp", href: site.whatsappUrl, external: true },
        secondary: { label: "How to join", href: "/#how-to-join" },
      },
    },
    cupEventPlan,
    cupContentPlan,
    {
      slug: "h2-2026-wrap-up",
      title: "H2 2026:",
      titleAccent: "look at those duckies go",
      kicker: "Club wrap-up · H2 2026",
      dateLabel: "November 2026",
      dateISO: "2026-11-21",
      location: "Tamarin, Mauritius",
      excerpt:
        "Sunrise boat trips, the Duckies Cup and our usual Mondays and Fridays in Tamarin. My favourite part has been watching the kids and their parents get better together.",
      facts: [
        { value: "Tamarin Bay", label: "our regular spot" },
        { value: "Le Morne", label: "surf trips" },
        { value: "Sunrise Duckies", label: "early mornings on the boat" },
        { value: "Mon + Fri", label: "parents and kids in the water" },
      ],
      intro: [
        "Most Mondays and Fridays in Tamarin start with me doing my mobility exercises on the sand. The kids join in, then everyone goes looking for their board. The little duckies head for the beach break with their parents. The more advanced ones paddle out to Dal, the wave out on the reef.",
        "There’s plenty to learn right there at the beach break. When you’re little and you spot a wave you want, it’s easy to miss the surfer already riding it. That’s where having your mum or dad in the water with you helps. They can point out who’s coming through and help you leave them room. Knowing when to let a wave go is part of learning to surf safely here.",
        "This was the first semester it felt like we’d really found our rhythm. I’m there as a parent too, lending a hand and giving the little duckies and their parents a shout when they catch one. One of the nicest things about teaching your own kid is that you see first hand how they become better - and fast. Thanks to all the parents who keep getting in.",
        "We also took the bigger kids to Le Morne this semester. The crews from La Gaulette took us out by boat, and we had specialist surf instructors with us for those sessions. Manawa, Little Reef, One Eye, Anker, Passage Ambulante. Those are all waves at Le Morne, and getting the bigger duckies out to see them took a bit more than turning up at the beach with a board. Lot of courage in these kids, I'm super impressed.",
        "Thank you to the boat crews, the instructors and everyone who helped organise those special sessions.",
      ],
      sections: [
        {
          title: "A heat with your mates",
          accent: "sun",
          body: "The Cup was a flat day this year, but we made the most of it, with plenty of competition activities on land and everyone having so much fun. Plus everyone was a winner - granola, stickers, posters, tshirt, and much more. Thank you to everyone who volunteered to put it on and helped make the day so special.",
        },
        {
          title: "Chipping in",
          accent: "lilac",
          body: "This was our first year putting money together to pay for the things we shared. We used everything families chipped in this semester. About two thirds went on the Cup shirts, stickers, poster and granola. The other third paid for boats and specialist surf coaches for our trips to Le Morne. If chipping in is a stretch for your family, come talk to me privately. We’ll sort it out.",
        },
      ],
      cover: {
        src: "/media/logbook/semester-cover.webp",
        alt: "The Sunset Duckies crew with their boards on Tamarin beach at dusk.",
        caption: "The crew at Tamarin. From the club photo archive, May 2026.",
      },
      roll: {
        title: "From the club",
        titleAccent: "photo archive",
        photos: [
          { slug: "warm-up-circle", alt: "The Duckies warming up in a circle under the big tree." },
          { slug: "cup-grey-goose-heat", alt: "Two parents sharing a wave in the grey goose heat at Cup Vol. 01." },
          { slug: "little-reef-paddle-out", alt: "Duckies paddling out over Little Reef at first light." },
        ],
        clips: [
          { slug: "little-reef-kids-on-wave", title: "From the archive: the kids at Little Reef" },
          { slug: "three-on-a-wave", title: "Three on one wave" },
        ],
      },
      cta: {
        kicker: "2027",
        title: "Plans for",
        titleAccent: "next year",
        photo: {
          src: "/media/logbook/semester-water.webp",
          alt: "A parent wades into the water with a board while the kids surf behind.",
          caption: "Tamarin, March 2026 · Photo by Bron",
        },
        body: [
          "Next year I’d love to see more Mauritian kids paddling out with the expat kids on Mondays and Fridays. To welcome more families, we need a few more volunteers in the water who can coach us parents while we teach our own kids.",
          "I think about the crews from La Gaulette who took our bigger duckies out this year. Give it ten years and maybe one of those same duckies will be taking a younger kid out to Little Reef for the first time.",
          "Our time here is borrowed. My family might be in Mauritius for another year or two, and I’d love to spend that time running the club alongside a local surf instructor who wants to take it over. Sunset Duckies will always be a nonprofit run by volunteers.",
          "If you’ve got roots here and want to give back, the commitment is to show up every Monday and Friday, plan the sessions and help parents figure out what their kids are ready for next. I’d be there to help as you take the lead.",
          "I’d love for families to be able to count on those two afternoons long after we leave. And yes, I hope one day we’ll get to cheer on a duckie from our beach break surfing for Mauritius on the world stage.",
        ],
        invitation: "December update — our plans have changed. We’re following the swell for one semester. Read the new surf plan before heading to the bay.",
        signoff: "Sunset… Duckies!",
        primary: { label: "Read the new surf plan", href: "/blog/follow-the-swell" },
      },
    },
    {
      slug: "new-semester-2026",
      title: "We're back:",
      titleAccent: "new semester, new rules",
      kicker: "Club update · Vol. 03",
      dateLabel: "September 2026",
      dateISO: "2026-09-03",
      location: "Tamarin, Mauritius",
      excerpt:
        "One open kickoff, semester membership, one parent from every family in the water, Estelle joining the brand work, and a competition planned for October.",
      facts: [
        { value: "11 Sep", label: "kickoff · 4-6pm · open to all" },
        { value: "Rs 3k / 5k", label: "one kid / family · semester" },
        { value: "1 parent", label: "every family · in the water" },
        { value: "October", label: "next competition planned" },
      ],
      intro: [
        `December update — the September fees and timetable below are historical. Membership is now ${site.membership.feeLabel}. ${site.membership.paidNote}`,
        "Hope you had a great summer. We missed you soo much. Looking down, I think my belly could also use some training :D. So let's get down to business.",
      ],
      sections: [
        {
          title: "Membership is a commitment",
          accent: "teal",
          body: "Membership is Rs 3,000 per semester for one child, or Rs 5,000 for a family. The fee is part of a commitment from all of us: we take the club seriously, and we need the duckies and parents to do the same. After the kickoff, our regular Monday and Friday training from 4-6pm will be for members only.",
        },
        {
          title: "Everyone is invited on 11 September",
          accent: "sun",
          body: "We are starting the semester with a kickoff on Friday 11 September from 4-6pm. This session is open to everyone, and it can be the free first session for new duckies. We had too many gnarly situations last semester, so every family must have at least one parent or guardian in the water for the full session, including that first one. We will share the final details in the WhatsApp group.",
        },
        {
          title: "Estelle is joining the brand crew",
          accent: "coral",
          body: "Estelle, the daughter of a good friend of mine from Switzerland, is travelling to Mauritius for an internship with Sunset Duckies. Yes, we are officially importing Swiss talent :D. She will help us take the brand to the next level and contact everyone who joins the club.",
        },
        {
          title: "A competition is coming in October",
          accent: "lilac",
          body: "We are planning the next Sunset Duckies competition for October. The date and format are still being worked out, and we will share them as soon as they are ready.",
        },
      ],
      outro:
        "For now, save Friday 11 September. If you join the club, expect a hello from Estelle too.",
      cover: {
        src: "/media/logbook/semester-cover.webp",
        alt: "The Sunset Duckies crew with their boards on Tamarin beach at dusk.",
        caption: "The crew, the boards, the last light. Monday and Friday, from 11 September.",
      },
      storyImage: {
        src: "/media/logbook/semester-water.webp",
        alt: "A parent wades into the shallows with a board while Duckies play in the water behind.",
        caption: "One parent from every family in the water. That is the deal.",
      },
      gif: {
        src: "/media/logbook/surfing-duck.gif",
        poster: "/media/logbook/surfing-duck-poster.webp",
        alt: "A yellow cartoon duck surfing a little wave.",
        caption: "Current mood: back on the board.",
        sourceUrl: "https://tenor.com/view/duck-surfing-gif-11348510",
        credit: "Duck Surfing · Tenor",
        width: 240, height: 240,
      },
      heroGlyphs: "🌅 → 🦆 → 🏆",
      roll: {
        title: "The sessions,",
        titleAccent: "so far.",
        photos: [
          { slug: "sunset-ride-arms-out", alt: "A Duckie rides a small evening wave towards the camera, arms out, under a sunset sky." },
          { slug: "riding-the-shore", alt: "Riding a wave along the shore, filao trees behind." },
          { slug: "into-the-dusk", alt: "Duckies carrying their boards into the water at dusk." },
          { slug: "warm-up-circle", alt: "Warm-up circle on the sand under the big tree." },
          { slug: "evening-glide", alt: "Evening glide across a glassy wave, sun rays on the water." },
          { slug: "first-waves-blue-sky", alt: "A kid on a soft-top rides a small wave under blue sky and clouds." },
        ],
        clips: [
          { slug: "long-ride", title: "A long ride to the sand" },
          { slug: "coach-push", title: "Coach push-off" },
          { slug: "three-on-a-wave", title: "Three on one wave" },
        ],
      },
      cta: {
        kicker: "Kickoff + membership",
        title: "Come back to the",
        titleAccent: "water",
        body: "Join the WhatsApp group for the kickoff details. Everyone who joins the club will also hear from Estelle during her internship.",
        primary: { label: "Open the WhatsApp group", href: site.whatsappUrl, external: true },
        secondary: { label: "How membership works", href: "/#how-to-join" },
      },
    },
    {
      slug: "le-morne-reef-tour",
      title: "Duckies on tour:",
      titleAccent: "the Le Morne reef",
      kicker: "Club trip · Vol. 01",
      dateLabel: "June 2026",
      dateISO: "2026-06-10",
      location: "Le Morne, Mauritius",
      excerpt:
        "We swapped the Tamarin shorebreak for a boat day at the island's wildest corner — snorkelling over the Le Morne reef, watching One Eye peel, and learning what the mountain remembers.",
      facts: [
        { value: "Boat day", label: "down the west coast" },
        { value: "Le Morne", label: "south-west tip" },
        { value: "Reef snorkel", label: "lagoon + passes" },
        { value: "One Eye", label: "a world-class left" },
      ],
      intro: [
        "Monday and Friday, 4pm, Tamarin Bay. This time we loaded the duckies onto a boat and pointed south.",
        "Le Morne: basalt mountain, turquoise lagoon, the best waves on the island — about 40 minutes down the coast.",
      ],
      sections: [
        {
          title: "Down the coast",
          accent: "teal",
          body: "Out of the bay, past the salt pans and fishing boats, the mountain growing the whole way down. By the time we crossed into the Le Morne lagoon every duckie was hanging off the side calling out fish.",
        },
        {
          title: "Faces in the water",
          accent: "sun",
          body: "Masks on, fins on, over the side. Parrotfish, needlefish, the odd squeal when something bigger cruised past. Half the crew didn't want to get back on the boat.",
        },
        {
          title: "Wave school, no paddling required",
          accent: "coral",
          body: "Near the passes we watched One Eye peel — one of the best lefts alive, over the same reef the kids had just been swimming. Two sessions a week in the Tamarin whitewater leads exactly here.",
        },
        {
          title: "What the mountain remembers",
          accent: "lilac",
          body: "Le Morne Brabant is a UNESCO Heritage site — once a refuge for escaped slaves who chose its cliffs over capture. We took a quiet minute under it. Knowing the story is part of being a local crew.",
        },
      ],
      outro:
        'Back in the bay by sunset, salty and fried. New answer to “why do we train twice a week?” — because one day, that reef.',
      cover: {
        src: "/media/logbook/reef-cover.webp",
        alt: "Drone view of Duckies and their coach sitting on boards over the turquoise Little Reef.",
        caption: "The lineup from above: Duckies on the reef, 4 June.",
      },
      heroGlyphs: "⛰️ → 🚤 → 🤿",
      roll: {
        title: "Straight off the",
        titleAccent: "boat.",
        // The lineup shot is the cover, and the other stills are frames of the clips: one picture, once.
        photos: [
          { slug: "little-reef-paddle-out", alt: "Duckies paddling out over the reef at first light." },
        ],
        clips: [
          { slug: "little-reef-kids-on-wave", title: "Little Reef: kids on a wave" },
          { slug: "little-reef-long-wave", title: "Little Reef: the long wave" },
          { slug: "little-reef-over-the-reef", title: "Over the coral" },
        ],
      },
      cta: {
        kicker: "Next trip",
        title: "Your duckie on the",
        titleAccent: "next boat?",
        body: "Club trips are for members, and joining is four short steps. Say hi in the WhatsApp group and we'll take it from there.",
        primary: { label: "Join the crew", href: site.whatsappUrl, external: true },
        secondary: { label: "How to join the club", href: "/#join" },
      },
    },
    {
      slug: "project-molt-brand-exercise",
      title: "Project Molt:",
      titleAccent: "building the brand",
      kicker: "Brand exercise · Vol. 02",
      dateLabel: "August 2026",
      dateISO: "2026-08-29",
      location: "Tamarin, Mauritius",
      excerpt:
        "Sunset Duckies started as a surf club. Project Molt asks whether it can also become a product brand built around quality, local work and communities that can shape it for themselves.",
      facts: [
        { value: "4 ideas", label: "developed first" },
        { value: "1 product", label: "chosen from evidence" },
        { value: "31 Oct", label: "Tamarin launch" },
        { value: "28 Feb", label: "global plan" },
      ],
      intro: [
        "Sunset Duckies grew from afternoons in the water, families helping each other and kids learning to surf. We are now exploring whether that same community can build useful, high-quality products for surfers and surf families.",
        "We are calling the exercise Project Molt. Tamarin is the first test, but the aim is a model that other surf communities can make their own rather than a copy of Mauritius dropped somewhere else.",
      ],
      sections: [
        {
          title: "Start with four",
          accent: "teal",
          body: "We will develop four product ideas to the same level, put them in front of families, kids, likely buyers and makers, then choose one from what we learn. No favourite gets a head start.",
        },
        {
          title: "Make and launch one",
          accent: "sun",
          body: "The selected idea becomes a small proof of concept made with local people where possible. We will build interest before launching it alongside a surf competition at the end of October, then record what sold, what failed and what people would change.",
        },
        {
          title: "Learn what can travel",
          accent: "coral",
          body: "The Tamarin pilot runs through February. By then we need real product standards, working economics, a local handover model and a plan for how another surf community could start without losing its own identity.",
        },
      ],
      outro:
        "The first job is deliberately small: make the four product ideas equally clear by 7 September. The interviews and the evidence come next.",
      cover: {
        src: "/media/logbook/molt-cover.webp",
        alt: "Two Duckies on the beach holding a heart-shaped cake.",
        caption: "Something baked, something shared. The brand exercise starts from here.",
      },
      storyImage: {
        src: "/media/logbook/molt-workshop.webp",
        alt: "Four soft-top surfboards painted by the Duckies, seen from above.",
        caption: "Product design, Duckies edition: four boards, four artists, no brief.",
      },
      gif: {
        src: "/media/logbook/thinking-duck.gif",
        poster: "/media/logbook/thinking-duck-poster.webp",
        alt: "A cartoon duck raises an eyebrow, thinking it over.",
        caption: "When someone says they already know which idea will win.",
        sourceUrl: "https://tenor.com/view/huh-raised-eyebrow-hm-think-chris-p-duck-gif-11545850",
        credit: "Chris P. Duck · via Tenor",
        width: 498, height: 280,
      },
      heroGlyphs: "4 → 1 → 🌍",
      cta: {
        kicker: "The working brief",
        title: "Follow",
        titleAccent: "Project Molt",
        body: "The workspace holds the vision, the plan, the three weeks onsite and the working documents, from the first four ideas through the Tamarin pilot.",
        primary: { label: "Open the workspace", href: "/branding-plan" },
        secondary: { label: "See the four product areas", href: "/product-ideas" },
      },
    },
    {
      slug: "cup-vol-2-friday-16-october",
      title: "Cup Vol. 02:",
      titleAccent: "Friday 16 October",
      kicker: "Save the date · Vol. 02",
      dateLabel: "17 September 2026",
      dateISO: "2026-09-17",
      location: "Tamarin Bay, Mauritius",
      excerpt:
        "The second Sunset Duckies Cup is a Friday: 16 October, Tamarin Bay. Heats for every level, crowns for the Duckie King and Queen, a grey goose heat for the parents — and something cooking for the day.",
      facts: [
        { value: "Fri 16 Oct", label: "one day, Tamarin Bay" },
        { value: "Heats of 4", label: "every level surfs" },
        { value: "Grey goose", label: "the parents' heat" },
        { value: "Fri 25 Sep", label: "registration opens" },
      ],
      intro: [
        "Vol. 01 was a Sunday in May: rashies, heats, a BBQ and a bonfire that went on longer than planned. Vol. 02 takes the Friday training slot and turns it into a whole afternoon.",
        "Same beach, sharpened by everything the first Cup taught us — colour-coded rashies, four to a heat, an earlier start, gazebos and more food.",
      ],
      sections: [
        {
          title: "Every Duckie surfs",
          accent: "coral",
          body: "Divisions by age, a heat for everyone, prizes for more than the best wave. Ducklings get playful tick-box scoring; ducks get real points. Nobody sits on the sand all afternoon.",
        },
        {
          title: "The grey goose heat",
          accent: "teal",
          body: "One heat for the parents. Same rules, same judges, considerably less grace. If you have been paddling out at Le Morne on Sunday mornings, this is where it counts.",
        },
        {
          title: "Something is in the oven",
          accent: "sun",
          body: "The club is cooking something for the day — literally. First taste for club families at Friday training in two weeks; the full reveal is at the Cup, before the crowns.",
        },
        {
          title: "Registration opens 25 September",
          accent: "pink",
          body: "Sign-up goes out in the parents' WhatsApp group next Friday. Judges, beach marshals and BBQ hands: we need you too, and the volunteer roles are on the Cup page.",
        },
      ],
      outro:
        "Block the afternoon, tell the grandparents, and see you Friday in the water.",
      cover: {
        src: "/media/logbook/cup-vol-2-cover.webp",
        alt: "The whole club lined up behind their colourful surfboards on Tamarin beach at sunset.",
        caption: "The lineup after a Friday session. Multiply by a Cup.",
      },
      heroGlyphs: "🏆 → 🦆 → 🔥",
      roll: {
        title: "Vol. 01,",
        titleAccent: "in pictures.",
        photos: [
          { slug: "cup-the-final", alt: "The Final at sunset: a Duckie riding a wave in silhouette under a dramatic sky." },
          { slug: "cup-arms-out", alt: "A Duckling rides the whitewater to the beach, arms out." },
          { slug: "cup-final-golden-hour", alt: "A finalist rides a wave under a golden evening sky." },
          { slug: "cup-grey-goose-heat", alt: "Two parents in wetsuits ride the same wave in the grey goose heat." },
          { slug: "cup-boards-on-the-sand", alt: "Soft-top boards laid out in a row on the sand before the heats." },
          { slug: "cup-duck-heat", alt: "A Duck in a pink rashie rides a wave in front of the beach, arms out." },
          { slug: "cup-beach-sprint", alt: "Duckies sprint along the shoreline in a beach game." },
          { slug: "cup-the-crew", alt: "The whole club with their boards on Tamarin beach after Cup Vol. 01, arms up." },
        ],
        clips: [
        ],
      },
      cta: {
        kicker: "Cup Vol. 02",
        title: "Everything about",
        titleAccent: "the day",
        body: "Format, divisions, what changed since Vol. 01 and the volunteer roles are on the Cup page. Registration is in the WhatsApp group from 25 September.",
        primary: { label: "The Cup Vol. 02 page", href: "/sunset-duckies-cup-vol-2" },
        secondary: { label: "The gallery (members)", href: "/gallery" },
      },
    },
    {
      slug: "le-morne-dawn-patrol",
      title: "Dawn patrol:",
      titleAccent: "the parents at Le Morne",
      kicker: "Grey goose training · July",
      dateLabel: "July 2026",
      dateISO: "2026-07-12",
      location: "Le Morne, Mauritius",
      excerpt:
        "One Sunday in July the parents drove south early, paddled out under the mountain and put a drone up. The Duckies had the beach. Everyone came home happy.",
      facts: [
        { value: "Sun 12 Jul", label: "one early session" },
        { value: "Le Morne", label: "under the mountain" },
        { value: "4K", label: "from the drone" },
        { value: "0 kids", label: "in the lineup" },
      ],
      intro: [
        "Sunset Duckies is a club for kids. It is also, quietly, a club for their parents — the ones who stand in the whitewater every Monday and Friday and never get a wave of their own.",
        "So on 12 July a handful of them left Tamarin early, parked under Le Morne Brabant and paddled out before the wind.",
      ],
      sections: [
        {
          title: "Under the mountain",
          accent: "teal",
          body: "Glassy, green and a little bigger than it looked from the beach. Long lefts peeling over the reef with the mountain filling the sky behind — the wave the reef tour showed the Duckies from a boat in June.",
        },
        {
          title: "The drone's view",
          accent: "sun",
          body: "A DJI over the lineup at 4K: Arjon, David, Teo and Andras each got a wave on camera. The best frames are on the gallery page and the clips will show up on Instagram in the run-up to the Cup.",
        },
        {
          title: "Meanwhile, on the beach",
          accent: "coral",
          body: "Bron had the Duckies on the sand — a beach that looks, from above, like a postcard nobody would believe. Sandcastles and an empty lagoon while the parents surfed.",
        },
        {
          title: "Why it matters",
          accent: "lilac",
          body: "The grey goose heat at Cup Vol. 02 is one heat for the parents, same rules, same judges. Consider this the training log. Bring your best Le Morne wave to Tamarin on 16 October.",
        },
      ],
      outro:
        "Back in Tamarin with sand in the car and Duckies asking when it is their turn. Soon.",
      cover: {
        src: "/media/logbook/le-morne-dawn-cover.webp",
        alt: "Drone view over the Le Morne lagoon at sunrise, a surfer paddling and the mountain behind.",
        caption: "The lineup from above, 12 July, before the wind.",
      },
      heroGlyphs: "🌄 → 🏄 → 🚁",
      roll: {
        title: "From the",
        titleAccent: "drone.",
        photos: [
          { slug: "le-morne-green-wall", alt: "A surfer rides a glassy green wave at Le Morne, seen from the drone." },
          { slug: "le-morne-arjon-drop", alt: "A surfer on a red board drops into a Le Morne wave, whitewater behind." },
          { slug: "le-morne-point-from-above", alt: "The sandy point at Le Morne from above: turquoise lagoon, filao trees and a small boat." },
          { slug: "le-morne-sandcastles", alt: "Two Duckies and a parent on the empty Le Morne beach, seen from the drone." },
          { slug: "reef-foam-from-above", alt: "Whitewater spreading over the Le Morne reef, seen from a low-flying drone." },
        ],
        clips: [
          { slug: "le-morne-arjon", title: "Le Morne, the parents' turn" },
          { slug: "le-morne-from-above", title: "The beach from above" },
        ],
      },
      cta: {
        kicker: "Cup Vol. 02",
        title: "The grey goose heat",
        titleAccent: "is on 16 October",
        body: "One heat for the parents at Cup Vol. 02, Friday 16 October at Tamarin Bay. Registration opens in the WhatsApp group on 25 September.",
        primary: { label: "The Cup Vol. 02 page", href: "/sunset-duckies-cup-vol-2" },
        secondary: { label: "See the gallery", href: "/gallery" },
      },
    },
  ] as BlogPost[],
};
