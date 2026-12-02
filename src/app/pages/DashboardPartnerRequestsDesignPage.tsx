import type { ReactNode } from "react";
import { TooltipProvider } from "../components/ui/tooltip";
import { GrantResultCard } from "../components/GrantResultCard";
import { PartnerRequestCard } from "../components/dashboard/PartnerRequestCard";
import {
  mixFeed,
  partnerRequestFeedSeed,
  partnerRequestRoute,
  type PartnerRequestFeedItem,
} from "@/data/partnerRequestFeed";

/**
 * Design frames + notes: partner requests in Dashboard "Recommended for you".
 * Tickets: TP-2019 (list, copy table, decisions 8/9), TP-1983 (category page).
 * Route: /dashboard-partner-requests (design review only; not linked from the app).
 */

const CABIN = { fontFamily: "Cabin, sans-serif" } as const;
const LUSTRIA = { fontFamily: "Lustria, serif" } as const;
// Fixed so every frame reads the same on any day. 2026-12-02 is "today" for these frames.
const TODAY = new Date(2026, 11, 2);
const noop = () => {};

const [published, anonymous, invited, responded] = partnerRequestFeedSeed.filter((i) => i._status === "Open");
const byId = (id: string): PartnerRequestFeedItem => partnerRequestFeedSeed.find((i) => i.id === id)!;

const publishedCard: PartnerRequestFeedItem = { ...published };
const anonymousCard: PartnerRequestFeedItem = { ...anonymous, closesInDays: 16 };
const respondedCard: PartnerRequestFeedItem = { ...responded };
const invitedCard: PartnerRequestFeedItem = { ...invited, closesInDays: 12 };
const closingSoonCard: PartnerRequestFeedItem = { ...published, id: "pr-cs", closesInDays: 2 };
const invitedAnonClosing: PartnerRequestFeedItem = { ...anonymous, id: "pr-ia", invited: true, closesInDays: 1 };

const sampleGrants = [
  {
    id: "g1",
    title: "Community Food Security Program — Planning Grants",
    description: "",
    status: "Open" as const,
    maxAmount: 250000,
    location: "United States",
    closeDate: "Jan 15, 2027",
  },
  {
    id: "g2",
    title: "Healthy Communities Nutrition Education Initiative",
    description: "",
    status: "Open" as const,
    maxAmount: 120000,
    location: "Oregon",
    closeDate: "Feb 3, 2027",
  },
  {
    id: "g3",
    title: "Rural Public Health Access Fund",
    description: "",
    status: "Open" as const,
    maxAmount: 75000,
    location: "United States",
    closeDate: "Feb 20, 2027",
  },
  {
    id: "g4",
    title: "Youth Wellness Community Grants",
    description: "",
    status: "Open" as const,
    maxAmount: 50000,
    location: "Pacific Northwest",
    closeDate: "Mar 10, 2027",
  },
];
const fits = [92, 84, 77, 68];

function Frame({ title, note, children, width }: { title: string; note?: string; children: ReactNode; width?: number }) {
  return (
    <figure className="min-w-0" style={width ? { width } : undefined}>
      <figcaption className="mb-2">
        <p className="text-sm font-semibold text-gray-900" style={CABIN}>{title}</p>
        {note && <p className="text-xs text-gray-500 mt-0.5" style={CABIN}>{note}</p>}
      </figcaption>
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">{children}</div>
    </figure>
  );
}

function Mobile({ children }: { children: ReactNode }) {
  return <div className="mx-auto" style={{ width: 343 }}>{children}</div>;
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mb-12">
      <h2 id={id} className="text-xl text-gray-900" style={LUSTRIA}>{title}</h2>
      {intro && <p className="mt-1 mb-5 text-sm text-gray-600 max-w-3xl" style={CABIN}>{intro}</p>}
      {children}
    </section>
  );
}

function Pin({ n }: { n: number }) {
  return (
    <span className="inline-flex w-5 h-5 rounded-full bg-gray-900 text-white text-[11px] font-semibold items-center justify-center shrink-0">
      {n}
    </span>
  );
}

function Annotations({ items }: { items: Array<[number, string]> }) {
  return (
    <ol className="space-y-2.5" style={CABIN}>
      {items.map(([n, text]) => (
        <li key={n} className="flex gap-2.5 text-sm text-gray-700">
          <Pin n={n} />
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

function Q({ q, a, tag }: { q: string; a: string; tag: "Answered" | "Assumed" }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4" style={CABIN}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-gray-900">{q}</p>
        <span
          className={`text-[11px] font-semibold rounded px-1.5 py-0.5 shrink-0 ${
            tag === "Answered" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-800"
          }`}
        >
          {tag}
        </span>
      </div>
      <p className="mt-1.5 text-sm text-gray-600">{a}</p>
    </div>
  );
}

function MixedFeed({ requests }: { requests: PartnerRequestFeedItem[] }) {
  const grantEntries = sampleGrants.map((g, i) => ({ g, fit: fits[i] }));
  const feed = mixFeed(grantEntries, requests, 6);
  return (
    <ul className="space-y-3">
      {feed.map((e, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-3 top-3 z-10 hidden xl:block"><Pin n={i + 1} /></span>
          {e.kind === "grant" ? (
            <GrantResultCard
              grant={e.grant.g}
              projectFit={e.grant.fit}
              titleMaxChars={106}
              hideDescription
              onOpen={noop}
              onToggleDismiss={noop}
              onToggleWatch={noop}
            />
          ) : (
            <PartnerRequestCard item={e.request} today={TODAY} onOpen={noop} />
          )}
        </li>
      ))}
    </ul>
  );
}

export function DashboardPartnerRequestsDesignPage() {
  const mixed = [invitedCard, closingSoonCard, respondedCard, anonymousCard].map((r, i) => ({ ...r, id: `m${i}` }));
  return (
    <TooltipProvider>
      <div className="max-w-[1200px] mx-auto p-6 sm:p-8" style={CABIN}>
        <header className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Dashboard · Recommended for you</p>
          <h1 className="mt-1 text-3xl text-gray-900" style={LUSTRIA}>Partner requests in the feed</h1>
          <p className="mt-2 text-sm text-gray-600 max-w-3xl">
            Design frames and notes for showing published partner requests next to grants. Source: TP-2019 (list,
            copy table, decisions 8 and 9) and TP-1983 (category page). User-facing nouns are only “partner
            request” and “sub-recipient”.
          </p>
        </header>

        <Section
          id="frames-published"
          title="1 · Card in the feed: published and anonymous"
          intro="Same card on desktop and mobile; it reflows by container width. The violet edge and “Partner request” label set it apart from grant cards, and it has no Project Fit bar, Exclude or Watch."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Frame title="Desktop · published" note="Support organization named, with location and initials avatar.">
              <PartnerRequestCard item={publishedCard} today={TODAY} onOpen={noop} />
            </Frame>
            <Frame title="Desktop · anonymous" note="No name, location or initials. Generic avatar. No hint of how many organizations.">
              <PartnerRequestCard item={anonymousCard} today={TODAY} onOpen={noop} />
            </Frame>
            <Frame title="Mobile (343 px) · published">
              <Mobile><PartnerRequestCard item={publishedCard} today={TODAY} onOpen={noop} /></Mobile>
            </Frame>
            <Frame title="Mobile (343 px) · anonymous">
              <Mobile><PartnerRequestCard item={anonymousCard} today={TODAY} onOpen={noop} /></Mobile>
            </Frame>
          </div>
          <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4">
            <Annotations
              items={[
                [1, "Eyebrow “Partner request”: always shown, so the card is never mistaken for a grant."],
                [2, "Heading “{category} partner request”, then “For {opportunity}”, then why it surfaced (stretch fits say so)."],
                [3, "Support organization line. Published: “Posted by {name} · {city, state} · Lead applicant” with initials. Anonymous: “Posted by a lead applicant” with a generic avatar."],
                [4, "Facts: estimated subaward range and “Closes {date}”. No geography (TP-2019 decision 3)."],
                [5, "“View partner request”: secondary, small, eye icon. The whole card is also clickable."],
              ]}
            />
          </div>
        </Section>

        <Section
          id="frames-states"
          title="2 · States"
          intro="Tags stack in a fixed order: Invited, You responded, Closes soon. “Closes soon” means 7 days or fewer."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Frame title="Already responded" note="“You responded on {date}”. Opens the page in its already-responded state (TP-1983). Sorts last among partner requests.">
              <PartnerRequestCard item={respondedCard} today={TODAY} onOpen={noop} />
            </Frame>
            <Frame title="Invited" note="Invited tag; no inviter name anywhere on the card. Opens the list (TP-2019), invited card first.">
              <PartnerRequestCard item={invitedCard} today={TODAY} onOpen={noop} />
            </Frame>
            <Frame title="Closing soon" note="Amber tag: “Closes in {n} days”, “Closes tomorrow”, “Closes today”.">
              <PartnerRequestCard item={closingSoonCard} today={TODAY} onOpen={noop} />
            </Frame>
            <Frame title="Invited + anonymous + closing soon" note="States combine. Still no name, location or initials.">
              <PartnerRequestCard item={invitedAnonClosing} today={TODAY} onOpen={noop} />
            </Frame>
            <Frame title="Mobile · responded"><Mobile><PartnerRequestCard item={respondedCard} today={TODAY} onOpen={noop} /></Mobile></Frame>
            <Frame title="Mobile · invited"><Mobile><PartnerRequestCard item={invitedCard} today={TODAY} onOpen={noop} /></Mobile></Frame>
            <Frame title="Mobile · closing soon"><Mobile><PartnerRequestCard item={closingSoonCard} today={TODAY} onOpen={noop} /></Mobile></Frame>
          </div>
        </Section>

        <Section
          id="frames-mixed"
          title="3 · Mixed feed, annotated"
          intro="Six cards: four grants in Project Fit order, two partner requests at slots 2 and 5."
        >
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] items-start">
            <div className="rounded-xl border border-gray-200 bg-white p-5 xl:pl-8">
              <h3 className="text-lg text-gray-900 mb-4" style={LUSTRIA}>Recommended for you</h3>
              <MixedFeed requests={mixed} />
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <Annotations
                items={[
                  [1, "Slot 1 is always the best-fit grant. A partner request never takes the lead."],
                  [2, "Slot 2: first partner request. The invited one is pinned here when there is one; otherwise the soonest-closing."],
                  [3, "Grants keep Project Fit order. Partner requests are not scored, so they have no bar."],
                  [4, "Grants 3 and 4 follow. Partner requests displace the lowest-fit grants, never the top one."],
                  [5, "Slot 5: second partner request. Already-responded ones rank last, so they only show if there is room."],
                  [6, "Last card: the next grant. Total stays at 6. “See more” still goes to Grant Search."],
                ]}
              />
            </div>
          </div>
        </Section>

        <Section id="notes" title="4 · Design notes: open questions" intro="Answered where the tickets decide it; otherwise explicitly assumed, to be confirmed with Nick before engineering tickets are written.">
          <div className="grid gap-3 lg:grid-cols-2">
            <Q tag="Answered" q="Which partner requests appear?" a="Open only. Closed and Filled never appear (TP-2019 decision 2). Never one from the viewer's own organization. Anonymity is decided on the server on every request (decisions 8 and 9)." />
            <Q tag="Answered" q="What does the card open: partner request or the list?" a="The category page (TP-1983) for a normal card, since the card is already one category and that page offers All partner requests when more than one is open. Invited cards open the list (TP-2019), invited card first, because decision 12 says invitations always land there." />
            <Q tag="Answered" q="Anonymous support organization line" a="“Posted by a lead applicant” with a generic avatar: no name, city, state or initials (decisions 9 and 21). One line only, so nothing implies several organizations." />
            <Q tag="Answered" q="Copy" a="Eyebrow “Partner request”; heading “{category} partner request”; button “View partner request”; “Lead applicant”; “sub-recipient” only. “Partner Call”, “Partner Need”, “partners wanted” and “role” never appear (decision 5)." />
            <Q tag="Assumed" q="Ordering" a="Grants keep Project Fit order. Partner requests sit at slots 2 and 5. Within them: invited first, then soonest close, then already-responded last. Assumption: partner requests have no score, so a fixed-slot rule is simpler and more predictable than inventing one." />
            <Q tag="Assumed" q="How many" a="At most 2 of the feed's 6 cards. Assumption: enough to be found without crowding out grants. With fewer than 4 grants, partner requests fill the gap. With none eligible, the feed is grants only, with no placeholder." />
            <Q tag="Assumed" q="Labeled?" a="Always, with the “Partner request” eyebrow, a violet edge and no Project Fit bar. Assumption: a sub-recipient request is a different action from applying for a grant, so it must read as different at a glance." />
            <Q tag="Assumed" q="Which partner requests are relevant?" a="Assumption: the category matches the viewer's programs or focus areas, and the card says which (“Matches your …”). A weaker match is labeled “Stretch fit”, as the Dashboard standard already requires. The matching rule needs engineering input." />
            <Q tag="Assumed" q="Closing soon" a="7 days or fewer, matching the other Dashboard deadline warnings. Closes at 11:59 pm ET on the close date (TP-1983)." />
            <Q tag="Assumed" q="Several support organizations on one opportunity" a="In the feed each card is one partner request, so nothing is grouped. All are shown as anonymous; the card never says that there are several. Per decision 15, only the application that became eligible first contributes cards." />
            <Q tag="Assumed" q="Exclude and Watch" a="Not on partner request cards: they are grant actions. A dismiss for partner requests can come later if there's demand." />
            <Q tag="Assumed" q="Several categories on one application" a="One card per category (one category = one request), within the 2-card cap, in the support organization's order (decision 19)." />
          </div>

          <h3 className="mt-8 mb-2 text-base font-semibold text-gray-900">Rules carried over from Version 1</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 max-w-3xl">
            <li>Only Open partner requests. Closed and Filled never appear.</li>
            <li>Never a partner request from the viewer's own organization.</li>
            <li>
              Anonymous when the support organization chose it, or when more than one support organization has a
              request-eligible application on the opportunity. The feed's API response for an anonymous card carries{" "}
              <code>supportOrg: {"{ anonymous: true }"}</code> and nothing else about the organization: no name, ID,
              location, initials, inviter name or organization count. Enforce this in the serializer, not in the UI.
            </li>
            <li>Destination pages stay <code>noindex, nofollow</code>. The feed is signed-in only, and the links use unguessable slugs.</li>
          </ul>

          <h3 className="mt-8 mb-2 text-base font-semibold text-gray-900">Destinations</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 max-w-3xl">
            <li>Normal, closing soon, responded: <code>{partnerRequestRoute(publishedCard)}</code></li>
            <li>Invited: <code>{partnerRequestRoute(invitedCard)}</code> (the list, invited card first)</li>
          </ul>
        </Section>
      </div>
    </TooltipProvider>
  );
}
