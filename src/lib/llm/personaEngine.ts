export type PersonaDraftInput = {
  summary: string;
};

export type PersonaDraft = {
  title: string;
  summary: string;
};

export function buildPersonaDraft(input: PersonaDraftInput): PersonaDraft {
  return {
    title: "New Persona",
    summary: input.summary,
  };
}
