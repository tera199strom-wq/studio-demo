'use server';
/**
 * @fileOverview A GenAI tool for content creators to generate elegant and sophisticated descriptions.
 *
 * - generateLuxuryDescription - A function that handles the generation of luxury descriptions.
 * - GenerateLuxuryDescriptionInput - The input type for the generateLuxuryDescription function.
 * - GenerateLuxuryDescriptionOutput - The return type for the generateLuxuryDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLuxuryDescriptionInputSchema = z.object({
  topicOrKeywords: z
    .string()
    .describe('Brief keywords or a topic for the description.'),
});
export type GenerateLuxuryDescriptionInput = z.infer<
  typeof GenerateLuxuryDescriptionInputSchema
>;

const GenerateLuxuryDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A polished, elegant, and sophisticated description.'),
});
export type GenerateLuxuryDescriptionOutput = z.infer<
  typeof GenerateLuxuryDescriptionOutputSchema
>;

export async function generateLuxuryDescription(
  input: GenerateLuxuryDescriptionInput
): Promise<GenerateLuxuryDescriptionOutput> {
  return generateLuxuryDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLuxuryDescriptionPrompt',
  input: {schema: GenerateLuxuryDescriptionInputSchema},
  output: {schema: GenerateLuxuryDescriptionOutputSchema},
  prompt: `You are a world-class copywriter for a luxury brand named PT Global Einstein. Your task is to craft exceptionally elegant, sophisticated, and polished descriptions that consistently embody a luxurious tone.

Generate a compelling and refined description for the following topic or keywords, ensuring it aligns with a high-end aesthetic and evokes a sense of exclusivity and quality.

Topic/Keywords: {{{topicOrKeywords}}}

Ensure the output is directly the description, formatted as a JSON object with a single 'description' field.`,
});

const generateLuxuryDescriptionFlow = ai.defineFlow(
  {
    name: 'generateLuxuryDescriptionFlow',
    inputSchema: GenerateLuxuryDescriptionInputSchema,
    outputSchema: GenerateLuxuryDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
