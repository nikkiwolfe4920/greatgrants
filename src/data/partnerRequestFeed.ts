/**
 * Partner requests in the Dashboard's "Recommended for you" feed.
 *
 * Mock data + the feed rules. The rules below are what the API/selector must
 * enforce; they're written as code here so the design preview and the live
 * dashboard can't disagree with them.
 *
 * User-facing nouns are only "partner request" and "sub-recipient"
 * (TP-2019 decision 5). Internal names (Partner Call, partner category) stay in
 * code/tickets only.
 *
 * FEED RULES (carried over from Version 1)
 * 1. Only Open partner requests. Closed and Filled never appear.
 * 2. Never a partner request posted by the viewer's own organization.
 * 3. Anonymity (TP-2019 decisions 8 + 9): `supportOrg.anonymous` is decided
 *    SERVER-SIDE on every request. When true, the payload carries no name, id,
 *    location, initials, inviter name or organization count — see PartnerSupportOrg,
 *    which makes that unrepresentable in the type.
 * 4. Signed-in only. Destination pages stay noindex, nofollow.
 */

/** Published: name + location + initials. Anonymous: nothing at all. */
export type PartnerSupportOrg =
  | { anonymous: false; name: string; location: string; initials: string }
  | { anonymous: true };

export interface PartnerRequestFeedItem {
  /** Partner request id (one partner category = one partner request). */
  id: string;
  /** Category name, e.g. "Nutrition education". Rendered as "{category} partner request". */
  category: string;
  /** Funding opportunity name, from the linked application. */
  opportunity: string;
  /** Estimated subaward range, pre-formatted, e.g. "$20,000 – $30,000". */
  subawardRange: string;
  /** Days from today until responses close (11:59 pm ET). Mock stand-in for a close date. */
  closesInDays: number;
  supportOrg: PartnerSupportOrg;
  /** Set when this org was invited to this category (invitation is per category). */
  invited?: boolean;
  /** Days ago the viewer's org responded; set => "You responded on {date}". */
  respondedDaysAgo?: number;
  /** Open categories on this application — decides list vs. category entry for non-invited cards. */
  openCategoriesOnApplication: number;
  /** Why it surfaced, e.g. "Matches your Nutrition programs". Stretch fits say so. Never names a support organization. */
  matchedOn?: string;
  /** Unguessable slugs; routes are /partner-calls/{listSlug}[/{categorySlug}]. */
  listSlug: string;
  categorySlug: string;
  /** Server-side only; the feed filter drops these before the payload is built. */
  _status: "Open" | "Closed" | "Filled";
  _postedByOrgId: string;
}

export const VIEWER_ORG_ID = "org-viewer";

/** A request "closes soon" within this many days. Same threshold as deadline warnings elsewhere. */
export const CLOSING_SOON_DAYS = 7;

/** Max partner request cards in the feed, out of RECOMMENDED_MAX_CARDS (6) in total. */
export const PARTNER_REQUEST_MAX_CARDS = 2;
/** Grants occupy the first slot; partner requests sit at 2nd and 5th. 0-indexed. */
export const PARTNER_REQUEST_SLOTS = [1, 4] as const;

export const partnerRequestFeedSeed: PartnerRequestFeedItem[] = [
  {
    id: "pr-1",
    category: "Nutrition education",
    opportunity: "ACL Assistive Technology Alternative Financing Program",
    subawardRange: "$20,000 – $30,000",
    closesInDays: 25,
    supportOrg: { anonymous: false, name: "UptownArts Coalition", location: "Portland, OR", initials: "UA" },
    openCategoriesOnApplication: 3,
    listSlug: "k7Qm2xVd9a",
    categorySlug: "nutrition-education",
    matchedOn: "Matches your Community Food Security program",
    _status: "Open",
    _postedByOrgId: "org-uptown",
  },
  {
    id: "pr-2",
    category: "Community outreach",
    opportunity: "State Dept. Global Health Security Diplomacy",
    subawardRange: "$15,000 – $22,000",
    closesInDays: 3,
    supportOrg: { anonymous: true },
    openCategoriesOnApplication: 1,
    listSlug: "p3Zt8LwQ1c",
    categorySlug: "community-outreach",
    matchedOn: "Matches your Public Health focus area",
    _status: "Open",
    _postedByOrgId: "org-anon-1",
  },
  {
    id: "pr-3",
    category: "Program evaluation",
    opportunity: "NIH Community Health Equity Research Initiative",
    subawardRange: "$40,000 – $60,000",
    closesInDays: 12,
    supportOrg: { anonymous: false, name: "Riverbend Health Alliance", location: "Eugene, OR", initials: "RH" },
    invited: true,
    openCategoriesOnApplication: 2,
    listSlug: "m9Xb4RnT6e",
    categorySlug: "program-evaluation",
    matchedOn: "Matches your Community Health program",
    _status: "Open",
    _postedByOrgId: "org-riverbend",
  },
  {
    id: "pr-4",
    category: "Youth mentoring",
    opportunity: "DOJ Youth Violence Prevention Program",
    subawardRange: "$25,000 – $35,000",
    closesInDays: 18,
    supportOrg: { anonymous: true },
    respondedDaysAgo: 6,
    openCategoriesOnApplication: 2,
    listSlug: "w2Hd7YsK5f",
    categorySlug: "youth-mentoring",
    matchedOn: "Stretch fit: related to your Youth Services focus area",
    _status: "Open",
    _postedByOrgId: "org-anon-2",
  },
  // Never shown: closed, filled, and the viewer's own request.
  {
    id: "pr-x1",
    category: "Data analytics",
    opportunity: "NSF Civic Innovation Challenge",
    subawardRange: "$10,000 – $15,000",
    closesInDays: -2,
    supportOrg: { anonymous: true },
    openCategoriesOnApplication: 0,
    listSlug: "a1",
    categorySlug: "data-analytics",
    _status: "Closed",
    _postedByOrgId: "org-anon-3",
  },
  {
    id: "pr-x2",
    category: "Housing navigation",
    opportunity: "HUD Continuum of Care",
    subawardRange: "$30,000 – $45,000",
    closesInDays: 9,
    supportOrg: { anonymous: true },
    openCategoriesOnApplication: 0,
    listSlug: "a2",
    categorySlug: "housing-navigation",
    _status: "Filled",
    _postedByOrgId: "org-anon-4",
  },
  {
    id: "pr-x3",
    category: "Food distribution",
    opportunity: "USDA Community Food Projects",
    subawardRange: "$20,000 – $30,000",
    closesInDays: 14,
    supportOrg: { anonymous: false, name: "Greenfield Community Trust", location: "Salem, OR", initials: "GC" },
    openCategoriesOnApplication: 1,
    listSlug: "a3",
    categorySlug: "food-distribution",
    _status: "Open",
    _postedByOrgId: VIEWER_ORG_ID,
  },
];

/** Rules 1 + 2. Everything with a leading underscore is stripped from what the browser receives. */
export function eligiblePartnerRequests(
  items: PartnerRequestFeedItem[] = partnerRequestFeedSeed,
  viewerOrgId: string = VIEWER_ORG_ID,
): PartnerRequestFeedItem[] {
  return items.filter((i) => i._status === "Open" && i._postedByOrgId !== viewerOrgId);
}

/**
 * Order within the partner-request group: invited first, then not-yet-responded
 * by soonest close, then already-responded last (they stay visible as a receipt
 * but never take the lead slot from something actionable).
 */
export function rankPartnerRequests(items: PartnerRequestFeedItem[]): PartnerRequestFeedItem[] {
  const tier = (i: PartnerRequestFeedItem) => (i.invited ? 0 : i.respondedDaysAgo !== undefined ? 2 : 1);
  return [...items].sort((a, b) => tier(a) - tier(b) || a.closesInDays - b.closesInDays);
}

export type MixedFeedEntry<G> =
  | { kind: "grant"; grant: G }
  | { kind: "partner-request"; request: PartnerRequestFeedItem };

/**
 * Mixing: grants keep their Project Fit order. Up to PARTNER_REQUEST_MAX_CARDS
 * partner requests are interleaved at slots 2 and 5 so the feed leads with the
 * best grant and a partner request is never more than one scroll away. Total
 * stays at `maxCards` (6): partner requests displace the lowest-fit grants,
 * never the top one. With too few grants, partner requests fill from the front
 * of the remaining space; with none, the feed is grants only (no placeholder).
 */
export function mixFeed<G>(grants: G[], requests: PartnerRequestFeedItem[], maxCards = 6): MixedFeedEntry<G>[] {
  const prs = rankPartnerRequests(requests).slice(0, PARTNER_REQUEST_MAX_CARDS);
  const out: MixedFeedEntry<G>[] = [];
  let g = 0;
  let p = 0;
  for (let slot = 0; slot < maxCards; slot++) {
    const wantsPartner = (PARTNER_REQUEST_SLOTS as readonly number[]).includes(slot) || g >= grants.length;
    if (wantsPartner && p < prs.length) out.push({ kind: "partner-request", request: prs[p++] });
    else if (g < grants.length) out.push({ kind: "grant", grant: grants[g++] });
    else if (p < prs.length) out.push({ kind: "partner-request", request: prs[p++] });
    else break;
  }
  return out;
}

/** Fixed "today" for design previews so frames are stable; the live feed passes `new Date()`. */
export function closeDate(item: Pick<PartnerRequestFeedItem, "closesInDays">, today = new Date()): Date {
  const d = new Date(today);
  d.setDate(d.getDate() + item.closesInDays);
  return d;
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function isClosingSoon(item: Pick<PartnerRequestFeedItem, "closesInDays">): boolean {
  return item.closesInDays >= 0 && item.closesInDays <= CLOSING_SOON_DAYS;
}

/** "Closes today" / "Closes tomorrow" / "Closes in 3 days" for the closing-soon tag. */
export function closingSoonLabel(days: number): string {
  if (days <= 0) return "Closes today";
  if (days === 1) return "Closes tomorrow";
  return `Closes in ${days} days`;
}

/**
 * Where the card's button goes.
 * - Invited → the list (TP-2019 decision 12: invitations always land on the list,
 *   invited card first).
 * - Otherwise → that category's page (TP-1983). The card is already one category;
 *   the page offers "All partner requests" when the application has more than one open.
 * Prototype note: the real routes are not built in this repo, so both resolve to the
 * existing public partner request page.
 */
export function partnerRequestHref(item: PartnerRequestFeedItem): string {
  void item;
  return "/publicpartner-open-member";
}

export function partnerRequestRoute(item: PartnerRequestFeedItem): string {
  return item.invited
    ? `/partner-calls/${item.listSlug}`
    : `/partner-calls/${item.listSlug}/${item.categorySlug}`;
}
