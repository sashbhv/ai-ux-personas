export type PromptContext = {
  goal: string;
  audience?: string;
};

export function buildPrompt(context: PromptContext): string {
  const audience = context.audience ? ` for ${context.audience}` : "";
  return `Generate persona insights${audience}. Goal: ${context.goal}`;
}
