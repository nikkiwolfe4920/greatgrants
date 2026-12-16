# Opportunity Details: "Faith-based applicants" block

Design and build reference for the read-only block on `/grant/:id` (FRD: FBO Federal Funding Guidance, TP-2080; build story TP-2637).

- Component: `src/app/components/fbo/FaithBasedApplicantsBlock.tsx`
- Placeholder content: `src/app/components/fbo/sampleData.ts` (real text comes from the FBO rules table; nothing is hardcoded in the UI)
- Review page, every state at desktop and 375px: `/design/fbo-block`
- Preview on a real page: `/grant/nasa-roses?fbo=restrictions` (also `equal-footing`, `no-language`, `loading`, `unavailable`). This query param is a prototype gate only.

## Visibility
Show only for **faith-based orgs (answer = Yes) on federal opportunities**. Hide for No, Prefer not to say, unanswered, and non-federal grants. No fit score or access rule may read this block's data.

## States

| # | State | Badge | What the user sees |
|---|---|---|---|
| 1 | `restrictions` | Restrictions found (amber) | Headline, assistance type, rule list (each with CFR citation and last-reviewed date), protections, Center for Faith link |
| 2 | `equal-footing` | Same terms as other applicants (green) | Headline, assistance type, "doesn't limit FBOs beyond what applies to everyone", an **own-rules note**, protections, link |
| 3 | `no-language` | No faith-specific language found (gray) | Headline, assistance type, "not finding wording isn't the same as allowing or ruling out", an **own-rules note**, protections, link |
| 4 | `loading` | none | "Preparing guidance…" with skeletons; `role=status`, `aria-busy` |
| 5 | `unavailable` | none | "We couldn't read this grant's documents… read the NOFO directly", optional Try again |

Every state ends with: "This guidance is informational, not legal advice. The award terms govern."

### Rule: equal footing and no language must not read as "no rules apply"
- States 2 and 3 use a neutral green/gray, never a "clear" or "all set" treatment.
- Both include a persistent info note: the grant's own rules still apply (state 2 also points to the NOFO; state 3 also notes federal rules on using funds for religious activity).
- State 3's headline is about what we *found*, not what the grant *allows*.

## New elements
- **Assistance type line**: Direct / Indirect / **Assumed direct** when unknown (with "we couldn't confirm it from the grant documents"). Interim until open question 4 (extraction) is resolved.
- **Center for Faith link**: outline button, opens in a new tab, screen-reader text announces that.
- **Protections item**: teal panel listing protections such as keeping religious art/icons/symbols and not being penalized for a religious objection. Same citation format as rules. Shown in states 1-3.
- **Mobile**: single column, buttons go full width, citations wrap. Checked at 375px.

## Placement (open question 10)
Recommendation: **first card in the main column, above Overview**, with its own first entry in the "On this page" nav (built that way in `GrantDetailPage.tsx`).
- Rules decide whether to pursue the grant, so they shouldn't sit below a long overview.
- Inside the hero was rejected: the hero already holds title, three actions and status, and can't fit a rule list.
- After Overview is the fallback if product wants to keep the current reading order. See `/design/fbo-block` for the three options.

Known nit: the nav highlight moves to "Overview" once the block scrolls out; since the block is short and first, this is acceptable but worth a look in build.

## Components used
Existing repo UI only: `Badge`, `Button`, `Skeleton`, plus the page's own heading and card pattern (Lustria heading, teal underline, white `rounded-xl` card). Colours use the existing teal, amber, green and gray scales.

## Not done / needs follow-up
- **Figma frames are not created.** The spike sketches file (`f4eIPXfEiwwgLIUM5uHcdC`) returned no access for this account, and the Great Grants MVP Figma library components were not mapped one-to-one. This ticket requires every state to be built from that library in Figma, so that step is still open. Code reuses the equivalent repo UI components.
- Findings `findings.md` section 7 (servant-io/great-grants PR 1318) was not read: outside the repositories this session can reach.
- All copy is placeholder pending legal review (open question 3).
