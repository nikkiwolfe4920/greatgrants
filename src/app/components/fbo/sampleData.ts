import type { FboBlockState, FboBlockData } from "./FaithBasedApplicantsBlock";

// Placeholder content for design review. Real text comes from the FBO rules table.
const base: FboBlockData = {
  agency: "This agency",
  assistanceType: "unknown",
  centerForFaith: { label: "Agency Center for Faith", href: "https://www.hhs.gov/about/agencies/iea/partnerships/index.html" },
  protections: [
    {
      id: "p1",
      text: "You can keep your religious name, art, icons, scripture, and symbols, and you can still apply.",
      citation: "2 CFR 200.300(c)",
      lastReviewed: "Oct 23, 2026",
    },
    {
      id: "p2",
      text: "You can't be penalized for a religious objection to a particular activity or requirement.",
      citation: "2 CFR 200.300(c)",
      lastReviewed: "Oct 23, 2026",
    },
  ],
};

export const sampleFboStates: Record<string, FboBlockState> = {
  restrictions: {
    status: "restrictions",
    data: {
      ...base,
      assistanceType: "direct",
      rules: [
        { id: "r1", text: "Federal funds can't pay for prayer, worship, religious instruction, or faith-sharing.", citation: "2 CFR 200.300(c)", lastReviewed: "Oct 23, 2026" },
        { id: "r2", text: "Religious activities must happen at a separate time or place from the funded program, and be paid for with private funds.", citation: "2 CFR 200.300(c)", lastReviewed: "Oct 23, 2026" },
        { id: "r3", text: "You can't require people to take part in religious activity to receive services.", citation: "2 CFR 200.300(c)", lastReviewed: "Oct 23, 2026" },
      ],
    },
  },
  "equal-footing": { status: "equal-footing", data: { ...base, assistanceType: "direct" } },
  "no-language": { status: "no-language", data: { ...base, assistanceType: "unknown" } },
  loading: { status: "loading" },
  unavailable: { status: "unavailable", onRetry: () => {} },
};
