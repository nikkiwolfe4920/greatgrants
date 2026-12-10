/**
 * Mock content for the partner-invitation email family on /emails:
 *
 *  1. Partner invitation (to sub-recipient) — a prime applicant invites an
 *     org directly to join their application as a sub-recipient for a named
 *     role (Figma node 15494:25670).
 *  2. You were selected — sent when the prime applicant chooses this org for
 *     the role after the invitation (Figma node 15494:25731).
 *  3. Not selected — sent to the other orgs that responded to the prime's
 *     open Partner Call (see PublicPartnerCallPage / data/publicPartnerCall)
 *     once the role has been filled by someone else (Figma node 15494:25766).
 *
 * Shares its scenario (UptownArts Coalition, Nutrition education partner,
 * ACL Assistive Technology Alternative Financing Program) with
 * data/publicPartnerCall.ts so the two flows read as one continuous story.
 *
 * Not wired to real data yet — preview content for the /emails page.
 */

export interface PartnerInvitationEmailData {
  recipientFirstName: string;
  inviterName: string;
  inviterOrgName: string;
  subRecipientOrgName: string;
  programName: string;
  roleName: string;
  whatYoudDo: string;
  estimatedSubaward: string;
  periodOfPerformance: string;
  applicationDeadline: string;
  respondBy: string;
}

export const partnerInvitationEmailMock: PartnerInvitationEmailData = {
  recipientFirstName: "Maya",
  inviterName: "Olivia Rhye",
  inviterOrgName: "UptownArts Coalition",
  subRecipientOrgName: "Eastside Literacy Project",
  programName: "ACL Assistive Technology Alternative Financing Program",
  roleName: "Nutrition education partner",
  whatYoudDo: "Cooking and nutrition classes at weekly distribution sites",
  estimatedSubaward: "$20,000 – $30,000",
  periodOfPerformance: "12 months",
  applicationDeadline: "Nov 20, 2026",
  respondBy: "Oct 23, 2026",
};

export interface PartnerSelectedEmailData {
  recipientFirstName: string;
  inviterName: string;
  inviterOrgName: string;
  subRecipientOrgName: string;
  roleName: string;
  programName: string;
  mouAmount: string;
  applicationDeadline: string;
}

export const partnerSelectedEmailMock: PartnerSelectedEmailData = {
  recipientFirstName: "Maya",
  inviterName: "Olivia Rhye",
  inviterOrgName: "UptownArts Coalition",
  subRecipientOrgName: "Eastside Literacy Project",
  roleName: "Nutrition education partner",
  programName: "ACL Assistive Technology Alternative Financing Program",
  mouAmount: "$26,000",
  applicationDeadline: "Nov 20, 2026",
};

export interface PartnerNotSelectedEmailData {
  recipientFirstName: string;
  inviterOrgName: string;
  subRecipientOrgName: string;
  roleName: string;
  openPartnerCallCount: number;
  openGrantCount: number;
}

export const partnerNotSelectedEmailMock: PartnerNotSelectedEmailData = {
  recipientFirstName: "Dana",
  inviterOrgName: "UptownArts Coalition",
  subRecipientOrgName: "Green Line Community Trust",
  roleName: "Nutrition education partner",
  openPartnerCallCount: 4,
  openGrantCount: 12,
};

/**
 * Deadline notices X1 / X2 (TP-2458 state #11): sent once per partnership,
 * 3 days before the NOFO deadline, for any partnership not yet Final
 * Approved. Skipped if Declined, Final Approved or Deadline Passed. No email
 * is sent when the deadline is reached or passed. Sender: Great Grants
 * (system). Recipients: every member of the receiving organization.
 *
 * `currentStep` is the #current_step token. It has two copy variants: the
 * recipient owns the step ("Sign and return the MOU"), or the other
 * organization does ("waiting on <org> to send the MOU").
 */
export interface PartnerDeadlineEmailData {
  recipientFirstName: string;
  supportOrganizationName: string;
  subRecipientName: string;
  /** Sub-recipient copy says the opportunity name, never "your application". */
  opportunityName: string;
  /** Support-organization copy refers to its own application. */
  applicationName: string;
  nofoDeadline: string;
  currentStep: string;
}

const deadlineBase = {
  supportOrganizationName: "UptownArts Coalition",
  subRecipientName: "Eastside Literacy Project",
  opportunityName: "ACL Assistive Technology Alternative Financing Program",
  applicationName: "ACL Assistive Technology Alternative Financing Program",
  nofoDeadline: "Dec 4, 2026",
};

export const partnerDeadlineSubRecipientMine: PartnerDeadlineEmailData = {
  ...deadlineBase,
  recipientFirstName: "Maya",
  currentStep: "Sign and return the MOU",
};

export const partnerDeadlineSubRecipientTheirs: PartnerDeadlineEmailData = {
  ...deadlineBase,
  recipientFirstName: "Maya",
  currentStep: `Waiting on ${deadlineBase.supportOrganizationName} to send the MOU`,
};

export const partnerDeadlineSupportMine: PartnerDeadlineEmailData = {
  ...deadlineBase,
  recipientFirstName: "Olivia",
  currentStep: "Send the MOU",
};

export const partnerDeadlineSupportTheirs: PartnerDeadlineEmailData = {
  ...deadlineBase,
  recipientFirstName: "Olivia",
  currentStep: `Waiting on ${deadlineBase.subRecipientName} to sign the MOU`,
};

/**
 * Partnership progress emails E6 / E7 / E8 (Support Organization &
 * Sub-recipient Experience v1.4, Feature M): they carry the partnership from
 * information request up through MOU acceptance.
 *
 *  E6 — Information submitted     → support organization (Info requested → Info submitted, first time only)
 *  E7 — Changes requested         → sub-recipient (Info submitted/Resubmitted → Changes requested)
 *  E8 — Signed MOU sent (confirm) → sub-recipient (MOU sent → Signed MOU submitted)
 *
 * Recipients: every member of the receiving organization. Each names the
 * support organization, the sub-recipient and the opportunity/application,
 * and gives the NOFO deadline as the date to act by. No documents are ever
 * attached; files (including the MOU) are reached only through a signed link
 * to the platform. E7 never quotes the support organization's notes.
 *
 * Placeholders follow TP-2348: #firstname, #sub_recipient_name,
 * #support_organization_name, #application_name (sub-recipient copy uses
 * #opportunity_name, not "your application").
 */
export type PartnerProgressEmailId = "E6" | "E7" | "E8";

export interface PartnerProgressEmailData {
  recipientFirstName: string;
  supportOrganizationName: string;
  subRecipientName: string;
  /** #application_name — used in support-organization copy (E6). */
  applicationName: string;
  /** #opportunity_name — used in sub-recipient copy (E7, E8). */
  opportunityName: string;
  nofoDeadline: string;
}

export const PARTNER_PROGRESS_PLACEHOLDERS = {
  firstname: "#firstname",
  subRecipientName: "#sub_recipient_name",
  supportOrganizationName: "#support_organization_name",
  applicationName: "#application_name",
  opportunityName: "#opportunity_name",
  nofoDeadline: "#nofo_deadline",
} as const;

const progressBase = {
  supportOrganizationName: "UptownArts Coalition",
  subRecipientName: "Eastside Literacy Project",
  applicationName: "ACL Assistive Technology Alternative Financing Program",
  opportunityName: "ACL Assistive Technology Alternative Financing Program",
  nofoDeadline: "Dec 4, 2026",
};

export const partnerInfoSubmittedMock: PartnerProgressEmailData = {
  ...progressBase,
  recipientFirstName: "Olivia",
};

export const partnerChangesRequestedMock: PartnerProgressEmailData = {
  ...progressBase,
  recipientFirstName: "Maya",
};

export const partnerSignedMouSentMock: PartnerProgressEmailData = {
  ...progressBase,
  recipientFirstName: "Maya",
};
