export type InsightInput = {
  notes: string[];
};

export type InsightSummary = {
  headline: string;
  highlights: string[];
};

export function summarizeInsights(input: InsightInput): InsightSummary {
  return {
    headline: "No insights generated yet",
    highlights: input.notes,
  };
}
