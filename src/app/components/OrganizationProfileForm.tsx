import { useState, useEffect, useRef } from "react";
import logoImg from "figma:asset/80f16235e4f02631f57c6cf6e509cba581c33eb4.png";
import {
  Building2,
  ArrowLeft,
  Clock,
  Save,
  Plus,
  Trash2,
  User,
  Users,
  X,
  HardDrive,
  Flame,
  Loader2,
  CheckCircle2,
  Circle,
  ExternalLink,
  FileText,
  AlertTriangle,
  Info
} from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Badge } from "@/app/components/ui/badge";
import { Checkbox } from "@/app/components/ui/checkbox";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/app/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/app/components/ui/tooltip";
import { FocusAreasField } from "@/app/components/focus-areas/FocusAreasField";
import { FocusAreaRequiredBanner } from "@/app/components/focus-areas/FocusAreaRequiredBanner";
import { FOCUS_AREA_MIN_SELECTIONS } from "@/lib/constants/focus-areas";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbHome,
} from "@/app/components/ui/breadcrumb";
import { ReadinessQuestionnaire, type ReadinessCategory } from "@/app/components/ReadinessQuestionnaire";
import { useReadinessScore } from "@/app/contexts/ReadinessScoreContext";

interface Leader {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  bio: string;
  isPrimaryContact: boolean;
}

interface BoardMember {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  bio: string;
  isPrimaryContact: boolean;
}

interface OrganizationProfileFormProps {
  onBack: () => void;
  onNavigate?: (view: "home" | "grants" | "organizations") => void;
  /**
   * Renders the breadcrumb's Home and Settings crumbs as inert text instead
   * of links. Used by the locked /organization-demo walkthrough
   * (see OrganizationDemoPage) so a viewer can't use the breadcrumb to leave
   * the page — only the current "Organization" crumb stays, and it was
   * already non-interactive.
   */
  demoLocked?: boolean;
}

function ConfirmedBadge() {
  return (
    <span className="inline-flex items-center gap-1 flex-shrink-0 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700 whitespace-nowrap">
      <CheckCircle2 className="w-3.5 h-3.5" />
      Confirmed
    </span>
  );
}

/**
 * Mock content for the "Helpful Tips" disclosure on each Financial Info and
 * Policies & Compliance question — ported from the Figma readiness-tab
 * designs (nodes 11898:29911 and 11898:30486), which show the tip collapsed
 * directly under the question label and above its answer options. Keyed by
 * the same field name each question already uses for data-field/highlight
 * tracking, so a tip can't drift out of sync with its question.
 */
const HELPFUL_TIPS: Record<string, string> = {
  orgRegistrationType:
    "Your registration type determines which grants you're eligible for and what tax documentation funders will request. Most federal and foundation grants require 501(c)(3) status; churches often qualify automatically without filing for exemption, but many funders still ask for a group ruling letter or IRS determination letter either way.",
  cfr200Compliant:
    "2 CFR 200 (the Uniform Guidance) applies once your organization spends $750,000 or more in federal funds in a single fiscal year, triggering a Single Audit. Below that threshold you still need sound financial practices and documentation of how funds were used — \"Unsure\" is a normal answer if you haven't checked your total federal spending recently.",
  financialSystemTracking:
    "Funders want to see that you can isolate a grant's expenses from your general ledger and draw down federal funds without commingling them with other revenue. QuickBooks, Sage Intacct, and other fund-accounting systems can usually do this once class or grant tracking is turned on.",
  timeEffortReporting:
    "If any staff salaries will be charged to a federal award, you need a system for employees to certify how their time was actually split across funding sources — a simple monthly timesheet by grant or program is often enough to satisfy this requirement.",
  indirectCostAgreement:
    "A Negotiated Indirect Cost Rate Agreement (NICRA) lets you recover overhead costs like rent and administrative salaries. If you don't have one, nonprofits can elect the 10% de minimis rate on federal awards without further negotiation — most first-time applicants start there.",
  costShareLiquidity:
    "Some grants require you to contribute cash or in-kind resources (cost-share or match) toward the project. Reviewers look for evidence — a board-approved budget, a letter of commitment, or reserve funds — that you can actually cover your share, not just a promise to find it later.",
  complianceTrackingSoftware:
    "A shared calendar or spreadsheet tracking every grant's reporting deadlines counts here — you don't need dedicated compliance software. What matters to reviewers is that deadlines and requirements are tracked somewhere reliable, not left to memory.",
  federalDataTracking:
    "GPRA (Government Performance and Results Act) measures are the standardized outcome metrics many federal agencies require in performance reports. If your program already collects basic output data — people served, sessions delivered — you're most of the way there; it's usually the alignment to the funder's specific measures that needs attention.",
  demographicDataCollection:
    "Disaggregated data means breaking participant counts down by category — race, ethnicity, gender, age, disability status — rather than reporting one combined total. Many federal funders require this for equity reporting, so it's worth building into your intake form now rather than reconstructing it later.",
  internalControlsDocs:
    "Internal controls are the checks that prevent any one person from having unchecked control over money — dual signatures on checks, a second approver on expenses over a set threshold, regular bank reconciliations. A one-page written policy describing these is usually sufficient for a funder's review.",
  procurementPolicies:
    "Federal rules (2 CFR 200.318–200.327) require competitive bidding above certain dollar thresholds and a documented conflict-of-interest standard for anyone involved in purchasing decisions. A short written procurement policy covering both of these satisfies most funder requests.",
  timeEffortPolicies:
    "This is the written-policy counterpart to the time-and-effort question in Financial Info — it should describe how and how often staff certify time charged to grants, who reviews it, and how long records are retained.",
  conflictOfInterestPolicies:
    "A conflict-of-interest policy should require board members, staff, and consultants to disclose any financial or personal interest in organizational decisions, and describe what happens once one is disclosed. Most funders also expect a document retention schedule alongside it.",
};

/**
 * HelpfulTip — the collapsed "Helpful Tips" disclosure that sits between a
 * question's label and its answer options on the Financial Info and
 * Policies & Compliance tabs (Figma nodes 11898:29911 / 11898:30486).
 * Independent per question — expanding one has no effect on the others.
 */
function HelpfulTip({ tip }: { tip: string }) {
  return (
    <Accordion type="single" collapsible className="mb-3">
      <AccordionItem value="tip" className="!border !border-gray-200 rounded-lg overflow-hidden">
        <AccordionTrigger className="!rounded-none !gap-2 !px-4 !py-2.5 !bg-gray-100 hover:!bg-gray-200 hover:!no-underline !text-sm !font-medium !text-gray-700">
          <span className="flex items-center gap-2">
            <Info className="w-4 h-4 text-gray-500 shrink-0" />
            Helpful Tips
          </span>
        </AccordionTrigger>
        <AccordionContent className="!px-4 !pb-3 !pt-3 !text-sm !text-gray-600 !leading-relaxed bg-white border-t border-gray-200">
          {tip}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function ReadinessScoringBanner({ requiresInputs = false }: { requiresInputs?: boolean }) {
  return (
    <div className="mb-6 rounded-lg border border-teal-200 bg-teal-50 p-4">
      <div className="flex items-start gap-3">
        <Info className="w-5 h-5 text-teal-700 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-teal-900 mb-1">How completion is measured</p>
          <p className="text-sm text-teal-800 leading-relaxed">
            This section is marked complete once every required question below is answered <strong>Yes</strong>
            {requiresInputs ? <> and every required field has a valid entry</> : null}. As soon as you confirm an
            answer, you'll see a{' '}
            <span className="inline-flex items-center gap-1 align-middle font-semibold text-teal-700">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Confirmed
            </span>{' '}
            badge appear next to that question, so you always know exactly what's done and what's left.
          </p>
        </div>
      </div>
    </div>
  );
}

export function OrganizationProfileForm({ onBack, onNavigate, demoLocked = false }: OrganizationProfileFormProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { setScore, setOrgProfileItemsRemaining } = useReadinessScore();
  
  const [activeTab, setActiveTab] = useState('legal-info');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  // Transient "Saved" + green check confirmation shown right after an
  // autosave completes (see the tab-row indicator below); it clears itself
  // after a few seconds so the "Last saved {time}" timestamp can take over
  // in the same spot — see handleAutoSave and savedConfirmationTimeoutRef.
  const [showSavedConfirmation, setShowSavedConfirmation] = useState(false);
  const savedConfirmationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const hasUnsavedChangesRef = useRef(false);
  // Right rail (profile-completion checklist) is always on — there is no
  // longer a user-facing toggle to hide it (see the removed "Rail Rail"
  // switch this used to drive).
  const [samGovComplete, setSamGovComplete] = useState(false);
  
  // Readiness questionnaire state
  const [readinessAnswers, setReadinessAnswers] = useState<Record<string, 'yes' | 'no' | 'unsure' | null>>({});
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [hoveredRequiredItem, setHoveredRequiredItem] = useState<'ein' | 'uei' | 'legalInfo' | null>(null);
  
  // UEI Verification state
  const [ueiVerificationStatus, setUeiVerificationStatus] = useState<'idle' | 'verifying' | 'verified' | 'failed'>('idle');
  const [verifiedUEI, setVerifiedUEI] = useState<string>('');
  const verificationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Keep ref in sync with state
  useEffect(() => {
    hasUnsavedChangesRef.current = hasUnsavedChanges;
  }, [hasUnsavedChanges]);

  // Cleanup verification timeout on unmount
  useEffect(() => {
    return () => {
      if (verificationTimeoutRef.current) {
        clearTimeout(verificationTimeoutRef.current);
      }
      if (savedConfirmationTimeoutRef.current) {
        clearTimeout(savedConfirmationTimeoutRef.current);
      }
    };
  }, []);

  // Readiness Categories Data
  const readinessCategories: ReadinessCategory[] = [
    {
      id: 'financial',
      title: 'Financial Readiness',
      questions: [
        {
          id: 'fin-1',
          question: 'Is the Organization compliant with 2 CFR 200 audit requirements (including a Single Audit)?',
          tooltip: 'Organizations spending $750,000+ in federal funds per fiscal year must complete a Single Audit reviewing financial statements and program compliance. Below that threshold, you still need sound financial practices and documentation of fund usage. Compliant means you understand these thresholds, have completed any required audits, and have addressed (or are addressing) any findings.'
        },
        {
          id: 'fin-2',
          question: 'Does your organization maintain separate accounting records for each federal grant?',
          tooltip: 'Federal regulations require organizations to track expenses for each grant separately to ensure funds are used appropriately and to facilitate audits. This includes maintaining detailed documentation of how grant funds are allocated and spent.'
        },
        {
          id: 'fin-3',
          question: 'Does your organization have a documented indirect cost rate or use the de minimis rate?',
          tooltip: 'An indirect cost rate allows you to charge overhead expenses (like utilities, rent, administrative salaries) to federal grants. Organizations can negotiate a rate with a federal agency or use the de minimis rate of 10% of modified total direct costs.'
        },
        {
          id: 'fin-4',
          question: 'Are your financial statements audited by an independent CPA annually?',
          tooltip: 'Annual independent audits provide assurance that your financial statements are accurate and that your organization follows proper accounting practices. Many federal grants require recent audited financial statements as part of the application.'
        },
        {
          id: 'fin-5',
          question: 'Does your organization have adequate internal controls to prevent fraud and misuse of funds?',
          tooltip: 'Internal controls include policies and procedures that safeguard assets, ensure accurate financial reporting, and promote compliance with laws and regulations. Examples include segregation of duties, approval processes, and regular account reconciliations.'
        },
        {
          id: 'fin-6',
          question: 'Can your organization provide the required cost-share or matching funds if needed?',
          tooltip: 'Many federal grants require recipients to contribute a portion of project costs through cash or in-kind contributions. Before applying, ensure your organization has the financial capacity to meet any matching requirements specified in the grant announcement.'
        }
      ]
    },
    {
      id: 'programmatic',
      title: 'Programmatic Readiness',
      questions: [
        {
          id: 'prog-1',
          question: 'Does your organization have experience managing programs similar to those funded by federal grants?',
          tooltip: 'Federal agencies prefer funding organizations with a proven track record of successfully implementing similar programs. Document your relevant experience, outcomes achieved, and lessons learned from past initiatives to demonstrate your capability.'
        },
        {
          id: 'prog-2',
          question: 'Can your organization collect, track, and report program performance data and outcomes?',
          tooltip: 'Federal grants require regular reporting on program activities, outputs, and outcomes. Your organization must have systems in place to collect accurate data, monitor progress toward goals, and prepare comprehensive performance reports for funders.'
        }
      ]
    },
    {
      id: 'policy',
      title: 'Policy Documentation & Compliance',
      questions: [
        {
          id: 'pol-1',
          question: 'Does your organization have written procurement policies that comply with federal standards?',
          tooltip: 'Federal regulations (2 CFR 200.318-200.327) require specific procurement procedures when using grant funds to purchase goods or services. Your policies should address competitive bidding, conflict of interest, and record-keeping requirements.'
        },
        {
          id: 'pol-2',
          question: 'Are personnel policies documented, including hiring, compensation, and time/effort reporting?',
          tooltip: 'When charging staff salaries to federal grants, you must document how time is allocated across different funding sources. Personnel policies should outline hiring practices, compensation structures, and methods for tracking and certifying employee time.'
        },
        {
          id: 'pol-3',
          question: 'Does your organization have a conflict of interest policy covering board, staff, and consultants?',
          tooltip: 'Federal grants prohibit conflicts of interest that could bias decision-making or create unfair advantages. Your policy should require disclosure of potential conflicts, establish procedures for handling them, and apply to all individuals involved in grant activities.'
        },
        {
          id: 'pol-4',
          question: 'Are travel, equipment, and property management policies aligned with federal regulations?',
          tooltip: 'Federal grants have specific rules governing allowable travel costs, equipment purchases, and property management. Your policies should address topics like travel reimbursement rates, equipment inventory and disposal, and property insurance requirements.'
        }
      ]
    }
  ];

  // Legal Info state
  const [legalInfo, setLegalInfo] = useState({
    legalOrgName: "",
    dbaName: "",
    ein: "",
    uei: "",
    website: localStorage.getItem("organizationWebsite") || "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    county: "",
    congressionalDistrict: "",
  });

  // Details state
  const [details, setDetails] = useState({
    yearFounded: "",
    annualBudget: "",
    numStaff: "",
    numVolunteers: "",
    annualVolunteerHours: "",
    lastAuditDate: "",
    fiscalYearEnd: "",
    indirectCostRate: "",
    religiousDenomination: "",
    missionStatement: "",
    visionStatement: "",
  });

  // Financial Info state
  const [financialInfo, setFinancialInfo] = useState({
    orgRegistrationType: "",
    cfr200Compliant: null as 'yes' | 'no' | 'unsure' | null,
    financialSystemTracking: null as 'yes' | 'no' | 'unsure' | null,
    timeEffortReporting: null as 'yes' | 'no' | 'unsure' | null,
    indirectCostAgreement: "",
    costShareLiquidity: null as 'yes' | 'no' | 'unsure' | null,
  });

  // Policies & Compliance state
  const [policiesCompliance, setPoliciesCompliance] = useState({
    complianceTrackingSoftware: null as 'yes' | 'no' | 'unsure' | null,
    federalDataTracking: null as 'yes' | 'no' | 'unsure' | null,
    demographicDataCollection: null as 'yes' | 'no' | 'unsure' | null,
    internalControlsDocs: null as 'yes' | 'no' | 'unsure' | null,
    procurementPolicies: null as 'yes' | 'no' | 'unsure' | null,
    timeEffortPolicies: null as 'yes' | 'no' | 'unsure' | null,
    conflictOfInterestPolicies: null as 'yes' | 'no' | 'unsure' | null,
  });

  // Field highlighting state for right rail navigation
  const [highlightedField, setHighlightedField] = useState<string | null>(null);
  const [highlightedFields, setHighlightedFields] = useState<string[]>([]);
  
  // State for tracking hovered/clicked requirement in right rail
  const [activeRequirement, setActiveRequirement] = useState<string | null>(null);

  // Focus Areas state
  //
  // Flat array of leaf/subcategory values only — this mirrors the
  // `Organization.focusAreas: string[]` shape in `src/data/types.ts`.
  // Parent categories are never stored here; they're derived on demand from
  // the taxonomy via getFocusAreaParent() for display/grouping purposes
  // (selected-count badges, grouped tag preview, etc.). The taxonomy itself
  // lives in src/lib/constants/focus-areas.ts (moved there unchanged from
  // the inline object this used to be) so it can be shared with the
  // FocusAreasField component tree.
  const [focusAreas, setFocusAreas] = useState<string[]>([]);

  // Focus Areas is a selection-type field: it must auto-save immediately on
  // every add/remove, with no debounce and no Save/Cancel — unlike the rest
  // of this form, which batches changes through the 2s hasUnsavedChanges
  // effect below. Reuses the same isAutoSaving/lastSaved indicators the page
  // already shows for consistency, just without waiting on that timer.
  const handleFocusAreasChange = (next: string[]) => {
    setFocusAreas(next);
    setIsAutoSaving(true);
    // Simulate the persistence call (existing saveFocusAreasActionDirect
    // equivalent, once this app has a backend to call).
    setTimeout(() => {
      setLastSaved(new Date());
      setIsAutoSaving(false);
    }, 400);
  };


  // Key Contacts state
  // The locked /organization-demo walkthrough starts Leader 1 blank.
  const [leaders, setLeaders] = useState<Leader[]>([
    demoLocked
      ? { id: "1", fullName: "", email: "", phone: "", bio: "", isPrimaryContact: true }
      : { id: "1", fullName: "Nikki Wolfe", email: "nikki@org.com", phone: "+1 (770) 314-2385", bio: "Nikki's bio...", isPrimaryContact: true }
  ]);

  const [boardMembers, setBoardMembers] = useState<BoardMember[]>([
    { id: "1", fullName: "", email: "", phone: "", bio: "", isPrimaryContact: false }
  ]);

  // Calculate completion percentage
  const calculateCompletion = () => {
    let completed = 0;
    let total = 0;

    // Legal Info (11 fields, 7 required)
    const legalFields = Object.entries(legalInfo);
    const requiredLegalFields = ['legalOrgName', 'ein', 'uei', 'streetAddress', 'city', 'state', 'zipCode'];
    legalFields.forEach(([key, value]) => {
      if (requiredLegalFields.includes(key)) {
        total++;
        if (value.trim()) completed++;
      }
    });

    // Details (11 fields, 1 required)
    if (details.annualBudget.trim()) completed++;
    total++;

    // Leaders (at least 1 complete)
    const completeLeader = leaders.some(l => l.fullName && l.email && l.phone && l.bio);
    if (completeLeader) completed++;
    total++;

    // Board Members (at least 1 complete)
    const completeBoardMember = boardMembers.some(b => b.fullName && b.email && b.phone && b.bio);
    if (completeBoardMember) completed++;
    total++;

    return Math.round((completed / total) * 100);
  };

  const completionPercentage = calculateCompletion();

  // Auto-save functionality
  useEffect(() => {
    if (hasUnsavedChanges) {
      const timer = setTimeout(() => {
        handleAutoSave();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [legalInfo, details, financialInfo, policiesCompliance, leaders, boardMembers, hasUnsavedChanges]);

  const handleAutoSave = () => {
    setIsAutoSaving(true);
    // Simulate API call
    setTimeout(() => {
      setLastSaved(new Date());
      setIsAutoSaving(false);
      setHasUnsavedChanges(false);

      // Show "Saved" + the green check for a few seconds, then let the
      // indicator fall back to "Last saved {time}" in the same spot.
      setShowSavedConfirmation(true);
      if (savedConfirmationTimeoutRef.current) {
        clearTimeout(savedConfirmationTimeoutRef.current);
      }
      savedConfirmationTimeoutRef.current = setTimeout(() => {
        setShowSavedConfirmation(false);
      }, 2500);
    }, 500);
  };

  const handleUndo = () => {
    // TODO: Implement undo functionality with history
    console.log("Undo last change");
  };

  const handleLegalInfoChange = (field: string, value: string) => {
    setLegalInfo(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);

    // Written immediately (not gated behind the ~2.5s autosave debounce) so
    // Grant Search's website-fallback check reflects the field as soon as the
    // user types it, rather than only after autosave completes uninterrupted.
    if (field === 'website') {
      localStorage.setItem('organizationWebsite', value);
      window.dispatchEvent(new Event('organizationProfileUpdated'));
    }

    // Handle UEI verification
    if (field === 'uei') {
      // Clear any existing verification timeout
      if (verificationTimeoutRef.current) {
        clearTimeout(verificationTimeoutRef.current);
      }
      
      // Reset verification status when user modifies the UEI
      if (value !== verifiedUEI) {
        setUeiVerificationStatus('idle');
      }
      
      // Only trigger verification if the value is exactly 12 digits
      if (value.length === 12 && /^\d{12}$/.test(value)) {
        setUeiVerificationStatus('verifying');
        
        // Simulate API call with delay
        verificationTimeoutRef.current = setTimeout(() => {
          if (value === '123456789012') {
            setUeiVerificationStatus('verified');
            setVerifiedUEI(value);
          } else {
            setUeiVerificationStatus('failed');
            setVerifiedUEI('');
          }
        }, 1500); // 1.5 second delay for realistic verification
      } else {
        // Reset if not 12 digits
        setUeiVerificationStatus('idle');
        setVerifiedUEI('');
      }
    }
  };

  const handleDetailsChange = (field: string, value: string) => {
    setDetails(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  const handleAddLeader = () => {
    const newId = (leaders.length + 1).toString();
    setLeaders([...leaders, { id: newId, fullName: "", email: "", phone: "", bio: "", isPrimaryContact: false }]);
    setHasUnsavedChanges(true);
  };

  const handleRemoveLeader = (id: string) => {
    if (leaders.length > 1) {
      setLeaders(leaders.filter(l => l.id !== id));
      setHasUnsavedChanges(true);
    }
  };

  const handleLeaderChange = (id: string, field: keyof Leader, value: string | boolean) => {
    setLeaders(leaders.map(l => l.id === id ? { ...l, [field]: value } : l));
    setHasUnsavedChanges(true);
  };
  
  const toggleLeaderPrimaryContact = (id: string) => {
    setLeaders(leaders.map(l => ({ 
      ...l, 
      isPrimaryContact: l.id === id ? !l.isPrimaryContact : false 
    })));
    // Also deselect any primary contact in board members
    setBoardMembers(boardMembers.map(b => ({ 
      ...b, 
      isPrimaryContact: false 
    })));
    setHasUnsavedChanges(true);
  };

  const handleAddBoardMember = () => {
    const newId = (boardMembers.length + 1).toString();
    setBoardMembers([...boardMembers, { id: newId, fullName: "", email: "", phone: "", bio: "", isPrimaryContact: false }]);
    setHasUnsavedChanges(true);
  };

  const handleRemoveBoardMember = (id: string) => {
    if (boardMembers.length > 1) {
      setBoardMembers(boardMembers.filter(b => b.id !== id));
      setHasUnsavedChanges(true);
    }
  };

  const handleBoardMemberChange = (id: string, field: keyof BoardMember, value: string | boolean) => {
    setBoardMembers(boardMembers.map(b => b.id === id ? { ...b, [field]: value } : b));
    setHasUnsavedChanges(true);
  };

  const toggleBoardMemberPrimaryContact = (id: string) => {
    setBoardMembers(boardMembers.map(b => ({ 
      ...b, 
      isPrimaryContact: b.id === id ? !b.isPrimaryContact : false 
    })));
    // Also deselect any primary contact in leaders
    setLeaders(leaders.map(l => ({ 
      ...l, 
      isPrimaryContact: false 
    })));
    setHasUnsavedChanges(true);
  };

  const formatTimeAgo = (date: Date | null) => {
    if (!date) return "";
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  const usStates = [
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", 
    "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
    "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
    "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
    "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
  ];

  // Block navigation when there are unsaved changes
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);

  // Warn before leaving the page with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChangesRef.current) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const handleNavigateAway = (path: string) => {
    if (hasUnsavedChanges) {
      setPendingNavigation(path);
      setShowUnsavedDialog(true);
    } else {
      if (path === 'home') navigate('/');
      else if (path === 'grants') navigate('/applications');
      else onNavigate?.(path as any);
    }
  };

  const handleDiscardChanges = () => {
    setShowUnsavedDialog(false);
    setHasUnsavedChanges(false);
    
    // Handle pending navigation
    if (pendingNavigation) {
      setTimeout(() => {
        if (pendingNavigation === 'home') navigate('/');
        else if (pendingNavigation === 'grants') navigate('/applications');
        else onNavigate?.(pendingNavigation as any);
        setPendingNavigation(null);
      }, 0);
    }
  };

  const handleKeepEditing = () => {
    setShowUnsavedDialog(false);
    setPendingNavigation(null);
  };

  // Validation functions for checklist
  const validateEIN = () => {
    // EIN is 9 digits (format: XX-XXXXXXX or XXXXXXXXX)
    const ein = legalInfo.ein.replace(/-/g, '').trim();
    return ein.length === 9 && /^\d{9}$/.test(ein);
  };

  const validateDUNS = () => {
    // UEI/DUNS - Must be verified
    return ueiVerificationStatus === 'verified' && verifiedUEI === legalInfo.uei;
  };

  const validateSAMGov = () => {
    // SAM.gov is manually marked complete by user
    return samGovComplete;
  };

  const validateLegalInfo = () => {
    // Check if required legal info fields are filled (excluding EIN and UEI as they have separate checks)
    return (
      legalInfo.legalOrgName.trim() !== '' &&
      legalInfo.streetAddress.trim() !== '' &&
      legalInfo.city.trim() !== '' &&
      legalInfo.state.trim() !== '' &&
      legalInfo.zipCode.trim() !== ''
    );
  };

  // Check completion status for each checklist item
  const isValidUrl = (url: string): boolean => {
    if (!url.trim()) return false;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const getFocusAreasCount = () => {
    // focusAreas is now a flat array of leaf values (see the Focus Areas
    // state above), so this is just the number of selections — matches the
    // "Add 2 or More Focus Areas" checklist label more literally than the
    // old per-category count did.
    return focusAreas.length;
  };

  const getChecklistItems = () => {
    const focusAreasCount = getFocusAreasCount();
    return [
      {
        id: 'org-name',
        label: 'Organization Name',
        completed: legalInfo.legalOrgName.trim() !== '',
      },
      {
        id: 'org-address',
        label: 'Organization Address',
        completed: legalInfo.streetAddress.trim() !== '' && legalInfo.city.trim() !== '' && legalInfo.state.trim() !== '' && legalInfo.zipCode.trim() !== '',
      },
      {
        id: 'ein',
        label: 'EIN Number',
        completed: validateEIN(),
      },
      {
        id: 'uei',
        label: 'UEI Number',
        completed: validateDUNS(),
      },
      {
        id: 'org-website',
        label: 'Organization Website',
        completed: isValidUrl(legalInfo.website),
      },
      {
        id: 'annual-budget',
        label: 'Annual Budget',
        completed: details.annualBudget.trim() !== '',
      },
      {
        id: 'mission-statement',
        label: 'Mission Statement',
        completed: details.missionStatement.trim() !== '',
      },
      {
        id: 'vision-statement',
        label: 'Vision Statement',
        completed: details.visionStatement.trim() !== '',
      },
      {
        id: 'focus-areas',
        label: `Add ${FOCUS_AREA_MIN_SELECTIONS} or More Focus Areas`,
        completed: focusAreasCount >= FOCUS_AREA_MIN_SELECTIONS,
        count: focusAreasCount,
      },
      {
        id: 'financial-readiness',
        label: 'Financial Readiness Questions',
        completed: financialInfo.orgRegistrationType !== '' &&
          financialInfo.cfr200Compliant === 'yes' &&
          financialInfo.financialSystemTracking === 'yes' &&
          financialInfo.timeEffortReporting === 'yes' &&
          financialInfo.indirectCostAgreement.trim() !== '' &&
          financialInfo.costShareLiquidity === 'yes',
      },
      {
        id: 'policies-compliance',
        label: 'Policies & Compliance Questions',
        completed: policiesCompliance.complianceTrackingSoftware === 'yes' &&
          policiesCompliance.federalDataTracking === 'yes' &&
          policiesCompliance.demographicDataCollection === 'yes' &&
          policiesCompliance.internalControlsDocs === 'yes' &&
          policiesCompliance.procurementPolicies === 'yes' &&
          policiesCompliance.timeEffortPolicies === 'yes' &&
          policiesCompliance.conflictOfInterestPolicies === 'yes',
      },
    ];
  };

  // Get checklist completion count
  const getChecklistCompletion = () => {
    const items = getChecklistItems();
    const completed = items.filter(item => item.completed).length;
    return { completed, total: items.length };
  };

  const checklistData = getChecklistCompletion();

  // Get missing required items for collapsed tab
  const getMissingRequiredItems = () => {
    const missing = [];
    if (!validateEIN()) missing.push('EIN');
    if (!validateSAMGov()) missing.push('SAM.gov');
    if (!validateDUNS()) missing.push('UEI');
    if (!validateLegalInfo()) missing.push('Legal Info');
    return missing;
  };

  const missingItems = getMissingRequiredItems();

  // Get category completion
  const getCategoryCompletion = (categoryId: string) => {
    const category = readinessCategories.find(c => c.id === categoryId);
    if (!category) return { answered: 0, total: 0, percentage: 0, yesCount: 0, noCount: 0, unsureCount: 0, hasIssues: false };
    
    const answered = category.questions.filter(q => readinessAnswers[q.id]).length;
    const yesCount = category.questions.filter(q => readinessAnswers[q.id] === 'yes').length;
    const noCount = category.questions.filter(q => readinessAnswers[q.id] === 'no').length;
    const unsureCount = category.questions.filter(q => readinessAnswers[q.id] === 'unsure').length;
    const total = category.questions.length;
    const percentage = total > 0 ? (yesCount / total) * 100 : 0; // Only "Yes" counts toward completion
    const hasIssues = noCount > 0 || unsureCount > 0;
    
    return { answered, total, percentage, yesCount, noCount, unsureCount, hasIssues };
  };

  // Readiness Scoring System (0-4 scale)
  const getAnswerScore = (answer: 'yes' | 'no' | 'unsure' | null): number => {
    if (answer === 'yes') return 4; // Fully Developed
    if (answer === 'unsure') return 2; // Emerging/Developing
    if (answer === 'no') return 0; // Not Present
    return 0; // No answer yet
  };

  // Section weights - total must equal 100%
  const sectionWeights: Record<string, number> = {
    financial: 35, // Financial Readiness - most critical
    programmatic: 35, // Programmatic Readiness - equally critical
    policy: 30, // Policy Documentation & Compliance
  };

  // Calculate category readiness score (0-100% for that category)
  const getCategoryReadinessScore = (categoryId: string) => {
    const category = readinessCategories.find(c => c.id === categoryId);
    if (!category) return 0;

    const totalQuestions = category.questions.length;
    if (totalQuestions === 0) return 0;

    // Calculate average score for this category (0-100%)
    let totalScore = 0;
    category.questions.forEach(q => {
      const answer = readinessAnswers[q.id];
      const score = getAnswerScore(answer); // 0, 2, or 4
      totalScore += (score / 4) * 100; // Convert to percentage
    });

    return totalScore / totalQuestions;
  };

  // Calculate overall readiness score (weighted across all categories)
  const getOverallReadinessScore = () => {
    let totalScore = 0;
    readinessCategories.forEach(category => {
      const categoryScore = getCategoryReadinessScore(category.id);
      const weight = sectionWeights[category.id] / 100;
      totalScore += categoryScore * weight;
    });
    return Math.round(totalScore);
  };

  // Get readiness level and color
  const getReadinessLevel = (score: number) => {
    if (score >= 90) return { level: 'Ready', color: 'teal', description: 'Fully compliant and strategically aligned with federal standards. Low-risk for funding.' };
    if (score >= 75) return { level: 'Conditionally Ready', color: 'blue', description: 'Capable with moderate oversight; some improvements needed.' };
    if (score >= 65) return { level: 'Developing', color: 'amber', description: 'Foundational systems exist but significant gaps remain. Recommendation for consulting.' };
    return { level: 'Not Ready', color: 'red', description: 'Insufficient readiness; requires foundational capacity building.' };
  };

  const overallReadinessScore = getOverallReadinessScore();
  const readinessLevel = getReadinessLevel(overallReadinessScore);

  // Update global readiness score context whenever it changes
  useEffect(() => {
    setScore(overallReadinessScore);
  }, [overallReadinessScore, setScore]);

  // Update required items remaining count
  useEffect(() => {
    const { completed, total } = getChecklistCompletion();
    const remaining = total - completed;
    setOrgProfileItemsRemaining(remaining);
  }, [legalInfo, details, financialInfo, policiesCompliance, samGovComplete, ueiVerificationStatus, verifiedUEI, setOrgProfileItemsRemaining]);

  // Handle readiness answer
  const handleReadinessAnswer = (questionId: string, answer: 'yes' | 'no' | 'unsure') => {
    setReadinessAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  // Handle right rail navigation
  const handleRailItemClick = (itemId: string) => {
    // Navigate to the tab first
    if (itemId === 'org-address') {
      setActiveTab('legal-info');
      
      // Highlight all address fields
      const fields = ['streetAddress', 'city', 'state', 'zipCode'];
      setHighlightedFields(fields);
      
      // Scroll to the first field
      setTimeout(() => {
        const element = document.querySelector(`[data-field="streetAddress"]`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      
      // Clear highlights after 3 seconds
      setTimeout(() => {
        setHighlightedFields([]);
      }, 3000);
    } else {
      // Map items to tabs and fields
      const navigationMap: Record<string, { tab: string; field: string }> = {
        'org-name': { tab: 'legal-info', field: 'legalOrgName' },
        'ein': { tab: 'legal-info', field: 'ein' },
        'uei': { tab: 'legal-info', field: 'uei' },
        'org-website': { tab: 'legal-info', field: 'website' },
        'annual-budget': { tab: 'details', field: 'annualBudget' },
        'mission-statement': { tab: 'details', field: 'missionStatement' },
        'vision-statement': { tab: 'details', field: 'visionStatement' },
        // Focus Areas now lives as a compact field on Legal Info (where
        // Congressional District used to be) rather than its own tab.
        'focus-areas': { tab: 'legal-info', field: 'focusAreas' },
        'financial-readiness': { tab: 'financial-info', field: 'orgRegistrationType' },
        'policies-compliance': { tab: 'policies-compliance', field: 'complianceTrackingSoftware' },
      };

      const navItem = navigationMap[itemId];
      if (navItem) {
        // Navigate to the tab
        setActiveTab(navItem.tab);

        if (navItem.field) {
          // Highlight the field
          setHighlightedField(navItem.field);

          // Scroll to the field after a brief delay
          setTimeout(() => {
            const element = document.querySelector(`[data-field="${navItem.field}"]`);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 100);
        }

        // Clear highlight after 3 seconds
        setTimeout(() => {
          setHighlightedField(null);
        }, 3000);
      }
    }
  };

  // Deep-link support: entry points outside this page (e.g. the Grant Search
  // missing-context state) can navigate here with state.highlightField to land
  // on the right tab with the field highlighted, reusing the rail-click path.
  useEffect(() => {
    const incoming = (location.state as { highlightField?: string } | null)?.highlightField;
    if (incoming) {
      handleRailItemClick(incoming);
    }
  }, []);

  const checklistItems = getChecklistItems();

  // Shared between the two TabsList layouts below (real page vs. locked
  // demo) so the five triggers stay defined in exactly one place.
  const tabTriggers = (
    <>
      <TabsTrigger
        value="legal-info"
        className="gap-2 !rounded-none !border-0 border-b-[3px] border-transparent data-[state=active]:!border-0 data-[state=active]:border-b-[3px] data-[state=active]:!border-b-teal-600 data-[state=active]:!text-teal-600 data-[state=active]:!bg-transparent data-[state=active]:!shadow-none !px-4 !pt-3 !pb-3 !bg-transparent !text-gray-600 hover:!text-gray-900 !shadow-none !flex-none"
      >
        Legal Info
      </TabsTrigger>
      <TabsTrigger
        value="details"
        className="gap-2 !rounded-none !border-0 border-b-[3px] border-transparent data-[state=active]:!border-0 data-[state=active]:border-b-[3px] data-[state=active]:!border-b-teal-600 data-[state=active]:!text-teal-600 data-[state=active]:!bg-transparent data-[state=active]:!shadow-none !px-4 !pt-3 !pb-3 !bg-transparent !text-gray-600 hover:!text-gray-900 !shadow-none !flex-none"
      >
        Details
      </TabsTrigger>
      <TabsTrigger
        value="key-contacts"
        className="gap-2 !rounded-none !border-0 border-b-[3px] border-transparent data-[state=active]:!border-0 data-[state=active]:border-b-[3px] data-[state=active]:!border-b-teal-600 data-[state=active]:!text-teal-600 data-[state=active]:!bg-transparent data-[state=active]:!shadow-none !px-4 !pt-3 !pb-3 !bg-transparent !text-gray-600 hover:!text-gray-900 !shadow-none !flex-none"
      >
        Key Contacts
      </TabsTrigger>
      <TabsTrigger
        value="financial-info"
        className="gap-2 !rounded-none !border-0 border-b-[3px] border-transparent data-[state=active]:!border-0 data-[state=active]:border-b-[3px] data-[state=active]:!border-b-teal-600 data-[state=active]:!text-teal-600 data-[state=active]:!bg-transparent data-[state=active]:!shadow-none !px-4 !pt-3 !pb-3 !bg-transparent !text-gray-600 hover:!text-gray-900 !shadow-none !flex-none"
      >
        Financial Info
      </TabsTrigger>
      <TabsTrigger
        value="policies-compliance"
        className="gap-2 !rounded-none !border-0 border-b-[3px] border-transparent data-[state=active]:!border-0 data-[state=active]:border-b-[3px] data-[state=active]:!border-b-teal-600 data-[state=active]:!text-teal-600 data-[state=active]:!bg-transparent data-[state=active]:!shadow-none !px-4 !pt-3 !pb-3 !bg-transparent !text-gray-600 hover:!text-gray-900 !shadow-none !flex-none"
      >
        Policies & Compliance
      </TabsTrigger>
    </>
  );

  // Autosave status, anchored to the tab row's right-hand corner on the
  // locked /organization-demo walkthrough — replaces the "Save Progress"
  // buttons there entirely (see demoLocked below): saves happen on their
  // own, and this is the only place that says so. "Saved" + the green
  // check is transient (see savedConfirmationTimeoutRef); once it clears,
  // "Last saved {time}" takes over in the same spot.
  const saveStatusIndicator = (
    <div className="flex items-center gap-1.5 text-sm" style={{ fontFamily: 'Cabin, sans-serif' }}>
      {isAutoSaving ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
          <span className="text-gray-500">Saving...</span>
        </>
      ) : showSavedConfirmation ? (
        <>
          <CheckCircle2 className="w-4 h-4 text-green-600" />
          <span className="font-medium text-green-600">Saved</span>
        </>
      ) : lastSaved ? (
        <span className="text-gray-500">Last saved {formatTimeAgo(lastSaved)}</span>
      ) : null}
    </div>
  );

  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-gray-200 flex flex-col bg-white">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <img src={logoImg} alt="Great Grants" className="h-6" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3">
          <ul className="space-y-1">
            <li>
              <button 
                onClick={() => handleNavigateAway('home')}
                className="flex items-center gap-2 px-3 py-2 w-full text-left text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M2 6L8 2L14 6V13C14 13.5304 13.7893 14.0391 13.4142 14.4142C13.0391 14.7893 12.5304 15 12 15H4C3.46957 15 2.96086 14.7893 2.58579 14.4142C2.21071 14.0391 2 13.5304 2 13V6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigateAway('grants')}
                className="flex items-center gap-2 px-3 py-2 w-full text-left text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M13.3333 2H2.66667C1.93029 2 1.33333 2.59695 1.33333 3.33333V12.6667C1.33333 13.403 1.93029 14 2.66667 14H13.3333C14.0697 14 14.6667 13.403 14.6667 12.6667V3.33333C14.6667 2.59695 14.0697 2 13.3333 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                All Applications (2)
              </button>
            </li>
            <li>
              <button className="flex items-center gap-2 px-3 py-2 w-full text-left text-sm text-gray-700 bg-gray-100 rounded-md font-medium">
                <Building2 className="w-4 h-4" />
                Organization Profile
              </button>
            </li>
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-orange-300 flex items-center justify-center relative">
              <span className="text-white text-xs font-semibold">OR</span>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900">Olivia Rhye</div>
              <div className="text-xs text-gray-500 truncate">olivia@untitledui.com</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area (including right rail) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="w-full p-8">
          {/* Breadcrumb */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                {demoLocked ? (
                  <span
                    aria-disabled="true"
                    title="This is a locked demo — the breadcrumb can't navigate away"
                    className="cursor-not-allowed"
                  >
                    <BreadcrumbHome />
                  </span>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to="/">
                      <BreadcrumbHome />
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {demoLocked ? (
                  <span
                    aria-disabled="true"
                    title="This is a locked demo — the breadcrumb can't navigate away"
                    className="text-sm font-semibold leading-5 text-[color:var(--gray-500)] whitespace-nowrap cursor-not-allowed"
                    style={{ fontFamily: 'Cabin, sans-serif' }}
                  >
                    Settings
                  </span>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to="/settings">Settings</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Organization</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="mb-3">
                <Building2
                  className="w-8 h-8"
                  strokeWidth={1.5}
                />
              </div>
              <h1 className="text-2xl text-gray-900 mb-2" style={{ fontFamily: 'Lustria, serif', fontWeight: 600 }}>Organization Profile</h1>
              <p className="text-gray-600">The more you fill out, the faster applications get filled, and the smarter your grant matches become.</p>
            </div>
            
            {/* Save Progress Button - Upper Right. Hidden on the locked
                /organization-demo walkthrough, which autosaves silently and
                reports status next to the tabs instead — see
                saveStatusIndicator and demoLocked below. */}
            {!demoLocked && (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  {isAutoSaving ? (
                    <span>Saving...</span>
                  ) : lastSaved ? (
                    <span>Last saved {formatTimeAgo(lastSaved)}</span>
                  ) : (
                    <span>No changes yet</span>
                  )}
                </div>
                <Button
                  className="bg-teal-600 hover:bg-teal-700 text-white"
                  onClick={handleAutoSave}
                  disabled={isAutoSaving}
                >
                  {isAutoSaving ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <HardDrive className="w-4 h-4 mr-2" />
                  )}
                  Save Progress
                </Button>
              </div>
            )}
          </div>

          {/* Forces existing organizations that pre-date the Focus Areas
              requirement to fill it in — hides itself once the minimum is met.
              Suppressed on the locked /organization-demo walkthrough, where
              a viewer can't act on it anyway (Focus Areas lives on this same
              Legal Info tab, so it isn't hiding anything unreachable). */}
          {!demoLocked && focusAreas.length < FOCUS_AREA_MIN_SELECTIONS && (
            <FocusAreaRequiredBanner
              count={focusAreas.length}
              onAddFocusAreas={() => handleRailItemClick('focus-areas')}
            />
          )}

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            {demoLocked ? (
              // Locked demo: the autosave status sits in the tab row's
              // right-hand corner instead of a Save Progress button — see
              // saveStatusIndicator above.
              <div className="flex items-center justify-between gap-4 border-b border-gray-200">
                <TabsList className="!bg-white !p-0 !h-auto !justify-start !rounded-none !inline-flex !flex-1 !min-w-0">
                  {tabTriggers}
                </TabsList>
                <div className="shrink-0 pb-2 pr-1">{saveStatusIndicator}</div>
              </div>
            ) : (
              <TabsList className="!bg-white !border-b !border-gray-200 !p-0 !h-auto !w-full !justify-start !rounded-none !inline-flex">
                {tabTriggers}
              </TabsList>
            )}

            {/* Legal Info Tab */}
            <TabsContent value="legal-info" className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2 space-y-1.5" data-field="legalOrgName">
                    <Label htmlFor="legalOrgName">
                      Legal Organization Name <span className="text-red-500">*</span>
                    </Label>
                    <Input 
                      id="legalOrgName"
                      value={legalInfo.legalOrgName}
                      onChange={(e) => handleLegalInfoChange('legalOrgName', e.target.value)}
                      placeholder="Enter legal organization name"
                      className={highlightedField === 'legalOrgName' ? 'ring-2 ring-teal-600 border-teal-600' : ''}
                    />
                  </div>

                  <div className="col-span-2 space-y-1.5">
                    <Label htmlFor="dbaName">
                      DBA Name (if applicable)
                    </Label>
                    <Input 
                      id="dbaName"
                      value={legalInfo.dbaName}
                      onChange={(e) => handleLegalInfoChange('dbaName', e.target.value)}
                      placeholder="Enter DBA name"
                    />
                  </div>

                  <div className="space-y-1.5" data-field="ein">
                    <Label htmlFor="ein">
                      EIN (Employer Identification Number)
                    </Label>
                    <Input 
                      id="ein"
                      value={legalInfo.ein}
                      onChange={(e) => handleLegalInfoChange('ein', e.target.value)}
                      placeholder="XX-XXXXXXX"
                      className={highlightedField === 'ein' ? 'ring-2 ring-teal-600 border-teal-600' : ''}
                    />
                  </div>

                  <div className="space-y-1.5" data-field="uei">
                    <div className="flex items-center gap-2">
                      {verifiedUEI ? (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex items-center gap-1 cursor-help">
                              <Label htmlFor="uei">
                                UEI
                              </Label>
                              <Info className="w-3 h-3 text-teal-600" />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="top" className="bg-gray-900 text-white">
                            <p className="text-xs">Verified: {verifiedUEI}</p>
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        <Label htmlFor="uei">
                          UEI
                        </Label>
                      )}
                      {ueiVerificationStatus === 'verifying' && (
                        <div className="flex items-center gap-1.5 ml-auto">
                          <Loader2 className="w-3.5 h-3.5 text-blue-600 animate-spin" />
                          <span className="text-xs text-blue-600 font-medium">Verifying...</span>
                        </div>
                      )}
                      {ueiVerificationStatus === 'verified' && (
                        <Badge color="success" className="ml-auto text-xs flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </Badge>
                      )}
                      {ueiVerificationStatus === 'failed' && (
                        <Badge variant="destructive" className="ml-auto text-xs flex items-center gap-1">
                          <X className="w-3 h-3" />
                          Failed Verification
                        </Badge>
                      )}
                    </div>
                    <div className="relative">
                      <Input 
                        id="uei"
                        value={legalInfo.uei}
                        onChange={(e) => handleLegalInfoChange('uei', e.target.value)}
                        placeholder="Enter 12-digit UEI"
                        maxLength={12}
                        className={`${highlightedField === 'uei' ? 'ring-2 ring-teal-600 border-teal-600' : ''} ${hoveredRequiredItem === 'uei' ? 'border-teal-600' : ''} ${
                          ueiVerificationStatus === 'verified' ? 'border-teal-500 bg-teal-50' : 
                          ueiVerificationStatus === 'failed' ? 'border-red-500 bg-red-50' : ''
                        }`}
                      />
                    </div>
                    {/* Demo-only hint: the UEI verification above is mocked
                        against this one hardcoded value (see
                        handleLegalInfoChange), so a viewer walking through
                        /organization-demo has no real SAM.gov UEI to type
                        and see it actually verify. */}
                    {demoLocked && (
                      <p className="text-xs text-gray-500 mt-1.5">
                        To verify in demo: 123456789012
                      </p>
                    )}
                    {ueiVerificationStatus === 'failed' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-50 border border-red-200 rounded-lg p-3 mt-2"
                      >
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-red-900 mb-1">
                              UEI Verification Failed
                            </p>
                            <p className="text-xs text-red-700 mb-2">
                              The UEI you entered could not be verified. Please check the following:
                            </p>
                            <ul className="text-xs text-red-700 space-y-1 ml-4 list-disc">
                              <li>Double-check your UEI to ensure it's correct</li>
                              <li>Your UEI should be exactly 12 digits</li>
                              <li>Find your UEI in your SAM.gov account under "Entity Registration"</li>
                            </ul>
                            <div className="mt-2 pt-2 border-t border-red-200">
                              <p className="text-xs text-red-700 mb-1">
                                Don't have a UEI?
                              </p>
                              <a 
                                href="https://sam.gov" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-red-900 hover:text-red-700 underline"
                              >
                                Register on SAM.gov
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <div className="col-span-2 space-y-1.5" data-field="website">
                    <Label htmlFor="website">
                      Organization Website <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="website"
                      type="url"
                      value={legalInfo.website}
                      onChange={(e) => handleLegalInfoChange('website', e.target.value)}
                      placeholder="https://www.example.org"
                      className={highlightedField === 'website' ? 'ring-2 ring-teal-600 border-teal-600' : ''}
                    />
                  </div>

                  <div className="col-span-2 space-y-1.5" data-field="streetAddress">
                    <Label htmlFor="streetAddress">
                      Street Address <span className="text-red-500">*</span>
                    </Label>
                    <Input 
                      id="streetAddress"
                      value={legalInfo.streetAddress}
                      onChange={(e) => handleLegalInfoChange('streetAddress', e.target.value)}
                      placeholder="Enter street address"
                      className={highlightedField === 'streetAddress' || highlightedFields.includes('streetAddress') ? 'ring-2 ring-teal-600 border-teal-600' : ''}
                    />
                  </div>

                  <div className="space-y-1.5" data-field="city">
                    <Label htmlFor="city">
                      City <span className="text-red-500">*</span>
                    </Label>
                    <Input 
                      id="city"
                      value={legalInfo.city}
                      onChange={(e) => handleLegalInfoChange('city', e.target.value)}
                      placeholder="Enter city"
                      className={`${highlightedField === 'city' || highlightedFields.includes('city') ? 'ring-2 ring-teal-600 border-teal-600' : ''} ${hoveredRequiredItem === 'legalInfo' ? 'border-teal-600' : ''}`}
                    />
                  </div>

                  <div className="space-y-1.5" data-field="state">
                    <Label htmlFor="state">
                      State <span className="text-red-500">*</span>
                    </Label>
                    <Select value={legalInfo.state} onValueChange={(value) => handleLegalInfoChange('state', value)}>
                      <SelectTrigger id="state" className={`border-gray-300 bg-white ${highlightedField === 'state' || highlightedFields.includes('state') ? 'ring-2 ring-teal-600 border-teal-600' : ''} ${hoveredRequiredItem === 'legalInfo' ? 'border-teal-600' : ''}`}>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        {usStates.map(state => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5" data-field="zipCode">
                    <Label htmlFor="zipCode">
                      ZIP Code <span className="text-red-500">*</span>
                    </Label>
                    <Input 
                      id="zipCode"
                      value={legalInfo.zipCode}
                      onChange={(e) => handleLegalInfoChange('zipCode', e.target.value)}
                      placeholder="XXXXX"
                      maxLength={5}
                      className={`${highlightedField === 'zipCode' || highlightedFields.includes('zipCode') ? 'ring-2 ring-teal-600 border-teal-600' : ''} ${hoveredRequiredItem === 'legalInfo' ? 'border-teal-600' : ''}`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="county">
                      County
                    </Label>
                    <Input 
                      id="county"
                      value={legalInfo.county}
                      onChange={(e) => handleLegalInfoChange('county', e.target.value)}
                      placeholder="Enter county"
                    />
                  </div>

                  <FocusAreasField
                    value={focusAreas}
                    onChange={handleFocusAreasChange}
                    highlighted={highlightedField === 'focusAreas' || highlightedFields.includes('focusAreas')}
                  />
                </div>
              </div>
            </TabsContent>

            {/* Details Tab */}
            <TabsContent value="details" className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Organization Details</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <Label htmlFor="yearFounded">
                      Year Founded
                    </Label>
                    <Input 
                      id="yearFounded"
                      type="number"
                      value={details.yearFounded}
                      onChange={(e) => handleDetailsChange('yearFounded', e.target.value)}
                      placeholder="YYYY"
                      maxLength={4}
                    />
                  </div>

                  <div className="space-y-1.5" data-field="annualBudget">
                    <Label htmlFor="annualBudget">
                      Annual Budget <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="annualBudget"
                      type="number"
                      value={details.annualBudget}
                      onChange={(e) => handleDetailsChange('annualBudget', e.target.value)}
                      placeholder="$0.00"
                      className={highlightedField === 'annualBudget' ? 'ring-2 ring-teal-600 border-teal-600' : ''}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="numStaff">
                      Number of Staff
                    </Label>
                    <Input 
                      id="numStaff"
                      type="number"
                      value={details.numStaff}
                      onChange={(e) => handleDetailsChange('numStaff', e.target.value)}
                      placeholder="0"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="numVolunteers">
                      Number of Volunteers
                    </Label>
                    <Input 
                      id="numVolunteers"
                      type="number"
                      value={details.numVolunteers}
                      onChange={(e) => handleDetailsChange('numVolunteers', e.target.value)}
                      placeholder="0"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="annualVolunteerHours">
                      Annual Volunteer Hours
                    </Label>
                    <Input 
                      id="annualVolunteerHours"
                      type="number"
                      value={details.annualVolunteerHours}
                      onChange={(e) => handleDetailsChange('annualVolunteerHours', e.target.value)}
                      placeholder="0"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="lastAuditDate">
                      Last Audit Date
                    </Label>
                    <Input 
                      id="lastAuditDate"
                      type="date"
                      value={details.lastAuditDate}
                      onChange={(e) => handleDetailsChange('lastAuditDate', e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="fiscalYearEnd">
                      Fiscal Year End
                    </Label>
                    <Input 
                      id="fiscalYearEnd"
                      type="date"
                      value={details.fiscalYearEnd}
                      onChange={(e) => handleDetailsChange('fiscalYearEnd', e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="indirectCostRate">
                      Indirect Cost Rate (%)
                    </Label>
                    <Input 
                      id="indirectCostRate"
                      type="number"
                      value={details.indirectCostRate}
                      onChange={(e) => handleDetailsChange('indirectCostRate', e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>

                  <div className="col-span-2 space-y-1.5">
                    <Label htmlFor="religiousDenomination">
                      Religious Denomination (if applicable)
                    </Label>
                    <Input 
                      id="religiousDenomination"
                      value={details.religiousDenomination}
                      onChange={(e) => handleDetailsChange('religiousDenomination', e.target.value)}
                      placeholder="Enter religious denomination"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Narrative Fields</h3>
                <div className="space-y-6">
                  <div className="space-y-1.5" data-field="missionStatement">
                    <Label htmlFor="missionStatement">
                      Mission Statement
                    </Label>
                    <Textarea 
                      id="missionStatement"
                      value={details.missionStatement}
                      onChange={(e) => handleDetailsChange('missionStatement', e.target.value)}
                      placeholder="Describe your organization's mission..."
                      rows={4}
                      className={highlightedField === 'missionStatement' ? 'ring-2 ring-teal-600 border-teal-600' : ''}
                    />
                  </div>

                  <div className="space-y-1.5" data-field="visionStatement">
                    <Label htmlFor="visionStatement">
                      Vision Statement
                    </Label>
                    <Textarea 
                      id="visionStatement"
                      value={details.visionStatement}
                      onChange={(e) => handleDetailsChange('visionStatement', e.target.value)}
                      placeholder="Describe your organization's vision..."
                      rows={4}
                      className={highlightedField === 'visionStatement' ? 'ring-2 ring-teal-600 border-teal-600' : ''}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Key Contacts Tab */}
            <TabsContent value="key-contacts" className="space-y-6">
              {/* Leaders Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-teal-600" />
                    <h3 className="text-lg font-semibold text-gray-900">Leaders</h3>
                  </div>
                  <Button
                    onClick={handleAddLeader}
                    variant="outline"
                    size="sm"
                    className="border-gray-300"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Leader
                  </Button>
                </div>

                <div className="space-y-4">
                  {leaders.map((leader, index) => (
                    <div key={leader.id} className="p-5 border border-gray-200 rounded-lg bg-white">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="text-sm font-semibold text-gray-700">Leader {index + 1}</h4>
                        <div className="flex items-center gap-3">
                          {leader.isPrimaryContact && (
                            <Badge color="brand">
                              Primary Contact
                            </Badge>
                          )}
                          <label className="flex items-center gap-2 cursor-pointer">
                            <Checkbox
                              checked={leader.isPrimaryContact}
                              onCheckedChange={() => toggleLeaderPrimaryContact(leader.id)}
                              className="data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
                            />
                            <span className="text-xs text-gray-600">Primary Contact</span>
                          </label>
                          {leaders.length > 1 && (
                            <button
                              onClick={() => handleRemoveLeader(leader.id)}
                              className="text-red-500 hover:text-red-700 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <Label htmlFor={`leader-name-${leader.id}`} className="text-xs text-gray-700">
                            Full Name <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id={`leader-name-${leader.id}`}
                            value={leader.fullName}
                            onChange={(e) => handleLeaderChange(leader.id, 'fullName', e.target.value)}
                            placeholder="Enter full name"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor={`leader-email-${leader.id}`} className="text-xs text-gray-700">
                            Email <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id={`leader-email-${leader.id}`}
                            type="email"
                            value={leader.email}
                            onChange={(e) => handleLeaderChange(leader.id, 'email', e.target.value)}
                            placeholder="email@example.org"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor={`leader-phone-${leader.id}`} className="text-xs text-gray-700">
                            Phone <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id={`leader-phone-${leader.id}`}
                            type="tel"
                            value={leader.phone}
                            onChange={(e) => handleLeaderChange(leader.id, 'phone', e.target.value)}
                            placeholder="+1 (555) 173-4567"
                            className="mt-1"
                          />
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor={`leader-bio-${leader.id}`} className="text-xs text-gray-700">
                            Bio <span className="text-red-500">*</span>
                          </Label>
                          <Textarea 
                            id={`leader-bio-${leader.id}`}
                            value={leader.bio}
                            onChange={(e) => handleLeaderChange(leader.id, 'bio', e.target.value)}
                            placeholder="This is my bio..."
                            rows={3}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Board Members Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-teal-600" />
                    <h3 className="text-lg font-semibold text-gray-900">Board Members</h3>
                  </div>
                  <Button
                    onClick={handleAddBoardMember}
                    variant="outline"
                    size="sm"
                    className="border-gray-300"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Board Member
                  </Button>
                </div>

                <div className="space-y-4">
                  {boardMembers.map((member, index) => (
                    <div key={member.id} className="p-5 border border-gray-200 rounded-lg bg-white">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="text-sm font-semibold text-gray-700">Board Member {index + 1}</h4>
                        <div className="flex items-center gap-3">
                          {member.isPrimaryContact && (
                            <Badge color="brand">
                              Primary Contact
                            </Badge>
                          )}
                          <label className="flex items-center gap-2 cursor-pointer">
                            <Checkbox
                              checked={member.isPrimaryContact}
                              onCheckedChange={() => toggleBoardMemberPrimaryContact(member.id)}
                              className="data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
                            />
                            <span className="text-xs text-gray-600">Primary Contact</span>
                          </label>
                          {boardMembers.length > 1 && (
                            <button
                              onClick={() => handleRemoveBoardMember(member.id)}
                              className="text-red-500 hover:text-red-700 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <Label htmlFor={`board-name-${member.id}`} className="text-xs text-gray-700">
                            Full Name <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id={`board-name-${member.id}`}
                            value={member.fullName}
                            onChange={(e) => handleBoardMemberChange(member.id, 'fullName', e.target.value)}
                            placeholder="Enter full name"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor={`board-email-${member.id}`} className="text-xs text-gray-700">
                            Email <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id={`board-email-${member.id}`}
                            type="email"
                            value={member.email}
                            onChange={(e) => handleBoardMemberChange(member.id, 'email', e.target.value)}
                            placeholder="email@example.org"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor={`board-phone-${member.id}`} className="text-xs text-gray-700">
                            Phone <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id={`board-phone-${member.id}`}
                            type="tel"
                            value={member.phone}
                            onChange={(e) => handleBoardMemberChange(member.id, 'phone', e.target.value)}
                            placeholder="+1 (555) 173-4567"
                            className="mt-1"
                          />
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor={`board-bio-${member.id}`} className="text-xs text-gray-700">
                            Bio <span className="text-red-500">*</span>
                          </Label>
                          <Textarea 
                            id={`board-bio-${member.id}`}
                            value={member.bio}
                            onChange={(e) => handleBoardMemberChange(member.id, 'bio', e.target.value)}
                            placeholder="This is my bio..."
                            rows={3}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Financial Info Tab */}
            <TabsContent value="financial-info" className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Cabin, sans-serif' }}>Financial Readiness</h3>
                  <p className="text-sm text-gray-600">Please answer the following questions to help us assess your financial readiness for applying for grants.</p>
                </div>

                <ReadinessScoringBanner requiresInputs />

                <div className="space-y-6">
                  {/* Organization Registration Type */}
                  <div data-field="orgRegistrationType" className={`transition-all duration-300 ${highlightedField === 'orgRegistrationType' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        How is the organization registered? <span className="text-red-500">*</span>
                      </Label>
                      {financialInfo.orgRegistrationType !== '' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.orgRegistrationType} />
                    <Select value={financialInfo.orgRegistrationType} onValueChange={(value) => setFinancialInfo({ ...financialInfo, orgRegistrationType: value })}>
                      <SelectTrigger className="w-full border-gray-300 bg-white">
                        <SelectValue placeholder="Select organization type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="501c3-church">501(c)(3): Church</SelectItem>
                        <SelectItem value="501c3-nonprofit">501(c)(3): Non-Profit (and not a church)</SelectItem>
                        <SelectItem value="other-nonprofit">Other Recognized Non-Profit Status</SelectItem>
                        <SelectItem value="for-profit">For-Profit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* CFR 200 Audit Compliance */}
                  <div data-field="cfr200Compliant" className={`transition-all duration-300 ${highlightedField === 'cfr200Compliant' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Is the organization compliant with a 2 CFR 200 audit requirement (including a Single Audit)? <span className="text-red-500">*</span>
                      </Label>
                      {financialInfo.cfr200Compliant === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.cfr200Compliant} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setFinancialInfo({ ...financialInfo, cfr200Compliant: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            financialInfo.cfr200Compliant === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              financialInfo.cfr200Compliant === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {financialInfo.cfr200Compliant === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Financial System Tracking */}
                  <div data-field="financialSystemTracking" className={`transition-all duration-300 ${highlightedField === 'financialSystemTracking' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Can the organization's financial system track expenses by individual grant and manage federal drawdowns? <span className="text-red-500">*</span>
                      </Label>
                      {financialInfo.financialSystemTracking === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.financialSystemTracking} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setFinancialInfo({ ...financialInfo, financialSystemTracking: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            financialInfo.financialSystemTracking === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              financialInfo.financialSystemTracking === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {financialInfo.financialSystemTracking === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time and Effort Reporting */}
                  <div data-field="timeEffortReporting" className={`transition-all duration-300 ${highlightedField === 'timeEffortReporting' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Can the organization's financial system support time and effort reporting? <span className="text-red-500">*</span>
                      </Label>
                      {financialInfo.timeEffortReporting === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.timeEffortReporting} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setFinancialInfo({ ...financialInfo, timeEffortReporting: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            financialInfo.timeEffortReporting === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              financialInfo.timeEffortReporting === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {financialInfo.timeEffortReporting === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Indirect Cost Agreement */}
                  <div data-field="indirectCostAgreement" className={`transition-all duration-300 ${highlightedField === 'indirectCostAgreement' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <Label htmlFor="indirectCostAgreement" className="block text-sm font-medium text-gray-900">
                        Does the organization have a Negotiated Indirect Cost Rate Agreement (NICRA), or will it use the 15% de minimis rate? <span className="text-red-500">*</span>
                      </Label>
                      {financialInfo.indirectCostAgreement.trim() !== '' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.indirectCostAgreement} />
                    <Input
                      id="indirectCostAgreement"
                      value={financialInfo.indirectCostAgreement}
                      onChange={(e) => setFinancialInfo({ ...financialInfo, indirectCostAgreement: e.target.value })}
                      placeholder="e.g., NICRA at 25% or De minimis 15%"
                    />
                  </div>

                  {/* Cost Share Liquidity */}
                  <div data-field="costShareLiquidity" className={`transition-all duration-300 ${highlightedField === 'costShareLiquidity' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Does the organization have liquidity or committed financial resources to meet cost-share/matching requirements? <span className="text-red-500">*</span>
                      </Label>
                      {financialInfo.costShareLiquidity === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.costShareLiquidity} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setFinancialInfo({ ...financialInfo, costShareLiquidity: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            financialInfo.costShareLiquidity === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              financialInfo.costShareLiquidity === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {financialInfo.costShareLiquidity === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Policies & Compliance Tab */}
            <TabsContent value="policies-compliance" className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Cabin, sans-serif' }}>Policies & Compliance Readiness</h3>
                  <p className="text-sm text-gray-600">Please answer the following questions to help us assess policy and compliance.</p>
                </div>

                <ReadinessScoringBanner />

                <div className="space-y-6">
                  {/* Compliance Tracking Software */}
                  <div data-field="complianceTrackingSoftware" className={`transition-all duration-300 ${highlightedField === 'complianceTrackingSoftware' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Does the organization have software or a financial system to track deadlines, reporting, and compliance? <span className="text-red-500">*</span>
                      </Label>
                      {policiesCompliance.complianceTrackingSoftware === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.complianceTrackingSoftware} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setPoliciesCompliance({ ...policiesCompliance, complianceTrackingSoftware: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            policiesCompliance.complianceTrackingSoftware === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              policiesCompliance.complianceTrackingSoftware === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {policiesCompliance.complianceTrackingSoftware === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Federal Data Tracking */}
                  <div data-field="federalDataTracking" className={`transition-all duration-300 ${highlightedField === 'federalDataTracking' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Can the organization track record-collecting data aligned with federal measures (e.g., GPRA)? <span className="text-red-500">*</span>
                      </Label>
                      {policiesCompliance.federalDataTracking === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.federalDataTracking} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setPoliciesCompliance({ ...policiesCompliance, federalDataTracking: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            policiesCompliance.federalDataTracking === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              policiesCompliance.federalDataTracking === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {policiesCompliance.federalDataTracking === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Demographic Data Collection */}
                  <div data-field="demographicDataCollection" className={`transition-all duration-300 ${highlightedField === 'demographicDataCollection' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Does the organization collect disaggregated demographic data? <span className="text-red-500">*</span>
                      </Label>
                      {policiesCompliance.demographicDataCollection === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.demographicDataCollection} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setPoliciesCompliance({ ...policiesCompliance, demographicDataCollection: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            policiesCompliance.demographicDataCollection === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              policiesCompliance.demographicDataCollection === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {policiesCompliance.demographicDataCollection === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Internal Controls Documentation */}
                  <div data-field="internalControlsDocs" className={`transition-all duration-300 ${highlightedField === 'internalControlsDocs' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Does the organization have documented internal controls for federal compliance? <span className="text-red-500">*</span>
                      </Label>
                      {policiesCompliance.internalControlsDocs === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.internalControlsDocs} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setPoliciesCompliance({ ...policiesCompliance, internalControlsDocs: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            policiesCompliance.internalControlsDocs === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              policiesCompliance.internalControlsDocs === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {policiesCompliance.internalControlsDocs === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Procurement Policies */}
                  <div data-field="procurementPolicies" className={`transition-all duration-300 ${highlightedField === 'procurementPolicies' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Does the organization have documented policies for procurement and subrecipient monitoring? <span className="text-red-500">*</span>
                      </Label>
                      {policiesCompliance.procurementPolicies === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.procurementPolicies} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setPoliciesCompliance({ ...policiesCompliance, procurementPolicies: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            policiesCompliance.procurementPolicies === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              policiesCompliance.procurementPolicies === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {policiesCompliance.procurementPolicies === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time and Effort Policies */}
                  <div data-field="timeEffortPolicies" className={`transition-all duration-300 ${highlightedField === 'timeEffortPolicies' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Does the organization have documented policies for time and effort reporting (personnel)? <span className="text-red-500">*</span>
                      </Label>
                      {policiesCompliance.timeEffortPolicies === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.timeEffortPolicies} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setPoliciesCompliance({ ...policiesCompliance, timeEffortPolicies: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            policiesCompliance.timeEffortPolicies === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              policiesCompliance.timeEffortPolicies === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {policiesCompliance.timeEffortPolicies === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Conflict of Interest Policies */}
                  <div data-field="conflictOfInterestPolicies" className={`transition-all duration-300 ${highlightedField === 'conflictOfInterestPolicies' ? 'ring-2 ring-teal-600 bg-teal-50/50 rounded-lg p-4 -m-2' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Label className="block text-sm font-medium text-gray-900">
                        Does the organization have documented policies for conflict of interest and record retention? <span className="text-red-500">*</span>
                      </Label>
                      {policiesCompliance.conflictOfInterestPolicies === 'yes' && <ConfirmedBadge />}
                    </div>
                    <HelpfulTip tip={HELPFUL_TIPS.conflictOfInterestPolicies} />
                    <div className="flex flex-col gap-2">
                      {[
                        { value: 'yes', label: 'Yes', color: 'teal' },
                        { value: 'no', label: 'No', color: 'orange' },
                        { value: 'unsure', label: 'Unsure', color: 'orange' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setPoliciesCompliance({ ...policiesCompliance, conflictOfInterestPolicies: option.value as 'yes' | 'no' | 'unsure' })}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            policiesCompliance.conflictOfInterestPolicies === option.value
                              ? option.color === 'teal'
                                ? 'border-teal-600 bg-teal-50 text-gray-900'
                                : 'border-amber-500 bg-amber-50 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              policiesCompliance.conflictOfInterestPolicies === option.value
                                ? option.color === 'teal'
                                  ? 'border-teal-600 bg-teal-600'
                                  : 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {policiesCompliance.conflictOfInterestPolicies === option.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-sm font-medium">{option.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Save Progress Button - Lower Right. Hidden on the locked
              /organization-demo walkthrough — see the tab-row
              saveStatusIndicator above, which is the only save status this
              page shows. */}
          {!demoLocked && (
            <div className="flex items-center justify-end gap-3 mt-8">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                {isAutoSaving ? (
                  <span>Saving...</span>
                ) : lastSaved ? (
                  <span>Last saved {formatTimeAgo(lastSaved)}</span>
                ) : (
                  <span>No changes yet</span>
                )}
              </div>
              <Button
                className="bg-teal-600 hover:bg-teal-700 text-white"
                onClick={handleAutoSave}
                disabled={isAutoSaving}
              >
                {isAutoSaving ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <HardDrive className="w-4 h-4 mr-2" />
                )}
                Save Progress
              </Button>
            </div>
          )}

        </div>
      </main>

      {/* Right Rail — always on, no collapse/toggle affordance. */}
      <motion.aside
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 320, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="bg-[var(--gray-50)] border-l border-gray-200 overflow-hidden flex-shrink-0 relative"
      >
            <div className="overflow-y-auto h-full">
              <div className="p-6">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Cabin, sans-serif' }}>
                  Profile Completion
                </h2>
                {(() => {
                  const completedCount = checklistItems.filter(item => item.completed).length;
                  const totalCount = checklistItems.length;

                  let badgeStyle = {};
                  let iconElement = null;

                  if (completedCount === totalCount && totalCount > 0) {
                    // All done: Brand green gradient
                    badgeStyle = { background: 'linear-gradient(45deg, var(--green-700) 0%, var(--green-400) 100%)' };
                    iconElement = (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10.6667 5.52V6C10.6657 7.09 10.3253 8.15 9.6941 9.02C9.06296 9.89 8.17276 10.53 7.1528 10.84C6.1329 11.15 5.03916 11.11 4.04274 10.73C3.04631 10.35 2.20308 9.64 1.63628 8.72C1.06947 7.8 0.808496 6.72 0.893035 5.65C0.977573 4.57 1.40393 3.55 2.11291 2.73C2.82189 1.91 3.77446 1.34 4.8293 1.1C5.88414 0.86 6.98765 0.96 7.98297 1.38M10.6667 1.67L5.99997 6.34L4.49997 4.84" />
                      </svg>
                    );
                  } else if (completedCount >= 5) {
                    // Good progress (5-10): Yellow-blue gradient
                    badgeStyle = { background: 'linear-gradient(164.65deg, rgb(255, 207, 113) 0%, rgb(35, 118, 221) 100%)' };
                    iconElement = (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 12 11">
                        <path d="M5.88169 4.00207V6.00207M5.88169 8.00207H5.88669M5.18935 1.44793L1.07691 8.55124C0.848807 8.94524 0.734755 9.14223 0.751612 9.30392C0.766315 9.44494 0.8402 9.57309 0.954879 9.65647C1.08636 9.75207 1.31399 9.75207 1.76925 9.75207H9.99414C10.4494 9.75207 10.677 9.75207 10.8085 9.65647C10.9232 9.57309 10.9971 9.44494 11.0118 9.30392C11.0286 9.14223 10.9146 8.94524 10.6865 8.55124L6.57403 1.44793C6.34675 1.05535 6.23311 0.859057 6.08484 0.79313C5.95551 0.735623 5.80787 0.735623 5.67854 0.79313C5.53028 0.859057 5.41664 1.05535 5.18935 1.44793Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    );
                  } else {
                    // Warning (0-4): Orange-red gradient
                    badgeStyle = { background: 'linear-gradient(164.93deg, rgb(244, 144, 98) 0%, rgb(253, 55, 31) 100%)' };
                    iconElement = (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 12 11">
                        <path d="M5.88169 4.00207V6.00207M5.88169 8.00207H5.88669M5.18935 1.44793L1.07691 8.55124C0.848807 8.94524 0.734755 9.14223 0.751612 9.30392C0.766315 9.44494 0.8402 9.57309 0.954879 9.65647C1.08636 9.75207 1.31399 9.75207 1.76925 9.75207H9.99414C10.4494 9.75207 10.677 9.75207 10.8085 9.65647C10.9232 9.57309 10.9971 9.44494 11.0118 9.30392C11.0286 9.14223 10.9146 8.94524 10.6865 8.55124L6.57403 1.44793C6.34675 1.05535 6.23311 0.859057 6.08484 0.79313C5.95551 0.735623 5.80787 0.735623 5.67854 0.79313C5.53028 0.859057 5.41664 1.05535 5.18935 1.44793Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    );
                  }

                  return (
                    <div
                      className="flex items-center gap-1 px-2 py-1 rounded-full"
                      style={badgeStyle}
                    >
                      {iconElement}
                      <span className="text-white text-xs font-semibold" style={{ fontFamily: 'Cabin, sans-serif' }}>
                        {completedCount}/{totalCount} Done
                      </span>
                    </div>
                  );
                })()}
              </div>
              <p className="text-sm text-gray-600">
                Complete these items to improve search results and get better matches.
              </p>
            </div>

            {/* Legal Info Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Cabin, sans-serif' }}>
                  Legal Info
                </h3>
                <span className="text-xs text-gray-500">~5 minutes to complete</span>
              </div>
              
              <div className="space-y-3">
                {/* EIN */}
                <button
                  onClick={() => {
                    handleRailItemClick('ein');
                    setActiveRequirement('ein');
                  }}
                  onMouseEnter={() => setActiveRequirement('ein')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'ein')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'ein' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'ein')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">EIN</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'ein')?.completed
                          ? 'Your EIN is validated and ready'
                          : 'Enter your 9-digit Employer Identification Number'}
                      </div>
                    </div>
                  </div>
                </button>

                {/* UEI */}
                <button
                  onClick={() => {
                    handleRailItemClick('uei');
                    setActiveRequirement('uei');
                  }}
                  onMouseEnter={() => setActiveRequirement('uei')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'uei')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'uei' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'uei')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">UEI</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'uei')?.completed
                          ? 'Your UEI is verified and ready'
                          : <>Enter your 12-character Unique Entity Identifier from SAM.gov or{' '}
                            <a
                              href="https://sam.gov"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-teal-600 hover:text-teal-700 underline inline-flex items-center gap-0.5"
                              onClick={(e) => e.stopPropagation()}
                            >
                              register on SAM.gov to get a UEI
                              <ExternalLink className="w-3 h-3" />
                            </a></>}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Organization Name */}
                <button
                  onClick={() => {
                    handleRailItemClick('org-name');
                    setActiveRequirement('org-name');
                  }}
                  onMouseEnter={() => setActiveRequirement('org-name')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'org-name')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'org-name' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'org-name')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Organization Name</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'org-name')?.completed
                          ? "Your organization name is complete"
                          : "Complete your organization's legal name"}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Organization Address */}
                <button
                  onClick={() => {
                    handleRailItemClick('org-address');
                    setActiveRequirement('org-address');
                  }}
                  onMouseEnter={() => setActiveRequirement('org-address')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'org-address')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'org-address' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'org-address')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Organization Address</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'org-address')?.completed
                          ? "Your organization address is complete"
                          : "Complete your organization's legal address"}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Organization Website */}
                <button
                  onClick={() => {
                    handleRailItemClick('org-website');
                    setActiveRequirement('org-website');
                  }}
                  onMouseEnter={() => setActiveRequirement('org-website')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'org-website')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'org-website' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'org-website')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Organization Website</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'org-website')?.completed
                          ? "Your website is complete"
                          : "Complete your organization's web address"}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Add 2 or More Focus Areas — lives in Legal Info, right
                    after Organization Website, not its own rail section. */}
                <button
                  onClick={() => {
                    handleRailItemClick('focus-areas');
                    setActiveRequirement('focus-areas');
                  }}
                  onMouseEnter={() => setActiveRequirement('focus-areas')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'focus-areas')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'focus-areas' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'focus-areas')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">
                        Add {FOCUS_AREA_MIN_SELECTIONS} or More Focus Areas
                      </div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'focus-areas')?.completed
                          ? `${FOCUS_AREA_MIN_SELECTIONS} or more focus areas selected`
                          : `${Math.min(getFocusAreasCount(), FOCUS_AREA_MIN_SELECTIONS)} of ${FOCUS_AREA_MIN_SELECTIONS} Completed`}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Details Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Cabin, sans-serif' }}>
                  Details
                </h3>
                <span className="text-xs text-gray-500">~10 minutes to complete</span>
              </div>
              
              <div className="space-y-3">
                {/* Annual Budget */}
                <button
                  onClick={() => {
                    handleRailItemClick('annual-budget');
                    setActiveRequirement('annual-budget');
                  }}
                  onMouseEnter={() => setActiveRequirement('annual-budget')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'annual-budget')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'annual-budget' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'annual-budget')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Annual Budget</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'annual-budget')?.completed
                          ? 'Your annual budget is complete'
                          : 'Complete your annual budget'}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Mission Statement */}
                <button
                  onClick={() => {
                    handleRailItemClick('mission-statement');
                    setActiveRequirement('mission-statement');
                  }}
                  onMouseEnter={() => setActiveRequirement('mission-statement')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'mission-statement')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'mission-statement' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'mission-statement')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Mission Statement</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'mission-statement')?.completed
                          ? 'Your mission statement is complete'
                          : 'Complete your mission statement'}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Vision Statement */}
                <button
                  onClick={() => {
                    handleRailItemClick('vision-statement');
                    setActiveRequirement('vision-statement');
                  }}
                  onMouseEnter={() => setActiveRequirement('vision-statement')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'vision-statement')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'vision-statement' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'vision-statement')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Vision Statement</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'vision-statement')?.completed
                          ? 'Your vision statement is complete'
                          : 'Complete vision statement'}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Financial Info Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Cabin, sans-serif' }}>
                  Financial Info
                </h3>
                <span className="text-xs text-gray-500">~15 minutes to complete</span>
              </div>
              
              <div className="space-y-3">
                {/* Financial Readiness Questions */}
                <button
                  onClick={() => {
                    handleRailItemClick('financial-readiness');
                    setActiveRequirement('financial-readiness');
                  }}
                  onMouseEnter={() => setActiveRequirement('financial-readiness')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'financial-readiness')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'financial-readiness' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'financial-readiness')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Financial Readiness Questions</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'financial-readiness')?.completed
                          ? 'All 6 questions confirmed'
                          : (() => {
                              const completedCount = [
                                financialInfo.orgRegistrationType !== '',
                                financialInfo.cfr200Compliant === 'yes',
                                financialInfo.financialSystemTracking === 'yes',
                                financialInfo.timeEffortReporting === 'yes',
                                financialInfo.indirectCostAgreement.trim() !== '',
                                financialInfo.costShareLiquidity === 'yes',
                              ].filter(Boolean).length;
                              return `${completedCount} of 6 Confirmed`;
                            })()}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Programs & Policies Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Cabin, sans-serif' }}>
                  Programs & Policies
                </h3>
                <span className="text-xs text-gray-500">~20 minutes to complete</span>
              </div>
              
              <div className="space-y-3">
                {/* Policies & Compliance Questions */}
                <button
                  onClick={() => {
                    handleRailItemClick('policies-compliance');
                    setActiveRequirement('policies-compliance');
                  }}
                  onMouseEnter={() => setActiveRequirement('policies-compliance')}
                  onMouseLeave={() => setActiveRequirement(null)}
                  className={`w-full text-left group p-3 border rounded-[10px] transition-colors ${
                    checklistItems.find(item => item.id === 'policies-compliance')?.completed
                      ? 'border-[color:var(--success-200)] bg-[var(--success-50)]'
                      : activeRequirement === 'policies-compliance' ? 'border-teal-600 bg-white' : 'border-gray-200 hover:border-teal-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checklistItems.find(item => item.id === 'policies-compliance')?.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-0.5">Policies & Compliance Questions</div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {checklistItems.find(item => item.id === 'policies-compliance')?.completed
                          ? 'All 7 questions confirmed'
                          : (() => {
                              const completedCount = [
                                policiesCompliance.complianceTrackingSoftware === 'yes',
                                policiesCompliance.federalDataTracking === 'yes',
                                policiesCompliance.demographicDataCollection === 'yes',
                                policiesCompliance.internalControlsDocs === 'yes',
                                policiesCompliance.procurementPolicies === 'yes',
                                policiesCompliance.timeEffortPolicies === 'yes',
                                policiesCompliance.conflictOfInterestPolicies === 'yes',
                              ].filter(Boolean).length;
                              return `${completedCount} of 7 Confirmed`;
                            })()}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Required Items Checklist */}
            <div className="space-y-3" style={{ display: 'none' }}>
              {/* Old content hidden */}
            </div>

              </div>
            </div>
      </motion.aside>

      </div>

      {/* Unsaved Changes Dialog */}
      <AnimatePresence>
        {showUnsavedDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-900/50"
              onClick={() => setShowUnsavedDialog(false)}
            />
            
            {/* Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-6 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Unsaved Changes
                </h3>
                <p className="text-sm text-gray-600">
                  You have unsaved changes. Do you want to discard them or keep editing?
                </p>
              </div>
              
              <div className="flex gap-3">
                <Button
                  onClick={handleDiscardChanges}
                  variant="outline"
                  className="flex-1"
                >
                  Discard Changes
                </Button>
                <Button
                  onClick={handleKeepEditing}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                >
                  Keep Editing
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}