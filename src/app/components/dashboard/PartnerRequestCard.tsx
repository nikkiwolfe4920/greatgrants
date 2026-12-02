import { Banknote, Building2, Calendar, CheckCircle2, Clock, Eye, Handshake, MailOpen } from "lucide-react";
import { Button } from "../ui/button";
import {
  closeDate,
  closingSoonLabel,
  fmtDate,
  isClosingSoon,
  type PartnerRequestFeedItem,
} from "@/data/partnerRequestFeed";

/**
 * Partner request card for the Dashboard's "Recommended for you" feed.
 *
 * Deliberately NOT a GrantResultCard: it is labeled "Partner request", carries no
 * Project Fit bar, no Exclude / Watch actions and no program link, and its facts
 * are the sub-recipient's questions: what's the category, what's the subaward,
 * when does it close, who is asking.
 *
 * DEV ANNOTATION
 * - Anatomy: eyebrow (always) + state tags → "{category} partner request" →
 *   "For {opportunity}" → why-it-surfaced line → support organization line →
 *   facts row (subaward range, "Closes {date}") → "View partner request".
 * - State tags (any combination; order: Invited, You responded, Closes soon):
 *   Invited = this org was invited to this category; "You responded on {date}";
 *   closing soon = closes within CLOSING_SOON_DAYS (7).
 * - Support organization line:
 *     published → "Posted by {name} · {city, state} · Lead applicant" + initials avatar
 *     anonymous → "Posted by a lead applicant" + generic avatar. NO name, location or
 *     initials, and nothing that says how many organizations there are.
 * - Button: invited → partner request list (TP-2019, invited card first); otherwise the
 *   category's page (TP-1983). Already-responded opens the page in its responded state.
 * - Layout uses container queries so the same card is correct in a narrow column,
 *   a phone, and the design-preview frames.
 */

const CABIN = { fontFamily: "Cabin, sans-serif" } as const;

export function PartnerRequestCard({
  item,
  today,
  onOpen,
}: {
  item: PartnerRequestFeedItem;
  /** Previews pass a fixed date so frames are stable. */
  today?: Date;
  onOpen: () => void;
}) {
  const closes = fmtDate(closeDate(item, today));
  const responded = item.respondedDaysAgo !== undefined;
  const closingSoon = isClosingSoon(item);
  const respondedOn = responded
    ? fmtDate(closeDate({ closesInDays: -(item.respondedDaysAgo as number) }, today))
    : null;
  const org = item.supportOrg;

  return (
    <div className="@container">
      <div
        onClick={onOpen}
        className="bg-white border border-gray-200 border-l-4 border-l-violet-400 rounded-xl hover:shadow-md transition-all group cursor-pointer p-4 @md:p-5"
        style={CABIN}
      >
        {/* Eyebrow + state tags */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-200 rounded-md px-2 py-0.5">
            <Handshake className="w-3 h-3" aria-hidden />
            Partner request
          </span>
          {item.invited && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 bg-teal-50 border border-teal-200 rounded-md px-2 py-0.5">
              <MailOpen className="w-3 h-3" aria-hidden />
              Invited
            </span>
          )}
          {responded && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded-md px-2 py-0.5">
              <CheckCircle2 className="w-3 h-3" aria-hidden />
              You responded on {respondedOn}
            </span>
          )}
          {closingSoon && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-2 py-0.5">
              <Clock className="w-3 h-3" aria-hidden />
              {closingSoonLabel(item.closesInDays)}
            </span>
          )}
        </div>

        <h3 className="font-semibold text-gray-900 leading-snug break-words group-hover:text-teal-700 transition-colors">
          {item.category} partner request
        </h3>
        <p className="mt-1 text-sm text-gray-600 break-words line-clamp-2">For {item.opportunity}</p>
        {item.matchedOn && <p className="mt-1 text-xs text-gray-500">{item.matchedOn}</p>}

        {/* Support organization line */}
        <div className="mt-3 flex items-center gap-2 min-w-0">
          {org.anonymous ? (
            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0" aria-hidden>
              <Building2 className="w-3.5 h-3.5 text-gray-500" />
            </span>
          ) : (
            <span
              className="w-6 h-6 rounded-full bg-teal-50 text-teal-700 text-[10px] font-semibold flex items-center justify-center shrink-0"
              aria-hidden
            >
              {org.initials}
            </span>
          )}
          <p className="text-sm text-gray-600 min-w-0 break-words">
            {org.anonymous ? (
              "Posted by a lead applicant"
            ) : (
              <>
                Posted by <span className="font-medium text-gray-900">{org.name}</span> · {org.location} · Lead
                applicant
              </>
            )}
          </p>
        </div>

        {/* Facts + action */}
        <div className="mt-4 flex flex-col @md:flex-row @md:items-center @md:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
            <span className="inline-flex items-center gap-1.5 text-gray-600">
              <Banknote className="w-4 h-4" aria-hidden />
              <span className="font-semibold text-gray-900">{item.subawardRange}</span>
              <span className="sr-only">estimated subaward</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-gray-600">
              <Calendar className="w-4 h-4" aria-hidden />
              <span className="text-gray-700">Closes {closes}</span>
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 border-gray-300 text-gray-700 hover:bg-gray-50 w-full @md:w-auto"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
          >
            <Eye className="w-3.5 h-3.5" />
            View partner request
          </Button>
        </div>
      </div>
    </div>
  );
}
