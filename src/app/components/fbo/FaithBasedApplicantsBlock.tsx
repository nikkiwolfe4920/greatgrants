import { AlertTriangle, CheckCircle2, ExternalLink, FileQuestion, Info, ShieldCheck, Church, RefreshCw } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

/**
 * "Faith-based applicants" block for Opportunity Details (FRD: FBO Federal
 * Funding Guidance). Read-only. One component, five states.
 *
 * Visibility is the caller's job: show only for faith-based orgs on federal
 * opportunities (hidden for No / Prefer not to say / unanswered / non-federal).
 *
 * Copy rule: "equal-footing" and "no-language" must never read as "no rules
 * apply". Both carry a persistent "the grant's own rules still apply" line,
 * and every state carries the informational-only disclaimer.
 */

export type FboAssistanceType = "direct" | "indirect" | "unknown";

export interface FboRule {
  id: string;
  /** Plain-language rule text. Comes from the FBO rules table, never hardcoded in UI. */
  text: string;
  /** e.g. "2 CFR 200.300(c)" */
  citation: string;
  /** ISO date or display string, e.g. "Oct 23, 2026" */
  lastReviewed: string;
}

export interface FboProtection {
  id: string;
  /** e.g. "Keep your religious art, icons, scripture, or symbols" */
  text: string;
  citation: string;
  lastReviewed: string;
}

export interface FboBlockData {
  agency: string;
  assistanceType: FboAssistanceType;
  centerForFaith?: { label: string; href: string };
  rules?: FboRule[];
  protections?: FboProtection[];
}

export type FboBlockState =
  | { status: "restrictions"; data: FboBlockData & { rules: FboRule[] } }
  | { status: "equal-footing"; data: FboBlockData }
  | { status: "no-language"; data: FboBlockData }
  | { status: "loading" }
  | { status: "unavailable"; onRetry?: () => void };

const font = { fontFamily: "Cabin, sans-serif" } as const;

export const FBO_DISCLAIMER =
  "This guidance is informational, not legal advice. The award terms govern.";

function AssistanceLine({ type }: { type: FboAssistanceType }) {
  const label =
    type === "direct" ? "Direct" : type === "indirect" ? "Indirect" : "Assumed direct";
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-600" style={font}>
      <span className="text-gray-500">Assistance type</span>
      <span className="font-medium text-gray-900">{label}</span>
      {type === "unknown" && (
        <span className="text-xs text-gray-500">
          (we couldn't confirm it from the grant documents)
        </span>
      )}
    </div>
  );
}

function Citation({ citation, lastReviewed }: { citation: string; lastReviewed: string }) {
  return (
    <p className="mt-1 text-xs text-gray-500" style={font}>
      Source: {citation} · Last reviewed {lastReviewed}
    </p>
  );
}

function CenterForFaithLink({ link }: { link?: { label: string; href: string } }) {
  if (!link) return null;
  return (
    <Button asChild variant="outline" size="sm" className="w-full sm:w-auto border-gray-300 text-gray-700">
      <a href={link.href} target="_blank" rel="noopener noreferrer" style={font}>
        <Church className="w-4 h-4 mr-2" />
        {link.label}
        <ExternalLink className="w-3.5 h-3.5 ml-2 text-gray-400" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Button>
  );
}

function ProtectionList({ items }: { items: FboProtection[] }) {
  if (!items.length) return null;
  return (
    <div className="rounded-lg border border-teal-100 bg-teal-50/60 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-800" style={font}>
        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
        Protections for faith-based applicants
      </div>
      <ul className="space-y-3">
        {items.map((p) => (
          <li key={p.id} className="text-sm text-gray-800" style={font}>
            {p.text}
            <Citation citation={p.citation} lastReviewed={p.lastReviewed} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Persistent line that keeps "equal footing" from reading as "no rules". */
function OwnRulesNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700" style={font}>
      <Info className="mt-0.5 w-4 h-4 flex-shrink-0 text-gray-500" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}

const STATE_META = {
  restrictions: {
    badge: "Restrictions found",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    Icon: AlertTriangle,
    iconClass: "text-amber-600",
    headline: "This grant has rules that limit how faith-based organizations can use the funds",
  },
  "equal-footing": {
    badge: "Same terms as other applicants",
    badgeClass: "bg-green-50 text-green-700 border-green-200",
    Icon: CheckCircle2,
    iconClass: "text-green-600",
    headline: "Faith-based organizations can apply on the same terms as everyone else",
  },
  "no-language": {
    badge: "No faith-specific language found",
    badgeClass: "bg-gray-100 text-gray-700 border-gray-200",
    Icon: FileQuestion,
    iconClass: "text-gray-500",
    headline: "We didn't find faith-related wording in this grant's documents",
  },
} as const;

export function FaithBasedApplicantsBlock({ state }: { state: FboBlockState }) {
  return (
    <section
      id="faith-based-applicants"
      aria-labelledby="fbo-heading"
      aria-busy={state.status === "loading"}
      className="scroll-mt-8"
      data-fbo-state={state.status}
    >
      <div className="mb-4">
        <h2 id="fbo-heading" className="text-2xl font-semibold text-gray-900 mb-2" style={{ fontFamily: "Lustria, serif" }}>
          Faith-based applicants
        </h2>
        <div className="w-10 h-[3px] bg-teal-500 rounded-full" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 space-y-4">
        {state.status === "loading" && <LoadingBody />}
        {state.status === "unavailable" && <UnavailableBody onRetry={state.onRetry} />}
        {(state.status === "restrictions" ||
          state.status === "equal-footing" ||
          state.status === "no-language") && <ResultBody state={state} />}

        <p className="border-t border-gray-100 pt-3 text-xs text-gray-500" style={font}>
          {FBO_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}

function ResultBody({ state }: { state: Extract<FboBlockState, { status: "restrictions" | "equal-footing" | "no-language" }> }) {
  const meta = STATE_META[state.status];
  const { data } = state;
  const rules = data.rules ?? [];
  const protections = data.protections ?? [];

  return (
    <>
      <div className="flex items-start gap-3">
        <meta.Icon className={`mt-0.5 w-5 h-5 flex-shrink-0 ${meta.iconClass}`} aria-hidden="true" />
        <div className="min-w-0 space-y-2">
          <Badge className={`text-xs px-2.5 py-1 ${meta.badgeClass}`}>{meta.badge}</Badge>
          <h3 className="text-base font-semibold text-gray-900 leading-snug" style={font}>
            {meta.headline}
          </h3>
        </div>
      </div>

      <AssistanceLine type={data.assistanceType} />

      {state.status === "restrictions" && (
        <ul className="space-y-3">
          {rules.map((r) => (
            <li key={r.id} className="flex items-start gap-2.5 text-sm text-gray-800" style={font}>
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />
              <div>
                {r.text}
                <Citation citation={r.citation} lastReviewed={r.lastReviewed} />
              </div>
            </li>
          ))}
        </ul>
      )}

      {state.status === "equal-footing" && (
        <>
          <p className="text-sm text-gray-700" style={font}>
            {data.agency} doesn't limit faith-based organizations beyond what applies to every applicant.
          </p>
          <OwnRulesNote>
            That doesn't mean no rules apply. This grant's own requirements, including how funds may be used, still do.
            Read the notice of funding opportunity (NOFO) before you plan your program.
          </OwnRulesNote>
        </>
      )}

      {state.status === "no-language" && (
        <>
          <p className="text-sm text-gray-700" style={font}>
            Not finding wording isn't the same as the grant allowing or ruling out faith-based activity.
          </p>
          <OwnRulesNote>
            The grant's own rules still apply, and so do federal rules on using funds for religious activity.
            Check the NOFO, or ask the agency, if you're unsure.
          </OwnRulesNote>
        </>
      )}

      <ProtectionList items={protections} />
      <CenterForFaithLink link={data.centerForFaith} />
    </>
  );
}

function LoadingBody() {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">Preparing guidance for faith-based applicants…</span>
      <p className="text-sm text-gray-600" style={font} aria-hidden="true">
        Preparing guidance for faith-based applicants…
      </p>
      <Skeleton className="bg-gray-200 h-5 w-40" />
      <Skeleton className="bg-gray-200 h-4 w-3/4" />
      <Skeleton className="bg-gray-200 h-4 w-full" />
      <Skeleton className="bg-gray-200 h-4 w-5/6" />
      <Skeleton className="bg-gray-200 h-16 w-full" />
    </div>
  );
}

function UnavailableBody({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 w-5 h-5 flex-shrink-0 text-gray-500" aria-hidden="true" />
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-gray-900" style={font}>
            Guidance unavailable for this grant
          </h3>
          <p className="text-sm text-gray-700" style={font}>
            We couldn't read this grant's documents, so we can't tell you how its rules apply to faith-based organizations.
            Please read the NOFO directly before you apply.
          </p>
        </div>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="w-full sm:w-auto border-gray-300 text-gray-700">
          <RefreshCw className="w-4 h-4 mr-2" />
          Try again
        </Button>
      )}
    </div>
  );
}
