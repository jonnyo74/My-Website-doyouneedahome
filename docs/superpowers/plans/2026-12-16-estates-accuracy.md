# Estates Accuracy and Layout Pass on the Live Copy: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task.

**Goal:** Take the live estates copy (PR #304) as the base and bring in the layout and accuracy work from the abandoned branch `feat/estates-editorial`. Then fact-check all ten live pages line by line and fix what the check finds. No research may be lost.

**Architecture:** Port the reviewed, non-copy commits from `feat/estates-editorial` onto `origin/main` d5ac82f:
- e7df8c0 and 6359632: template opt-ins and the editorial test harness
- 3bc0415: hub phone cards, the golf wording fix, the seventh lifestyle
- the `pointsHeading` / GuidePoints part of 6756817

Wherever page copy conflicts, the live #304 copy wins. Next comes a read-only fact-check of the ten live pages, which produces a findings file. A fix task then applies the findings and the Bay Hill covenant facts.

**Tech Stack:** Next.js 16 (read `node_modules/next/dist/docs/` before changing component conventions), TypeScript, Tailwind, `node --test`.

**Spec:** `C:/Users/johno/dev/estates/docs/superpowers/specs/2026-12-16-estates-editorial-design.md` (abandoned branch; its goals still apply). John's brief is at `C:/Users/johno/dev/estates/.superpowers/sdd/2026-12-16-estates-editorial/john-brief.md` and is binding. The site's own standard is `docs/editorial-standards.md`, which is also binding, along with its build guard, `npm run check:editorial` or whatever the package script is called.

**John's decision (2026-12-16):** build on the live copy. The rewrites of Steeplechase, Horseshoe Acres and Rustic Lakes on the abandoned branch are not ported. Where the fact-check finds live wording wrong, the fix may reuse wording from those rewrites, which already passed fact-check. The rewrites live at `git show 6756817:src/lib/localGuides/<file>.ts` and `ac96914` for Rustic Lakes, in the `C:/Users/johno/dev/estates` worktree.

## Global Constraints

The constraints are those of the abandoned plan (`C:/Users/johno/dev/estates/docs/superpowers/plans/2026-12-16-estates-editorial.md`, "Global Constraints"). In short:

- **Facts:** every fact traces to research. Never strengthen a fact or drop one.
- **What never appears:** fees, dues and assessments; school names; promotional or competitor links; anecdotes; unsupported travel times; "unconfirmed" wording.
- **Golf:** acreage never implies a use, and ownership never implies golf membership.
- **Fair housing.**
- **Technical terms:** municipal terms go only in "How we know" panels or sources.
- **What must not change:** URLs, canonicals, scopes, CRM tags (the one new lifestyle tag excepted), tracking.
- **Git:** stage by path, never `git add -A`. Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Known test failures:** `npm test` has 2: the content-integrity extractor and pantherNational inquiry topics.

### Task A: Port layout and accuracy code onto the live copy

**Files:** whatever the commits listed above touch.

**Steps:**
1. Rebuild `src/lib/estates/fixtures/factTokens.before.json` from the LIVE copy at d5ac82f. This is the new baseline.
2. Do not add `heroFacts`, `authorNote`, `pointsHeading` values, or `EDITED` keys to pages yet; Task C does that. `factsBelowListings: true` on the four remaining guides is done here.
3. Add the golf rename, the Preserve lifestyle and the valuation label exactly as the abandoned branch has them, adjusted to the live copy's wording.
4. Every test passes, including the hub card render tests, plus `tsc`, `eslint` and the editorial build guard.

### Task B: Fact-check the ten live pages (read-only reviewers)

**Output:** `findings-<page>.md` files in the plan workspace. Each finding records:
- the quoted live text
- the source line, or "no source"
- the severity
- the proposed fix

### Task C: Apply the findings, the Bay Hill covenant facts and the page opt-ins

Covers all ten pages:
- `heroFacts`, `authorNote`, `pointsHeading` "What to check"
- `EDITED` set to all ten pages
- Bay Hill and Preserve covenant facts, cited in panels
- Triple Stick dated status: the operator's page, checked 2026-12-16, says "Opens Late Fall 2026" and "Opening Anticipated in 2028"
- the deferred hub minors

### Task D: Whole-branch QA, phone measurements, PR
