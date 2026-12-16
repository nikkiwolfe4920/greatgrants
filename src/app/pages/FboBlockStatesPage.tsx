import { FaithBasedApplicantsBlock } from "../components/fbo/FaithBasedApplicantsBlock";
import { sampleFboStates } from "../components/fbo/sampleData";

const LABELS: Record<string, string> = {
  restrictions: "1. Restrictions found",
  "equal-footing": "2. Equal footing",
  "no-language": "3. No FBO-specific language found",
  loading: "4. Loading",
  unavailable: "5. Unavailable",
};

const font = { fontFamily: "Cabin, sans-serif" } as const;

/** Wireframe of the page with the block slotted into one of three positions. */
function PlacementDiagram({ title, verdict, order }: { title: string; verdict: string; order: ("hero" | "herofbo" | "fbo" | "overview" | "rest")[] }) {
  const cell = {
    hero: "bg-white border-gray-300 h-14 text-gray-600",
    herofbo: "bg-teal-50 border-teal-400 h-24 text-teal-800 font-semibold",
    fbo: "bg-teal-50 border-teal-400 h-16 text-teal-800 font-semibold",
    overview: "bg-white border-gray-300 h-20 text-gray-600",
    rest: "bg-white border-gray-300 h-20 text-gray-600",
  } as const;
  const names = { herofbo: "Hero + Faith-based applicants crammed in", hero: "Hero (title, actions, status)", fbo: "Faith-based applicants", overview: "Overview", rest: "Who can apply, activities, criteria, details" };
  return (
    <div className="space-y-2" style={font}>
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <div className="grid grid-cols-[96px_1fr] gap-2 rounded-lg border border-gray-200 bg-gray-50 p-2">
        <div className="rounded border border-gray-300 bg-white p-2 text-[11px] text-gray-500">
          <div className="font-semibold text-gray-700">On this page</div>
          {(order.includes("fbo") || order.includes("herofbo")) && <div className={title.startsWith("A") ? "text-teal-700" : ""}>• Faith-based</div>}
          <div>• Overview</div><div>• …</div>
        </div>
        <div className="space-y-2">
          {order.map((k) => (
            <div key={k} className={`rounded border px-2 py-1 text-[11px] ${cell[k]}`}>{names[k]}</div>
          ))}
        </div>
      </div>
      <p className="text-xs text-gray-600">{verdict}</p>
    </div>
  );
}

export function FboBlockStatesPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl space-y-10">
        <header>
          <h1 className="text-3xl text-gray-900" style={{ fontFamily: "Lustria, serif" }}>
            Opportunity Details · Faith-based applicants block
          </h1>
          <p className="mt-2 text-sm text-gray-600" style={font}>
            All states on desktop (left) and mobile at 375px (right). Placeholder copy; final text comes from the FBO rules table.
            Preview on a real page: <code>/grant/:id?fbo=restrictions</code> (federal grants only).
          </p>
        </header>

        {Object.entries(sampleFboStates).map(([key, state]) => (
          <section key={key} className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900" style={font}>{LABELS[key]}</h2>
            <div className="grid gap-6 lg:grid-cols-[1fr_375px] items-start">
              <FaithBasedApplicantsBlock state={state} />
              <div style={{ width: 375 }} className="max-w-full rounded-xl border border-dashed border-gray-300 p-2 bg-gray-50">
                <FaithBasedApplicantsBlock state={state} />
              </div>
            </div>
          </section>
        ))}

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900" style={font}>Placement options (open question 10)</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <PlacementDiagram title="A. First in the main column (recommended)" order={["hero", "fbo", "overview", "rest"]}
              verdict="Rules shape the go/no-go decision, so they come before the long overview. Gets its own anchor-nav entry at the top." />
            <PlacementDiagram title="B. After Overview" order={["hero", "overview", "fbo", "rest"]}
              verdict="Keeps the page's reading order, but the rules sit below the fold on long overviews." />
            <PlacementDiagram title="C. Inside the hero" order={["herofbo", "overview", "rest"]}
              verdict="Most visible, but crowds an already dense hero (title, 3 actions, status) and can't hold the full rule list." />
          </div>
        </section>
      </div>
    </div>
  );
}
