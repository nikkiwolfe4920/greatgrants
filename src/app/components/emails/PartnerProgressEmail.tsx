import { Button } from "../ui/button";
import { PartnerEmailShell } from "./PartnerEmailShell";
import { PartnerEmailDetails } from "./PartnerEmailDetails";
import type { PartnerProgressEmailData, PartnerProgressEmailId } from "@/data/partnerEmails";

/**
 * Partnership progress emails E6 / E7 / E8 (Support Organization &
 * Sub-recipient Experience v1.4, Feature M).
 *
 * - E6 Information submitted: to the support organization, the first time the
 *   sub-recipient sends the information request. CTA: Review information.
 * - E7 Changes requested: to the sub-recipient. Points to the notes on the
 *   platform; the notes themselves are never pasted into the email.
 *   CTA: View requested changes.
 * - E8 Signed MOU sent for final approval: confirmation to the sub-recipient.
 *   CTA: View partnership.
 *
 * No attachments: the MOU and any other file are reached only through the
 * signed link behind the CTA. Copy says "support organization" and
 * "sub-recipient", never "prime"; sub-recipient copy says the opportunity
 * name, not "your application".
 */
export const PROGRESS_SUBJECT: Record<PartnerProgressEmailId, (d: PartnerProgressEmailData) => string> = {
  E6: (d) => `${d.subRecipientName} submitted information for ${d.applicationName}`,
  E7: (d) => `${d.supportOrganizationName} requested changes for ${d.opportunityName}`,
  E8: (d) => `Your signed MOU was sent to ${d.supportOrganizationName} for final approval`,
};

export function PartnerProgressEmail({
  id,
  data,
}: {
  id: PartnerProgressEmailId;
  data: PartnerProgressEmailData;
}) {
  const toSupport = id === "E6";
  const receivingOrg = toSupport ? data.supportOrganizationName : data.subRecipientName;

  const heading = {
    E6: "Information submitted",
    E7: "Changes requested",
    E8: "Your signed MOU is with " + data.supportOrganizationName,
  }[id];

  const body = {
    E6: (
      <>
        {data.subRecipientName} sent the information you requested for {data.applicationName}.
        Review it and either request changes or continue to the MOU. Please act by the NOFO
        deadline, {data.nofoDeadline}.
      </>
    ),
    E7: (
      <>
        {data.supportOrganizationName} reviewed your information for {data.opportunityName} and
        requested changes. Their notes are on Great Grants. Update your information and resubmit
        by the NOFO deadline, {data.nofoDeadline}.
      </>
    ),
    E8: (
      <>
        We sent your signed MOU for {data.opportunityName} to {data.supportOrganizationName} for
        final approval. Nothing more is needed from you right now. The NOFO deadline is{" "}
        {data.nofoDeadline}.
      </>
    ),
  }[id];

  const rows = {
    E6: [
      { label: "Sub-recipient", value: data.subRecipientName },
      { label: "Application", value: data.applicationName },
      { label: "What happened", value: "Information submitted" },
      { label: "Act by (NOFO deadline)", value: data.nofoDeadline },
    ],
    E7: [
      { label: "Support organization", value: data.supportOrganizationName },
      { label: "Opportunity", value: data.opportunityName },
      { label: "What happened", value: "Changes requested" },
      { label: "Act by (NOFO deadline)", value: data.nofoDeadline },
    ],
    E8: [
      { label: "Support organization", value: data.supportOrganizationName },
      { label: "Opportunity", value: data.opportunityName },
      { label: "What happened", value: "Signed MOU sent for final approval" },
      { label: "NOFO deadline", value: data.nofoDeadline },
    ],
  }[id];

  const nextStep = {
    E6: null,
    E7: "The requested changes and notes are on the partnership page.",
    E8: `${data.supportOrganizationName} will confirm the MOU once they approve it. You can open the partnership any time to check its status.`,
  }[id];

  const cta = { E6: "Review information", E7: "View requested changes", E8: "View partnership" }[id];

  return (
    <PartnerEmailShell
      footer={
        <>
          <p>
            You&rsquo;re receiving this because you&rsquo;re a member of {receivingOrg} on Great
            Grants. Any member can move this partnership forward.
          </p>
          <p>
            No files are attached to this email. Open the partnership on Great Grants to see
            documents, including the MOU.
          </p>
          <p>Manage partner notifications · Great Grants, Servant IO</p>
        </>
      }
    >
      <h1
        className="text-[28px] font-normal leading-[34px] text-[#181d27]"
        style={{ fontFamily: "Lustria, serif" }}
      >
        {heading}
      </h1>

      <p className="text-base leading-6 text-[#414651]">Hi {data.recipientFirstName},</p>
      <p className="text-base leading-6 text-[#414651]">{body}</p>

      <PartnerEmailDetails rows={rows} />

      {nextStep && <p className="text-base leading-6 text-[#414651]">{nextStep}</p>}

      <div className="flex w-full items-center">
        <Button
          asChild
          className="h-auto bg-[#0e9384] px-4 py-2.5 text-base font-semibold text-white shadow-xs hover:bg-[#107569]"
        >
          <a href="#">{cta}</a>
        </Button>
      </div>
    </PartnerEmailShell>
  );
}
