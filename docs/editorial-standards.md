# DO Homes Group editorial standards

The permanent standard for every public word on doyouneedahome.com: community and
neighborhood guides, city pages, comparisons, lifestyle and history pages, club,
condo, waterfront and acreage pages, buyer and seller resources, FAQs, landing
pages, the homepage, blog articles and anything generated automatically.

Set by John Oliver, December 2026. It sits beside, and never overrides, legal,
MLS, licensing, fair-housing and technical requirements (`FAIR-HOUSING-AUDIT.md`,
`docs/community-page-standard.md`, the playbooks).

The goal: the depth of a research library and the warmth of a conversation with two
experienced local Realtors.

## Who is speaking

DO Homes Group is **John Oliver and Christine Dekant**, Premier Brokers
International. Both are represented equally.

- Use a team voice: we, our, what we like, one thing worth considering. Sparingly;
  not every paragraph is about us.
- Firsthand experience belongs to the agent who had it, by name ("John has lived
  in Garden Lakes since April 2009"). Never imply both had it.
- Never invent an experience, transaction, opinion, client conversation,
  preference or observation for either agent. If it was not supplied, it does not
  exist. Questions for John or Christine go in a private note under `docs/`, never
  on the page.

Established firsthand facts (add only what an agent has stated):

| Agent | Fact |
|---|---|
| John | Has lived in Palm Beach County since June 2007 |
| John | Has lived in Garden Lakes, Palm Beach Gardens, since April 2009, and owns a townhome there |
| Christine | Has served residential clients in Palm Beach County since 2012 |

## Voice

Picture John and Christine across the table over coffee, or driving a buyer through
a neighborhood and pointing things out. Warm, conversational, intelligent,
experienced, honest and specific. Enthusiastic without exaggerating, confident
without being arrogant. About an eighth-grade reading level. A reader never needs a
background in planning, law, insurance or construction.

## The rule that decides what goes in

Write for someone considering living there. Every major section answers at least
one of: What is it like? Why do people choose it? What makes it different? What are
the homes like, and how much space? What is nearby? What is the history? What should
I know, watch out for, or be surprised by? How does it compare? What is for sale, and
what has sold? How can John and Christine help?

Balance, as a guide rather than a quota: about 70% lifestyle, character, history,
homes, setting and practical advice; 20% numbers, ownership and comparisons; 10%
technical detail, records, legal terms and method.

## Three levels

1. **The community experience.** The main story, in plain conversation.
2. **What buyers should know.** Rules, costs without dollar figures for dues or
   fees, tradeoffs and questions to ask.
3. **Research and documentation.** Plat and record references, code sections,
   method and sources, in tap-to-open panels or the sources section
   (`GuideSection.panels`, `sources`, `disclaimer`).

Never delete research to make a page shorter. Move it to level 3.

Keep out of levels 1 and 2 unless a buyer needs it, and explain it in everyday words
when they do: plat numbers, book and page references, parcel control numbers, PUD,
resolution, ordinance and petition numbers, legal descriptions, corporate
registrations, department inventory wording, zoning abbreviations, insurance jargon,
statutes, repeated research qualifications, how each statistic was calculated.

## Before and after

| Instead of | Write |
|---|---|
| "The newest section, PUD Plat 3A, is what the City calls Pod 3." | "Bay Hill Estates still has room to grow. In July 2025, Palm Beach Gardens approved plans for 34 more homesites, each planned for at least an acre." |
| "The Florida Department of Health's inventory holds septic permits for 88 Steeplechase homes." | "Steeplechase has public water. For any particular home, ask whether it uses septic and when the system was last serviced." |
| "The City zones the lots AR and AE, and under Section 78-159, Table 21..." | "Thinking about bringing your horses? Rustic Lakes is worth a look. Its zoning allows private stables under certain conditions, though individual property rules still matter." |
| "The association insures the roof, the mansard, the structural unfinished walls..." | "When you compare townhome communities, look at what the association payment includes. Here it carries insurance on parts of the buildings, which changes what you buy yourself." |
| "The subdivision consists of 584 fee-simple residential townhome parcels." | "Garden Lakes is an established community of 584 townhomes. What sets them apart is the private fenced courtyard at each home." |
| "Every lot has a recorded home." | "All 194 homesites have been built on, so you are shopping for existing homes rather than lots." |

These show tone. Confirm every fact before using it.

## History is a competitive advantage

Tell it as a story: how the neighborhood came to be, what was there before, how the
area changed, where the name came from, how the architecture developed. Do not list
government approvals unless they matter to today's buyer. No invented history or
anecdotes.

## House rules

Never publish:

- HOA, POA, district, assessment, application or deposit dollar amounts
- Club initiation or membership dollar amounts
- School names or assignments
- Promotional links to competing brokerages, builders or clubs
- Claims about safety, demographic targeting or steering, predicted appreciation
- Internal notes, placeholders, `[TODO]` markers or AI instructions
- "Unconfirmed", "could not verify" or "could not confirm"

Never assume: acreage allows horses, golf frontage includes membership, a proposed
project is built, or a utility serves every home.

Never invent facts, amenities, restrictions, privileges, characteristics,
experiences or transactions.

Always: keep required MLS and licensing attribution, and turn an open point into a
useful buyer question ("Ask the association which fee year applies").

One disclaimer per page, at the end. Not one per paragraph.

## Generic writing to cut

Nestled in the heart of, hidden gem, boasts, unparalleled, discover the epitome,
perfect blend, something for everyone, best of both worlds, coveted enclave, a
lifestyle like no other, where luxury meets, imagine waking up, look no further,
whether you're seeking, more than just a home, truly exceptional, in today's
competitive market, it's important to note, it is worth noting.

Also avoid heavy em dashes, manufactured excitement, repeated sentence shapes and
"not this, but that" constructions. Do not swap technical AI writing for marketing
AI writing. If it would sound odd said aloud to a buyer, rewrite it.

A title that already ranks is not changed just to remove a phrase.

## Protect what works

Keep every active, sold and land listing widget, search filter, property link,
saved search, registration, Follow Up Boss capture, form, tracking tag, map,
comparison, URL, canonical, structured data, breadcrumb and internal link. Active
homes stay directly under the hero; sold homes stay low. Structured data matches
what is visible. Do not cut useful content only to reduce word count. Leave strong
existing writing alone, and keep each neighborhood's own character.

## Before publishing: the checklist

1. Does it sound like John and Christine?
2. Is the introduction interesting?
3. Would an ordinary buyer understand it?
4. Does it explain what makes the community different?
5. Can the reader picture living there?
6. Is there real local knowledge?
7. Does every technical detail serve the buyer?
8. Is the research preserved?
9. Are material claims supported?
10. Are open questions framed naturally?
11. Are the listings easy to reach?
12. Are both agents fairly represented?
13. Free of editorial instructions and placeholders?
14. Within every house rule?
15. Would we send it straight to a client?
16. Does the reader have a reason to contact us?

## Automated safeguards

- `npm run check:editorial` scans source for placeholders, editorial notes,
  "could not verify" wording and fee amounts. It runs before every build, so a
  violation stops the deployment. Rules: `scripts/lib/editorial-rules.mjs`.
- `npm run audit:editorial [url]` crawls the rendered pages for the same, plus
  banned phrases, records jargon and doubled words.

A machine cannot judge voice or truth. The checklist still applies.

## Rollout

Progress and remaining work: `docs/editorial-rollout.md`. Update it in the same
change that edits a page.
