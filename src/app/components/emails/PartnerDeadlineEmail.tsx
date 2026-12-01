import { Button } from "../ui/button";
import { PartnerEmailShell } from "./PartnerEmailShell";
import { PartnerEmailDetails } from "./PartnerEmailDetails";
import type { PartnerDeadlineEmailData } from "@/data/partnerEmails";

/**
 * Deadline notices X1 (sub-recipient) and X2 (support organization), TP-2458
 * state #11 — "Trasactional Emails" Figma frame, node 17636-31337.
 *
 * Sent once, 3 days before the NOFO deadline, to every member of the
 * receiving organization while the partnership isn't Final Approved. The
 * NOFO deadline is the governing deadline. Copy says "support organization"
 * and "sub-recipient", never "prime".
 */
export const DEADLINE_SUBJECT = {
  X1: "Your partnership expires in 3 days",
  X2: (subRecipientName: string) => `Partnership with ${subRecipientName} expires in 3 days`,
};

export function PartnerDeadlineEmail({
  audience,
  data,
}: {
  audience: "sub-recipient" | "support";
  data: PartnerDeadlineEmailData;
}) {
  const isSub = audience === "sub-recipient";
  const heading = isSub ? DEADLINE_SUBJECT.X1 : DEADLINE_SUBJECT.X2(data.subRecipientName);

  return (
    <PartnerEmailShell
      footer={
        <>
          <p>
            You&rsquo;re receiving this because you&rsquo;re a member of{" "}
            {isSub ? data.subRecipientName : data.supportOrganizationName} on Great Grants. Any
            member can move this partnership forward.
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
      {isSub ? (
        <p className="text-base leading-6 text-[#414651]">
          Your partnership with {data.supportOrganizationName} on {data.opportunityName} isn&rsquo;t
          complete, and the NOFO deadline is {data.nofoDeadline}.
        </p>
      ) : (
        <p className="text-base leading-6 text-[#414651]">
          Your partnership with {data.subRecipientName} on {data.applicationName} is still at{" "}
          {data.currentStep}, and the NOFO deadline is {data.nofoDeadline}.
        </p>
      )}

      <PartnerEmailDetails
        rows={[
          { label: isSub ? "Support organization" : "Sub-recipient", value: isSub ? data.supportOrganizationName : data.subRecipientName },
          { label: "NOFO deadline", value: data.nofoDeadline },
          { label: "Remaining step", value: data.currentStep },
        ]}
      />

      <p className="text-base leading-6 text-[#414651]">
        {isSub
          ? "If it isn’t completed by the deadline, the partnership will close."
          : "Finish the remaining steps or decline the partnership."}
      </p>

      <div className="flex w-full items-center">
        <Button
          asChild
          className="h-auto bg-[#0e9384] px-4 py-2.5 text-base font-semibold text-white shadow-xs hover:bg-[#107569]"
        >
          <a href="#">{isSub ? "Continue" : "Review partnership"}</a>
        </Button>
      </div>
    </PartnerEmailShell>
  );
}
