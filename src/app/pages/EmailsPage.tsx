import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Monitor, Smartphone } from "lucide-react";
import { Button } from "../components/ui/button";
import { GrantAlertSimilarGrantsEmail } from "../components/emails/GrantAlertSimilarGrantsEmail";
import { WeeklyAlertDigestEmail } from "../components/emails/WeeklyAlertDigestEmail";
import { PartnerInvitationEmail } from "../components/emails/PartnerInvitationEmail";
import { PartnerSelectedEmail } from "../components/emails/PartnerSelectedEmail";
import { PartnerNotSelectedEmail } from "../components/emails/PartnerNotSelectedEmail";
import { PartnerDeadlineEmail } from "../components/emails/PartnerDeadlineEmail";
import { PartnerProgressEmail, PROGRESS_SUBJECT } from "../components/emails/PartnerProgressEmail";
import {
  partnerInfoSubmittedMock,
  partnerChangesRequestedMock,
  partnerSignedMouSentMock,
  partnerDeadlineSubRecipientMine,
  partnerDeadlineSubRecipientTheirs,
  partnerDeadlineSupportMine,
  partnerDeadlineSupportTheirs,
} from "@/data/partnerEmails";
import { SubrecipientNotifications } from "../components/notifications/SubrecipientNotifications";
import { PrimaryNotifications } from "../components/notifications/PrimaryNotifications";
import { StartApplicationPrompt } from "../components/dashboard/ApplicationStatusList";
import { RecommendedGrants } from "../components/dashboard/RecommendedGrants";
import { NoProgramsEmptyState } from "../components/dashboard/NoProgramsEmptyState";

type Viewport = "desktop" | "mobile";

const VIEWPORT_WIDTH: Record<Viewport, string> = {
  desktop: "640px",
  mobile: "375px",
};

/**
 * /emails — preview gallery for Great Grants transactional/digest email
 * templates, in the same "implemented Figma design as a live page" spirit
 * as /copy and /design-system.
 *
 * Every template renders with normal document flow (not the fixed-width
 * absolute-position canvas Figma exports), so the viewport toggle below
 * proves each one reflows correctly rather than just resembling the frame
 * at one fixed size.
 */
export function EmailsPage() {
  const [viewport, setViewport] = useState<Viewport>("desktop");

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-1 text-2xl font-semibold text-gray-900">Emails</h1>
        <p className="mb-6 text-sm text-gray-500">
          Grant alert email templates, built responsive for any inbox width.
        </p>

        <div className="mb-10 inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1">
          <ViewportButton
            active={viewport === "desktop"}
            onClick={() => setViewport("desktop")}
            icon={<Monitor className="size-4" />}
            label="Desktop"
          />
          <ViewportButton
            active={viewport === "mobile"}
            onClick={() => setViewport("mobile")}
            icon={<Smartphone className="size-4" />}
            label="Mobile"
          />
        </div>

        <EmailPreviewSection
          viewport={viewport}
          title="New Similar Grants Alert"
          description={
            <>
              Figma node 13002:22993 &mdash; sent the moment a saved alert (per-grant or saved-search,
              see <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">useGrantAlerts</code>) turns up
              similar grants. Surfaces the top 3 matches for that one alert.
            </>
          }
        >
          <GrantAlertSimilarGrantsEmail />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="Weekly Alert Digest"
          description={
            <>
              Figma node 13310:9565, extended into the combined weekly send: one email rolls up{" "}
              <em>every</em> grant alert a user has active. Watched grants that changed this week
              (e.g. &ldquo;Church-Based Small Business Development Fund&rdquo;) each get their own
              card with a date/amendment/status/sponsor/NOFO change feed; grants with nothing to
              report fold into a single &ldquo;N More Grants with No Changes&rdquo; card instead of
              a separate email per alert.
            </>
          }
        >
          <WeeklyAlertDigestEmail />
        </EmailPreviewSection>

        <h2 className="mb-1 mt-16 text-xl font-semibold text-gray-900">Partner invitations</h2>
        <p className="mb-6 max-w-2xl text-sm leading-5 text-gray-500">
          Sent as part of the partner-call flow on{" "}
          <Link to="/publicpartner-open" className="font-medium text-teal-600 hover:underline">
            /publicpartner-open
          </Link>
          : an org is invited directly to a role, then told whether it was selected.
        </p>

        <EmailPreviewSection
          viewport={viewport}
          title="Partner invitation (to sub-recipient)"
          description={
            <>
              Figma node 15494:25670 &mdash; sent when a prime applicant invites an org directly to
              join their application as a sub-recipient for a named role, with no account required
              to review or accept.
            </>
          }
        >
          <PartnerInvitationEmail />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="You were selected"
          description={
            <>
              Figma node 15494:25731 &mdash; sent when the prime applicant chooses this org as the
              sub-recipient for the role after the invitation above.
            </>
          }
        >
          <PartnerSelectedEmail />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="Not selected"
          description={
            <>
              Figma node 15494:25766 &mdash; sent to the other orgs that responded to the prime&rsquo;s
              open Partner Call once the role has been filled by someone else.
            </>
          }
        >
          <PartnerNotSelectedEmail />
        </EmailPreviewSection>

        <h2 className="mb-1 mt-16 text-xl font-semibold text-gray-900">Partnership progress</h2>
        <p className="mb-6 max-w-2xl text-sm leading-5 text-gray-500">
          Support Organization &amp; Sub-recipient Experience v1.4, Feature M. E6&ndash;E8 carry a
          partnership from information request through MOU acceptance. Each goes to every member of
          the receiving organization, names the support organization, sub-recipient and
          opportunity, and gives the NOFO deadline as the date to act by. No documents are
          attached: files, including the MOU, are reached only through a signed link to the
          platform.
        </p>

        <EmailPreviewSection
          viewport={viewport}
          title="E6 — Information submitted (to support organization)"
          description={
            <>
              Trigger: sub-recipient sends the information request for the first time (Info
              requested &rarr; Info submitted). Subject: <em>{PROGRESS_SUBJECT.E6(partnerInfoSubmittedMock)}</em>. CTA: Review information.
            </>
          }
        >
          <PartnerProgressEmail id="E6" data={partnerInfoSubmittedMock} />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="E7 — Changes requested (to sub-recipient)"
          description={
            <>
              Trigger: support organization requests changes (Info submitted or Resubmitted &rarr;
              Changes requested). Links to the notes on the platform; the notes are not pasted into
              the email. Subject: <em>{PROGRESS_SUBJECT.E7(partnerChangesRequestedMock)}</em>. CTA: View requested changes.
            </>
          }
        >
          <PartnerProgressEmail id="E7" data={partnerChangesRequestedMock} />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="E8 — Signed MOU sent for final approval (to sub-recipient)"
          description={
            <>
              Trigger: sub-recipient sends the signed MOU (MOU sent &rarr; Signed MOU submitted).
              Confirmation only. Subject: <em>{PROGRESS_SUBJECT.E8(partnerSignedMouSentMock)}</em>. CTA: View partnership.
            </>
          }
        >
          <PartnerProgressEmail id="E8" data={partnerSignedMouSentMock} />
        </EmailPreviewSection>

        <h2 className="mb-1 mt-16 text-xl font-semibold text-gray-900">Deadline notices</h2>
        <p className="mb-6 max-w-2xl text-sm leading-5 text-gray-500">
          TP-2458 state #11, Figma &ldquo;Trasactional Emails&rdquo; node 17636-31337. Sent once per
          partnership, 3 days before the NOFO deadline, from Great Grants (system) to every member
          of the receiving organization. Skipped if the partnership is Declined, Final Approved or
          Deadline Passed. No email is sent when the deadline is reached or passed; X1 and X2 are the
          only deadline emails. The{" "}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">#current_step</code> token has
          two variants: the recipient owns the step, or the other organization does.
        </p>

        <EmailPreviewSection
          viewport={viewport}
          title="X1 — Sub-recipient, step is theirs"
          description={<>Subject: <em>Your partnership expires in 3 days</em>. CTA: Continue.</>}
        >
          <PartnerDeadlineEmail audience="sub-recipient" data={partnerDeadlineSubRecipientMine} />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="X1 — Sub-recipient, waiting on support organization"
          description={<>Same email; #current_step reads &ldquo;Waiting on #support_organization_name to send the MOU&rdquo;.</>}
        >
          <PartnerDeadlineEmail audience="sub-recipient" data={partnerDeadlineSubRecipientTheirs} />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="X2 — Support organization, step is theirs"
          description={<>Subject: <em>Partnership with #sub_recipient_name expires in 3 days</em>. CTA: Review partnership.</>}
        >
          <PartnerDeadlineEmail audience="support" data={partnerDeadlineSupportMine} />
        </EmailPreviewSection>

        <EmailPreviewSection
          viewport={viewport}
          title="X2 — Support organization, waiting on sub-recipient"
          description={<>Same email; #current_step reads &ldquo;Waiting on #sub_recipient_name to sign the MOU&rdquo;.</>}
        >
          <PartnerDeadlineEmail audience="support" data={partnerDeadlineSupportTheirs} />
        </EmailPreviewSection>

        <h2 className="mb-1 mt-16 text-xl font-semibold text-gray-900">Partnership notifications</h2>
        <p className="mb-6 max-w-2xl text-sm leading-5 text-gray-500">
          In-app counterpart to the partner emails above: one module per role, same design. Each
          notification names the partner need and federal opportunity it&rsquo;s about, shows a
          status, and ends in the next step.
        </p>

        <h3 className="mb-3 text-base font-semibold text-gray-900">Standard</h3>
        <NotificationPair />

        <h3 className="mb-1 mt-10 text-base font-semibold text-gray-900">Compact &mdash; 340px</h3>
        <p className="mb-3 max-w-2xl text-sm leading-5 text-gray-500">
          For the 340px side rail (the Dashboard&rsquo;s support column). Same content and states;
          the leading icon moves into the status chip and CTAs stack full-width so every button
          keeps a comfortable tap target.
        </p>
        <NotificationPair compact />

        <h2 className="mb-1 mt-16 text-xl font-semibold text-gray-900">Dashboard empty states</h2>
        <p className="mb-6 max-w-2xl text-sm leading-5 text-gray-500">
          The{" "}
          <Link to="/" className="font-medium text-teal-600 hover:underline">
            Dashboard
          </Link>
          &rsquo;s two work-column modules when there&rsquo;s nothing to show yet: no active
          applications, and no grants scoring 60% Project Fit or higher.
        </p>

        <h3 className="mb-3 text-base font-semibold text-gray-900">Pick up where you left off</h3>
        <div className="mb-10 rounded-2xl bg-gray-100 p-6">
          <StartApplicationPrompt />
        </div>

        <h3 className="mb-3 text-base font-semibold text-gray-900">Recommended for you</h3>
        <div className="mb-12 rounded-2xl bg-gray-100 p-6">
          <RecommendedGrants forceEmpty />
        </div>

        <h3 className="mb-1 mt-10 text-base font-semibold text-gray-900">No programs</h3>
        <p className="mb-3 max-w-2xl text-sm leading-5 text-gray-500">
          One module that replaces both of the above when the org has zero programs, since matches
          and applications both come from programs. The Dashboard header still shows above it. Its
          only primary CTA, &ldquo;Create a program&rdquo;, goes to{" "}
          <Link to="/project-details" className="font-medium text-teal-600 hover:underline">
            /project-details
          </Link>
          .
        </p>
        <div className="mb-12 rounded-2xl bg-gray-100 p-6">
          <NoProgramsEmptyState />
        </div>

        <div className="mt-4 flex items-center gap-1 text-sm text-gray-500">
          <span>Alerts are managed on</span>
          <Link to="/search" className="inline-flex items-center gap-1 font-medium text-teal-600 hover:underline">
            /search
            <ArrowRight className="size-3.5" />
          </Link>
          <span>and on each grant&rsquo;s detail page.</span>
        </div>
      </div>
    </div>
  );
}

function NotificationPair({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mb-12 rounded-2xl bg-gray-100 p-6">
      <div
        className={`grid grid-cols-1 gap-8 ${
          compact ? "justify-items-center md:grid-cols-2" : "md:grid-cols-2"
        } md:items-start`}
      >
        <div className="w-full min-w-0" style={compact ? { maxWidth: 340 } : undefined}>
          <h4 className="mb-1 text-base font-semibold text-gray-900">Sub-recipient</h4>
          {!compact && (
            <p className="mb-3 text-sm leading-5 text-gray-500">
              Tracks their request to join someone else&rsquo;s application: in review, approved
              (with progress through the 8 items), or not approved.
            </p>
          )}
          <div className={compact ? "mt-3" : undefined}>
            <SubrecipientNotifications compact={compact} />
          </div>
        </div>
        <div className="w-full min-w-0" style={compact ? { maxWidth: 340 } : undefined}>
          <h4 className="mb-1 text-base font-semibold text-gray-900">Primary applicant</h4>
          {!compact && (
            <p className="mb-3 text-sm leading-5 text-gray-500">
              Requests waiting on a decision (approve or decline, with confirmation), and
              partners who&rsquo;ve finished their part.
            </p>
          )}
          <div className={compact ? "mt-3" : undefined}>
            <PrimaryNotifications compact={compact} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ViewportButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
        active ? "bg-teal-600 text-white" : "text-gray-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function EmailPreviewSection({
  viewport,
  title,
  description,
  children,
}: {
  viewport: Viewport;
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-1 text-lg font-semibold text-gray-900">{title}</h2>
      <p className="mb-5 max-w-2xl text-sm leading-5 text-gray-500">{description}</p>
      <div className="flex justify-center rounded-2xl bg-gray-100 p-6">
        <div
          className="max-w-full overflow-hidden rounded-xl border border-gray-200 shadow-sm transition-[width] duration-200"
          style={{ width: VIEWPORT_WIDTH[viewport] }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
