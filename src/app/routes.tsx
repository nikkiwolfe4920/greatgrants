import { createBrowserRouter, Navigate } from "react-router";
import { AppLayout } from "./components/AppLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { DashboardPartnerRequestsDesignPage } from "./pages/DashboardPartnerRequestsDesignPage";
import { ApplicationsPage } from "./pages/ApplicationsPage";
import { ApplicationsPartnershipPage } from "./pages/ApplicationsPartnershipPage";
import { PartnershipApplicationsPage } from "./pages/PartnershipApplicationsPage";
import { PartnershipMouAcceptedPage } from "./pages/PartnershipMouAcceptedPage";
import { PartnershipMouAcceptedWithChangesPage } from "./pages/PartnershipMouAcceptedWithChangesPage";
import { PartnershipMouNotAcceptedPage } from "./pages/PartnershipMouNotAcceptedPage";
import { PartnershipFinalPage } from "./pages/PartnershipFinalPage";
import { ApplicationPartnerPlanningPage } from "./pages/ApplicationPartnerPlanningPage";
import { ApplicationsDemoPage } from "./pages/ApplicationsDemoPage";
import { GrantWritingDemoPage } from "./pages/GrantWritingDemoPage";
import { ApplicationSectionPage } from "./pages/ApplicationSectionPage";
import { PartnerSearchOrganizationsPage } from "./pages/PartnerSearchOrganizationsPage";
import { GrantSearchPage } from "./pages/GrantSearchPage";
import { SearchDemoPage } from "./pages/SearchDemoPage";
import { SearchPrivatePage } from "./pages/SearchPrivatePage";
import { GrantDetailPage } from "./pages/GrantDetailPage";
import { WatchListPage } from "./pages/WatchListPage";
import { OrganizationPage } from "./pages/OrganizationPage";
import { OrganizationDemoPage } from "./pages/OrganizationDemoPage";
import { OrganizationsPage } from "./pages/OrganizationsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { SignInPage } from "./pages/SignInPage";
import { MarketingPage } from "./pages/MarketingPage";
import { PublicPartnerOpenPage, PublicPartnerClosedPage } from "./pages/PublicPartnerCallPage";
import { PublicPartnerGuestInterestPage } from "./pages/PublicPartnerGuestInterestPage";
import { PublicPartnerMemberInterestPage } from "./pages/PublicPartnerMemberInterestPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { OnboardingPage1 } from "./pages/OnboardingPage1";
import { OnboardingPage2 } from "./pages/OnboardingPage2";
import { OnboardingPage3 } from "./pages/OnboardingPage3";
import { OnboardingFlowPage } from "./pages/OnboardingFlowPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectDetailsPage } from "./pages/ProjectDetailsPage";
import { MyGrantReadiness } from "./pages/MyGrantReadiness.tsx";
import { EligibilityAssessmentPage } from "./pages/EligibilityAssessmentPage";
import { EligibilityAssessmentSubPage } from "./pages/EligibilityAssessmentSubPage";
import { OrgDetailDemoPage } from "./pages/OrgDetailDemoPage";
import { EligibilityDemoPage } from "./pages/EligibilityDemoPage";
import { FboBlockStatesPage } from "./pages/FboBlockStatesPage";
import { DesignSystemPage } from "./pages/DesignSystemPage";
import { FeatureFactoryPage } from "./pages/FeatureFactoryPage";
import { CopyPage } from "./pages/CopyPage";
import { EmailsPage } from "./pages/EmailsPage";
import { SuperAdminIAPage } from "./pages/SuperAdminIAPage";
import { SuperAdminSearchPage } from "./pages/SuperAdminSearchPage";
import { SuperAdminPrivateOpportunitiesPage } from "./pages/SuperAdminPrivateOpportunitiesPage";
import { SuperAdminSopPage } from "./pages/SuperAdminSopPage";
import { SuperAdminOpportunityPage } from "./pages/SuperAdminOpportunityPage";
import { SubscribeEntryPage } from "./pages/SubscribeEntryPage";
import { SubscribeCreateAccountPage } from "./pages/SubscribeCreateAccountPage";
import { SubscribeOrgPage } from "./pages/SubscribeOrgPage";
import { SubscribeSearchPage } from "./pages/SubscribeSearchPage";
import { SubscribeUpgradeModalPage } from "./pages/SubscribeUpgradeModalPage";
import { SubscribeStripePage } from "./pages/SubscribeStripePage";
import { SubscribeAccountPage } from "./pages/SubscribeAccountPage";
import { ReadinessScoreProvider } from "./contexts/ReadinessScoreContext";
import { TooltipProvider } from "./components/ui/tooltip";

// Wrapper component to ensure all routes have access to the ReadinessScoreProvider
function LayoutWithProvider() {
  return (
    <TooltipProvider>
      <ReadinessScoreProvider>
        <AppLayout />
      </ReadinessScoreProvider>
    </TooltipProvider>
  );
}

const routes = [
  {
    // Public, shareable demo walkthrough — deliberately outside AppLayout so
    // it renders its own marketing shell rather than the app sidebar.
    path: "/marketing",
    element: <MarketingPage />,
  },
  {
    // Public, shareable partner call pages (logged out) — no account needed
    // to read the call or express interest. Deliberately outside
    // LayoutWithProvider, same reasoning as /marketing.
    path: "/publicpartner-open",
    element: <PublicPartnerOpenPage />,
  },
  {
    path: "/publicpartner-closed",
    element: <PublicPartnerClosedPage />,
  },
  {
    // The logged-out "Express interest" flow reached from the Express
    // interest card on /publicpartner-open — same reasoning as that route
    // for living outside LayoutWithProvider.
    path: "/publicpartner-open-guest",
    element: <PublicPartnerGuestInterestPage />,
  },
  {
    // The signed-in sub-recipient's "Express interest" flow — same shell as
    // the guest flow, but org/UEI/contact are already on file and the form
    // can pre-fill from one of the member's existing programs.
    path: "/publicpartner-open-member",
    element: <PublicPartnerMemberInterestPage />,
  },
  {
    path: "/signin",
    element: <SignInPage />,
  },
  {
    path: "/subscribe-entry",
    element: <SubscribeEntryPage />,
  },
  {
    path: "/subscribe/create-account",
    element: <SubscribeCreateAccountPage />,
  },
  {
    path: "/subscribe/org",
    element: <SubscribeOrgPage />,
  },
  {
    path: "/subscribe/search",
    element: <SubscribeSearchPage />,
  },
  {
    path: "/subscribe/upgrade-modal",
    element: <SubscribeUpgradeModalPage />,
  },
  {
    path: "/subscribe/stripe",
    element: <SubscribeStripePage />,
  },
  {
    path: "/subscribe/account",
    element: <SubscribeAccountPage />,
  },
  {
    path: "/design-system",
    element: <DesignSystemPage />,
  },
  {
    // Design review: every state of the Opportunity Details FBO block.
    path: "/design/fbo-block",
    element: <FboBlockStatesPage />,
  },
  {
    // Public, standalone release timeline (two-week cadence). The optional
    // slug serves other projects' timelines — see src/data/featureFactory.
    path: "/feature-factory/:projectSlug?",
    element: <FeatureFactoryPage />,
  },
  {
    path: "/copy",
    element: <CopyPage />,
  },
  {
    path: "/emails",
    element: <EmailsPage />,
  },
  {
    path: "/super-admin",
    element: <SuperAdminIAPage />,
  },
  {
    path: "/super-admin/search",
    element: <SuperAdminSearchPage />,
  },
  {
    path: "/super-admin-p",
    element: <SuperAdminPrivateOpportunitiesPage />,
  },
  {
    path: "/super-admin-sop",
    element: <SuperAdminSopPage />,
  },
  {
    // Private opportunity editor — no id serves the Figma design's record.
    path: "/super-admin-op/:id?",
    element: <SuperAdminOpportunityPage />,
  },
  {
    path: "/onboarding",
    element: <OnboardingPage />,
  },
  {
    path: "/onboarding-1",
    element: <OnboardingPage1 />,
  },
  {
    // Earlier mockup, kept for reference. /onboarding-2 is now the account + setup flow.
    path: "/onboarding-2-legacy",
    element: <OnboardingPage2 />,
  },
  {
    path: "/onboarding-2",
    element: <OnboardingFlowPage />,
  },
  {
    path: "/onboarding-3",
    element: <OnboardingPage3 />,
  },
  {
    path: "/",
    element: <LayoutWithProvider />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        // Design review: partner requests in Recommended for you (TP-2019).
        path: "dashboard-partner-requests",
        element: <DashboardPartnerRequestsDesignPage />,
      },
      {
        path: "applications",
        element: <ApplicationsPage />,
      },
      {
        // "Grant Applications" — active grants only; see
        // ApplicationsPartnershipPage.
        path: "applications-partnership",
        element: <ApplicationsPartnershipPage />,
      },
      {
        path: "partnership-applications",
        element: <PartnershipApplicationsPage />,
      },
      {
        // Same page, after the lead applicant accepted the information: Sign MOU step.
        path: "partnership-applications-mou-accepted",
        element: <PartnershipMouAcceptedPage />,
      },
      {
        // Same page, after the lead applicant approved the information with changes: edit and resubmit.
        path: "partnership-applications-mou-accepted-withchanges",
        element: <PartnershipMouAcceptedWithChangesPage />,
      },
      {
        // Same page, after the lead applicant did not accept the information: read-only record.
        path: "partnership-applications-mou-notaccepted",
        element: <PartnershipMouNotAcceptedPage />,
      },
      {
        // Same page, after the lead applicant gave final approval: every step complete.
        path: "partnership-applications-final",
        element: <PartnershipFinalPage />,
      },
      {
        // Prime applicant's "Partners" step for one application in Planning —
        // see ApplicationPartnerPlanningPage.
        path: "application-partner-planning",
        element: <ApplicationPartnerPlanningPage />,
      },
      {
        // Step 5 of the locked demo tour, reached from eligibility-demo's
        // forward stepper arrow — see ApplicationsDemoPage for what's
        // different from /applications.
        path: "applications-demo",
        element: <ApplicationsDemoPage />,
      },
      {
        // Step 6 (final step) of the locked demo tour, reached from
        // applications-demo's forward stepper arrow — see
        // GrantWritingDemoPage for what this single-page layout is doing
        // differently from /application/:id/s/:id.
        path: "grant-writing-demo",
        element: <GrantWritingDemoPage />,
      },
      {
        path: "application/:applicationId/s/:sectionId",
        element: <ApplicationSectionPage />,
      },
      {
        // "Add a partner" modal laid over /application/1/s/s1 — see
        // PartnerSearchOrganizationsPage.
        path: "partner-search-organizations",
        element: <PartnerSearchOrganizationsPage />,
      },
      {
        path: "search",
        element: <GrantSearchPage />,
      },
      {
        // Duplicate of /search with a permanently pinned private opportunity
        // above the results — see SearchPrivatePage.
        path: "search-private",
        element: <SearchPrivatePage />,
      },
      {
        // Locked walkthrough duplicate of /search — see SearchDemoPage for
        // what's different.
        path: "search-demo",
        element: <SearchDemoPage />,
      },
      {
        // Saved Grants has been merged into the Watch List — redirect any
        // old bookmarks/links rather than 404ing.
        path: "saved-grants",
        element: <Navigate to="/watch-list" replace />,
      },
      {
        path: "watch-list",
        element: <WatchListPage />,
      },
      {
        path: "grant/:id",
        element: <GrantDetailPage />,
      },
      {
        path: "eligibility-assessment",
        element: <EligibilityAssessmentPage />,
      },
      {
        // Below-70%-fit variant of /eligibility-assessment — see
        // EligibilityAssessmentSubPage.
        path: "eligibility-assessment-sub",
        element: <EligibilityAssessmentSubPage />,
      },
      {
        // Locked walkthrough duplicate of /eligibility-assessment — see
        // OrgDetailDemoPage for what's different.
        path: "org-detail-demo",
        element: <OrgDetailDemoPage />,
      },
      {
        // Step 4 of the locked demo tour, reached from org-detail-demo's
        // forward stepper arrow — see EligibilityDemoPage for what's
        // different from /eligibility-assessment.
        path: "eligibility-demo",
        element: <EligibilityDemoPage />,
      },
      {
        path: "organization",
        element: <OrganizationPage />,
      },
      {
        // Locked walkthrough duplicate of /organization — see
        // OrganizationDemoPage for what's different.
        path: "organization-demo",
        element: <OrganizationDemoPage />,
      },
      {
        path: "organizations",
        element: <OrganizationsPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
      {
        path: "project-details",
        element: <ProjectDetailsPage />,
      },
      {
        path: "my-grant-readiness",
        element: <MyGrantReadiness />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);