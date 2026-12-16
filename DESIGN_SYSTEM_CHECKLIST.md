# Great Grants Design System: Implementation Checklist

Persistent progress tracker for the StoryBook design system work, so it can resume across sessions.
Update this file whenever a Figma change is verified. Only record what was verified in the Figma file.

Last updated: 2026-12-14 (Addendum 43)

## Files

| Role | Figma file key | Rules |
|---|---|---|
| Authoritative working file (StoryBook) | `7ZcRAAQw4LAJcO5G2eTmdX` | All design system work goes here. Additive and non-destructive: no deletions without approval. |
| Production MVP | `AJQoDJAJZL2ItawgAfLYh3` | Read-only. Only the pilot branch `iG5Kwint1BUpltI657ieSP` (token rebinds, 149 library text styles) is edited; the user merges it manually. |
| Library source | `VUkBDrHGxM1G5YdXfqcS2J` | Publishing cannot be done from the Figma MCP. The MVP only sees published library assets, so this path is unresolved. |

Running log: governance frame `23495:6015` on the "GOVERNANCE" page (Addenda 1-49) and the Claude Doc
"Great Grants design system: final QA report (draft)".

## Progress against the 15 execution steps

Status: Done / In progress / Partial / Not started. "Done" means verified in Figma.

| # | Step | Status | Notes |
|---|---|---|---|
| 1 | Inspect and audit the StoryBook | Done | Earlier phase; recorded in the governance frame. |
| 2 | Map foundations, variables, tokens | Done | 7 collections: `_Primitives`, `1. Color modes` (Light, Dark), `2. Radius`, `3. Spacing`, `4. Widths`, `5. Containers`, `6. Typography`. 47 text, 858 paint, 24 effect, 8 grid styles. |
| 3 | Canonical token architecture | Partial | Primitive to semantic aliasing in place. Component-level token tier not confirmed. |
| 4 | Consolidate colors and semantic references | In progress | See "Token decisions" below. |
| 5 | Typography, spacing, sizing, radius, elevation | Partial | Radius and Typography primitive tier not started. Duplicate primitive merges not started. |
| 6 | Foundational action and form components | Mostly done | Form field, Input, Textarea, Select, Badge, Button (Intent) consolidated. Old Button (8) and Badge (109) instances remain. |
| 7 | Navigation and data display | In progress | Read-only audit done (Addendum 40): 100 sets across 21 pages, nothing changed yet. Consolidation and documentation not started. |
| 8 | Feedback and overlays | In progress | Audit done read-only (Addendum 46): 10 pages, 27 sets, 481 variants. Consolidated sets are token-bound; unbound paints are decorative mock content. Open: possible gaps (toast, confirmation dialog, drawer, inline validation), duplicates, states, accessibility. No consolidation done. |
| 9 | Layout components | In progress | Audit done read-only (Addendum 47): 6 pages, 8 sets, 94 variants. All auto layout, no duplicates. Minor: faint black 8% border on Page header; invisible white fills on Breadcrumb Focused variants. Nothing consolidated. |
| 10 | Great Grants domain components | In progress | Audit done read-only (Addendum 48): 12 sets (49 variants) + 3 standalone, all described and Domain/Name named; consolidated Badge and Button (Intent) used except Document row (Button utility). 6 have no instances outside the page. Open: unstyled text on Document row and Credit usage card, 3 unbound strokes on Opportunity card, the decision on Governance and ramp items missing from the original file. |
| 11 | Align with the frontend (React, Tailwind, shadcn/ui) | In progress | Read-only comparison done (Addendum 49). Fonts and semantic names align; 8 colour primitives differ from Figma; src/theme/tokens.ts disagrees with the CSS; 9,805 hardcoded hex values in 74 files; Button and Badge variants do not map to the Figma sets. Full mapping not done; nothing changed in the repo. |
| 12 | Naming and organization | Partial | Convention agreed and six renames applied (Addendum 45: _Testimonial typo, five Progress steps sets; 71 instances). Open: Header navigation (Application navigation, 0 instances) rename; old Buttons/Button sets await legacy OLD _Modal actions decision. Deprecations and "[replaced]" renames cover migrated sets only. Suggested page structure not applied. |
| 13 | Component documentation | Partial | Addenda and set descriptions only. No per-family usage, accessibility, do/don't docs. |
| 14 | Validation and QA | In progress | Draft QA report, contrast audit and re-test done. |
| 15 | Final implementation report | Draft | |

## Component consolidation (verified 10 December 2026)

| Family | New set | Old set (deprecated or superseded) | Migration state |
|---|---|---|---|
| Form field | `Form/Form field` `23655:1648` with Input control `23657:3367`, Textarea control `23658:2328`, Select control `23663:3823` | Input field `1090:57817`, Textarea input field `1238:278`, Select `3281:377673` | Input 516/516, Textarea 33/33, Select 102/102 replaced. 0 live old instances. Old instances are hidden and renamed `[replaced] <name>`. |
| Badge | Badge (consolidated) `23623:3901` | Badge `1046:3819` | Recount (Addendum 42): the earlier 109 was wrong; 565 old instances were found (nested ones were missed). All 565 old instances migrated (351 Pill color, 214 Badge modern); full-file recount shows 0 live. Badge modern added to the consolidated set (72 variants; set now 216). Intentional differences: uniform padding and 4px gap per size, so icon badges differ by a few px from the originals; flags are a 12px leading-icon swap (old 16px). |
| Button | Buttons/Button (Intent) `23638:3029` | Buttons/Button `3287:427074`, Buttons/Button destructive `6218:85578` | Old instances migrated in place (Addendum 41): the earlier count of 8 was wrong (missed nested overrides); 49 were found and 47 swapped. 2 remain inside the legacy `OLD _Modal actions` component on Getting started, left on purpose. Old Button destructive has 0 live instances. |

Known differences: Textarea wrapper is +32px taller than the original (accepted). Message action `Type=Advanced`
resized 160 to 168px; two nested copies not resized. Click-to-focus reactions ported to the new controls;
Present-mode behaviour not verified.

## Token decisions

Applied (rollback values in Addenda 34, 36, 38):
- [x] `bg-success-solid`: Success/600 to Success/700, both modes.
- [x] `bg-warning-solid`: Warning/600 to Warning/700, both modes.
- [x] `focus-ring`: Light mode Brand/500 to Brand/600. Dark unchanged.
- [x] `text-placeholder_subtle`: Gray/300 to Gray/500 (light), Gray dark/700 to Gray dark/500 (dark). 4.56 light, 5.44 dark.
- [x] Renamed to match light-mode shade (values unchanged): `text-brand-tertiary (700)`, `text-warning-primary (700)`, `text-success-primary (700)`, `fg-quaternary (500)`, `fg-brand-secondary (600)`.
- [x] Usage rule recorded: `text-placeholder` and `text-quaternary` on `bg-primary` only.

Contrast re-test (Addendum 37, 56 pairs per mode): text, foreground, focus ring and white-on-solid all pass.

Open:
- [ ] Border tokens fail 3:1 against `bg-primary` (9 pairs, 6 tokens: `border-primary`, `border-secondary`, `border-tertiary`, `border-secondary_alt`, `border-brand_alt`, `border-error_subtle`). Needs accessibility sign-off on whether they are decorative. Controls use `border-control` and pass.
- [ ] Dark-mode values do not match the numbers for `text-brand-tertiary` (Gray dark/400) and `fg-quaternary` (Gray dark/600). Left unchanged; may be intentional.
- [ ] Code or published-library consumers of the five old token names not checked.
- [ ] Rendering of `text-placeholder_subtle` on its 7 bound nodes not checked.

## Decisions awaiting the user

Nothing below has been changed in Figma. Each item lists the current state and what is needed.

- [ ] **Border tokens (Addendum 37).** 9 pairs fail 3:1 across 6 tokens: `border-primary` (light 1.44, dark 1.70), `border-secondary` (1.21 / 1.28), `border-tertiary` (1.09 / 1.28), `border-secondary_alt` (dark 1.28), `border-brand_alt` (dark 1.70), `border-error_subtle` (light 1.95). Decide whether these are decorative (accessibility sign-off, no change) or need darker values. Form-control borders are the likeliest to need 3:1.
- [ ] **Avatar inner borders (Addendum 40).** 27 hardcoded 8%-opacity black strokes on Avatars. Decide whether to bind them to a token or leave them.
- [ ] **Dark values for renamed tokens (Addendum 38).** `text-brand-tertiary (700)` is Gray(dark)/400 and `fg-quaternary (500)` is Gray(dark)/600 in dark mode. Decide whether these are intentional or should be re-pointed.
- [ ] **Step 8 follow-ups (Addendum 46).** Confirm whether toast or snackbar, confirmation dialog, drawer and inline validation exist inside Notification, Modal and Slide out menu; trace the Empty state black vectors; decide whether the Card number, Cardholder and Expiry labels in Slideout menus need a text style.
- [ ] **Naming follow-ups (Addendum 45).** Rename `Header navigation` (Application navigation, 0 instances) to `Application header navigation`, and mark old `Buttons/Button` (67 instances) and `Buttons/Button destructive` (6) as deprecated once the legacy `OLD _Modal actions` decision is made.

- [x] **Colour primitives: code vs Figma (Addendum 49): decided.** Figma is the source of truth. Updating the code is a separate, later step; no code has been changed. The full comparison found 13 differences (code vs Figma): Gray 25 `#fafafa` vs `#fdfdfd`, Gray 50 `#f9fafb` vs `#fafafa`, Gray 100 `#f2f4f7` vs `#f5f5f5`, Gray 300 `#d0d5dd` vs `#d5d7da`, Gray 400 `#98a2b3` vs `#a4a7ae`, Gray 950 `#0d121c` vs `#0a0d12`, Brand 25 `#f0fdfa` vs `#f6fefc`, Brand 100 `#99f6e4` vs `#ccfbef`, Brand 300 `#2dd4bf` vs `#5fe9d0`, Brand 400 `#14b8a6` vs `#2ed3b7`, Brand 800 `#134e48` vs `#125d56`, Brand 900 `#10403d` vs `#134e48`, Brand 950 `#042f2e` vs `#0a2926`. Error, Warning and Success scales match. Notes for the later code step: `src/styles/tailwind.css` has no theme mapping, so Tailwind classes such as `bg-gray-100` use Tailwind's default palette, not these variables (417 uses of gray-100 and 320 of gray-300 classes are unaffected); direct `var(--gray-*)` uses are few; the visible effect is through semantic aliases (`--secondary`, `--muted`, `--accent`, `--border-secondary`), a subtle cool-to-neutral shift; hardcoded literals (`#fafafa` 203, `#f9fafb` 45, `#f0fdfa` 25, `#f2f4f7` 20, `#d0d5dd` 13) would not change.
- [x] **`src/theme/tokens.ts` (Addendum 49): retired.** Retire `src/theme/tokens.ts`, `src/theme/ThemeProvider.tsx`, `src/components/ui-system/` (Button, Input, Card, Badge) and `src/components/features/GrantCard/`. Done on 16 December 2026: files deleted, the `useTheme` re-export removed from `src/hooks/index.ts`, `ARCHITECTURE.md` and `FIXES_APPLIED.md` updated with a retirement note, and `vite build` passes before and after (JS bundle 2,088,390 bytes in both; the retired code was never bundled). Evidence (read-only check): `tokens.ts` is imported only by `ui-system/Button/Button.tsx` (an unused import) and the `ui-system/index.ts` re-export; `ui-system/` is imported only by `GrantCard`, which nothing in `src` imports (`WatchedGrantCard` is a different component); `ThemeProvider` is not mounted and its `useTheme` re-exports in `src/hooks/index.ts` and `ui-system/index.ts` are unused (the live `useTheme` is from `next-themes`, in `ui/sonner.tsx`). Not checked: running the app in a browser, or other branches that might use these files. `ARCHITECTURE.md` still contains old code examples that mention the retired files; they are marked as history, not rewritten.
- [x] **Dark mode in code (Addendum 49): deferred.** Dark mode is not shipped. Read-only check on 16 December 2026: nothing in `src` or `index.html` sets the `dark` class (no `classList` or `documentElement` code, no theme toggle, no `prefers-color-scheme` rule, no mounted theme provider), so the `.dark` blocks in `src/styles/theme.css` and `src/styles/design-tokens.css` and the 52 `dark:` utilities in 14 files are dormant. The `.dark` block maps background and foreground to the light gray values, so it is not a working dark theme. Decision: leave the blocks in place and revisit only if dark mode becomes a product requirement; then rebuild it from Figma's dark mode. No code changed. Not checked: whether a host environment adds the class at runtime, or behaviour in a browser. `ui/sonner.tsx` calls `useTheme()` from `next-themes` with no provider and passes `"system"` to Sonner, so toasts may follow the operating system's dark setting while the app stays light (untested).
- [ ] **Hardcoded colours (Addendum 49).** 9,805 hex values across 74 `.tsx` files bypass the tokens, and the disabled button colours are hardcoded in `ui/button.tsx`. Decide the scope of any migration (not started; high effort and visual risk).
- [x] **Button and Badge mapping (Addendum 49): decided.** Adopt Figma's variants in code, in two steps; no code changed yet.
  - Step 1, Badge: **`color` prop added on 16 December 2026** (`ui/badge.tsx`; 20 `--utility-*` variables added to `design-tokens.css` with the Figma light-mode values). 48 static usages in 16 files were then converted to the new prop on 16 December 2026 (success 14, brand 10, warning 5, gray 5, orange 4, error 4, blue 4, purple 2): only exact light-tint patterns (`bg-X-50 text-X-700 border-X-200`, with an optional no-op `hover:bg-X-50`); other classes such as `text-xs`, `gap-1.5`, `px-2` were kept. Tailwind default tints shift slightly to the Figma values (purple moves from `#7e22ce` text to `#5925dc`). Second pass on 16 December 2026: 27 more converted (bucket A, 20 light-tint badges with 300 borders, semibold 100/800 tints, gray-100 and teal-900 variants; bucket B, 7 status or priority badges now `color={cond ? ... }`, Open = success, Pending = blue, other = gray); 50 hand-coloured badge tags remained. Third pass on 16 December 2026: 12 of them converted (4 status chips: Required and the search-query chip to brand, Verified and New to success; 4 admin chips: Super Admin x3 to brand, the date chip to gray; 4 purple-gradient AI markers to purple, losing the gradient). 38 remain: 6 solid count chips on tabs and buttons (kept on purpose; need a count or solid style designed in Figma first; white on teal-600 calculates to about 3.8:1, below 4.5:1 for small text, to be reconciled with Addendum 37), 7 quiet-outline badges (need a modern type in code), 7 special-purpose ones to leave, and 18 demos on `DesignSystemPage.tsx`. Demos pass on 16 December 2026: 9 updated to the `color` prop (7 semantic status demos with Warning now amber, Info blue, Neutral gray, plus a due-date chip and the code snippet), and a new "All colors" row shows the 12 colours; 9 left as they are because they document solid or outline styles that are not in the Figma Badge set (Filled and Outline demos, the Excellent Match badge and the four match-tier chips). Earlier note on what was left after the first pass: solid teal/gray/blue/green badges (no Figma equivalent), 300-border and outline variants, tints with `hover:bg-X-100`, status badges chosen by a ternary on `grant.status` or `priority`, the purple gradient badge, and gray-100 and gray-600 badges (Figma gray is 50/700/200). `vite build` passes; screens not compared before and after. Verified: `vite build` passes, all 12 colour classes are generated, and computed colours of the 12 colour class strings in headless Chromium match the Figma hex values exactly (not rendered through the React component, no TypeScript check run, dark mode not covered, only the Badge color look added: no Pill shape, Badge modern type or sizes yet). Plan: add a `color` prop to `ui/badge.tsx` (Gray, Brand, Error, Warning, Success, Blue light, Blue, Indigo, Purple, Pink, Orange, Gray blue), keep the four existing variants, and replace the 68 hand-coloured `<Badge>` usages (of 143 tags in 41 files; 136 carry a `className`). Figma sets: `Badge (consolidated)` with Type Pill color (round), Badge color (6px radius, light fill, `*-700` text, `*-200` border) and Badge modern; sizes sm 22px, md 24px, lg 28px.
  - Step 2, Button: map `outline` to Secondary, `ghost` to Tertiary, `link` to Link color or Link gray, `destructive` to Intent = Destructive; rename sizes to Figma's (sm 36px, md 40px, lg 44px, xl 48px; code today is sm 32px, default 36px, lg 40px) and consider Loading and Focused states. Usage today: 318 `<Button>` tags in 93 files (157 no variant, 131 outline, 25 ghost, 3 destructive, 2 link; sizes 201 default, 108 sm, 7 icon, 2 lg); 211 carry a `className`, 62 recolour, 32 have inline styles, 18 use `asChild`.
  - Step 2 progress (16 December 2026, additive only: no existing Button usage changed): `ui/button.tsx` gains new variants `primary`, `tertiary`, `link-color`, `link-gray`, an `intent` prop (`default` or `destructive`, with compound styles for primary, outline, tertiary and link-color) and sizes `md` (40px) and `xl` (48px); 14 `--bg-*`, `--border-*` and `--text-*` button variables were added to `design-tokens.css` with the Figma light-mode values (Primary fill is `#107569`, hover `#125d56`, destructive `#d92d20`). Figma Secondary is the existing `outline` (no second name). Verified: `vite build` passes, and computed colours, heights and radius of the new variants in headless Chromium (class strings generated from the real `buttonVariants`) match Figma (primary `#107569`, destructive `#d92d20`, outline destructive border `#fda29b`, tertiary text `#535862`, link color `#107569`, md 40px, xl 48px, radius 8px). Not done: size `sm` and `lg` (Figma 36px and 44px; code 32px and 40px: changing them alters 108 and 2 existing buttons, needs a decision), the Loading state, Focused ring styling, replacing any of the 318 existing usages, and a browser run of the app.
  - **Finding: shadcn semantic colour classes are inert.** There is no `@theme` mapping in `src/styles`, so `bg-primary`, `text-primary-foreground`, `bg-destructive`, `bg-accent`, `bg-background`, `text-foreground` and `border-input` generate no CSS in the built stylesheet (checked in `dist`). The code `default`, `destructive`, `secondary` and `ghost` hover styles therefore render with no background; 59 of 150 default-variant `<Button>` tags have no `bg-` class at all. That probably explains the 62 hand-coloured overrides. The same applies to every shadcn component in `ui/` that uses these classes. Fixing it (`@theme inline` mapping) would suddenly colour many controls, so it needs its own decision and screenshots. The new variants avoid the problem by using explicit `var(--...)` classes.
  - **Correction on contrast:** Figma's solid fill token `bg-brand-solid` is `#107569`, not `#0e9384`. White on it calculates to 5.57:1 (hover 7.70:1, destructive `#d92d20` 4.83:1), which passes 4.5:1. The 3.8:1 figure applies to `#0e9384` and to Tailwind teal-600 (3.74:1), which the 6 left-over count chips use, so that is where small white text falls short.
  - Left open: the default Button colour. Figma Primary is teal (`bg-brand-solid`); the code default is near-black (`--primary` = gray-900), patched by hand with `bg-teal-600` in many places. Changing `--primary` would shift many screens at once, so it needs its own approval and screenshots.
  - Not checked: how the default buttons look in the running app, the one dynamic `variant={...}` expression, shadcn's internal uses, or a browser run. The `secondary` Button variant is unused in the app and has no Figma equivalent; the purple gradient badge has no Figma equivalent.

- [x] **Inert shadcn colour classes (found 16 December 2026, Button step 2).** There is no `@theme` mapping in `src/styles`, so `bg-primary`, `text-primary-foreground`, `bg-destructive`, `bg-secondary`, `bg-accent`, `bg-background`, `text-foreground` and `border-input` generate no CSS (checked in the built stylesheet). Existing `default`, `destructive`, `secondary` and `ghost` Buttons render with no background (59 of 150 default-variant `<Button>` tags have no `bg-` class), and the same applies to every shadcn component in `src/app/components/ui/` that uses these classes. Options: (1) leave it and record it; (2) add an `@theme inline` mapping from the `--primary`, `--background` and similar variables to Tailwind colours, with before and after screenshots of the main screens, because many controls would suddenly gain colour (default Buttons would become gray-900, since `--primary` is gray-900; setting `--primary` to the Figma brand fill is the related open question on the default Button colour); (3) remove the dead classes from the `ui/` components and use explicit values, as the new Button variants do. Recommendation: option 2 together with the default Button colour decision, after screenshots. No code changed.
  - **Before and after comparison (16 December 2026).** Method: the app was built twice (as is, and with a temporary `@theme inline` block mapping `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, the chart and sidebar variables and their foreground pairs to `--color-*`; reverted, never committed), then 10 screens were screenshotted at 1440x900 in headless Chromium and compared pixel by pixel. Changed pixels: Organization 0.27%, Applications 0.15%, Sign in 0.09%, Super admin 0.01%; Search, Saved grants, Eligibility assessment, Grant detail, Watch list and Design system 0.00%. Main finding: input placeholders turn dark (about `#414651`, close to typed text) because `placeholder:text-muted-foreground` starts working and `--muted-foreground` points at `--text-secondary`; Figma's placeholder is `#717680` (`text-placeholder`), so `--muted-foreground` must be re-pointed before the mapping goes in. Applications shows only small shifts (checkbox borders, badge outlines). No visible Button change on these 10 screens, because they hand-colour their buttons or use the new `color` prop. Not covered: other screens, content below the first 900px (including the Badge and Button sections of `/design-system`), hover and dialog states, and remote images (blocked by the environment's network in both builds). Screenshots are in the session scratchpad only, not in the repo.
  - **Applied on 16 December 2026 (option 2).** `src/styles/theme.css` now has the `@theme inline` mapping, and the placeholder classes in `ui/command.tsx`, `ui/input.tsx`, `ui/select.tsx` and `ui/textarea.tsx` use `--text-placeholder` (`#717680`) instead of `text-muted-foreground`; `--muted-foreground` itself is unchanged. Clean before and after re-run on 12 screens (full page, 1440px, headless Chromium): Organization 0.21%, Applications 0.11%, Sign in 0.07%, Design system 0.02%, Super admin 0.01%, the rest 0.00%. Placeholders compute to `#717680`; the Destructive button on `/design-system` was invisible before (white text, no background) and is now red `#d92d20`. An earlier re-run was invalid because two stale preview servers served old builds; they were stopped. Not covered: other screens, hover, dialog and focus states, and the 20 `ui/` files that use `text-muted-foreground` (it resolves to `#414651`, darker than Figma's tertiary `#535862`; not checked place by place). Still open: the default Button colour (`--primary` is gray-900, so unstyled default Buttons now render near-black) and the `--muted-foreground` value.
  - **Default Button colour decided and applied (16 December 2026).** `--primary` in `:root` of `src/styles/theme.css` is now `var(--bg-brand-solid)` (`#107569`, Figma Primary; white text 5.57:1). The `.dark` block still uses gray-900 (dark mode deferred). The scan of every static route on load, plus clicks on likely openers, found no visible near-black default Button, so the visible effect is mainly on states not reached; the earlier 12-screen comparison showed only Applications changing (0.13%). Build passes. Not verified: dialog and multi-step states, other `--primary` users (`calendar`, `progress`, `radio-group`, `slider`, `tooltip`, `input` focus). Still open: `--muted-foreground` value.
  - **`--muted-foreground` decided and applied (16 December 2026).** `:root` in `src/styles/theme.css` now has `--muted-foreground: var(--text-tertiary)` (`#535862`, Figma tertiary; 7.14:1 on white, 6.84:1 on `#fafafa`), replacing `--text-secondary` (`#414651`). Computed colour of `text-muted-foreground` in headless Chromium: rgb(83, 88, 98). Before and after of 12 screens (full page, 1440px): Applications 0.05%, Organization 0.01%, the other 10 0.00%. The `.dark` block is unchanged (dark mode deferred). Not covered: dialog, hover and focus states, and remote images (blocked in both builds). No decisions on default Button colour or `--muted-foreground` remain open.
  - **Colour primitives updated to Figma values (16 December 2026).** The 13 light-mode primitives that differed in `src/styles/design-tokens.css` now match Figma: gray 25 `#fdfdfd`, 50 `#fafafa`, 100 `#f5f5f5`, 300 `#d5d7da`, 400 `#a4a7ae`, 950 `#0a0d12`; brand 25 `#f6fefc`, 100 `#ccfbef`, 300 `#5fe9d0`, 400 `#2ed3b7`, 800 `#125d56`, 900 `#134e48`, 950 `#0a2926`. The `.dark` block is untouched (dark mode deferred). Build passes. Before and after of 12 screens (full page, 1440px): Applications 0.14% of pixels, every other screen 0.00%. Among the semantic tokens, only `--border-secondary` points at a changed primitive (gray-300, slightly lighter; border contrast is still the open border-token decision). Not covered: hover, dialog and focus states; hardcoded hex values in components (9,805) still hold old values; remote images are blocked in both builds.
  - Updated recommendation (before applying): option 2 is low risk on the main screens; do it with the `--muted-foreground` fix and a check of unstyled default Buttons further down the pages.

## Outstanding work

- [x] Large variant sets reviewed read-only (Addendum 44). Duplicates found in Dropdown header navigation (34), Full-width header navigation (33), _Tab button base (35) and Progress bar (11). Recommendation: keep; deleting a variant resets instances that point at it. Nested instance contents and per-set instance counts not checked.

- [ ] Step 7 audit follow-ups still open (Addenda 39-40): decide whether to bind the 27 hardcoded 8%-black avatar inner borders to a token (left unchanged); trace the other 32 black Charts vectors (one sampled variant is hidden behind a boolean operation); confirm whether navigation groups, contextual navigation, generic Card, data lists and sortable table header exist; instance counts, duplicate-name search, auto layout and accessibility-state checks.
- [x] Stray test frame `__badge_test2` deleted after approval (Addendum 40).

- [x] Old Button instances migrated (47 of 49; 2 left on purpose inside `OLD _Modal actions`). Screenshots of swapped nodes not taken.
- [x] Old Badge Pill color instances migrated (351; Addendum 42).
- [x] Badge modern type added and its 214 instances migrated (Addendum 43). Screenshots of migrated badges in context not taken.
- [x] Temporary frame `__badge_modern_test` deleted after approval; Badge (consolidated) intact with 216 variants.
- [ ] Audit navigation and data display (step 7), read-only first: duplicates, gaps, hardcoded values.
- [ ] Slide out menu Type.
- [ ] Radius and Typography primitive tier; duplicate primitive merges.
- [ ] Scan MVP Research and archived pages.
- [ ] Investigate Badge/sm/False/Rosé/False.
- [ ] Compact Credits widget.
- [ ] Decide what to do with Domain components, Governance and ramp items missing from the original library file.
- [ ] Solve the library publish path so the MVP can consume consolidated components (manual action; not possible via MCP).
- [ ] Finalise the QA report.

## Frontend alignment (step 11)

Comparison started (Addendum 49); full mapping still to do. The repo already holds documents that should be the starting inputs; they have not been
checked against Figma in this work:
- `COMPONENT_AUDIT.md`: inventory of the prototype's UI components.
- `FIGMA_DESIGN_SYSTEM_GUIDE.md`: token mapping and publishing checklist.
- `DESIGN.md`, `ARCHITECTURE.md`, `guidelines/`, `default_shadcn_theme.css`.

Planned approach: map each Figma component family to its code component, record gaps and intentional
differences, and do not rewrite application architecture.

## Not verified

Present-mode click-to-focus; Select Open transitions; Select Error and Disabled; dark-mode rendering;
hover states (originals have none); how darker success and warning solids render beyond the 6 of 59
bound nodes screenshotted (light mode only); library publishing.

## Figma MCP limits learned

- `use_figma` runs about 60 seconds; an error rolls back the whole call, so split large scans by page.
- No `setPluginData`, no library publishing, no `loadAllPagesAsync`. Change pages with `setCurrentPageAsync`.
- Hidden instances do not expose children; measure sizes before hiding.
- Instances cannot override `minHeight`, and resizing a fixed inner node snaps back to the control height.
- Instance-swap properties take a component id. Property keys carry suffixes, and the Select icon-swap key starts with an emoji.
- Fonts must be loaded before setting characters.
