'use server';
/**
 * @fileOverview Converts speech to text.
 */

import { ai } from '@/ai/genkit';
import { STTInput, STTInputSchema, STTOutput, STTOutputSchema } from './types';

export async function speechToText(input: STTInput): Promise<STTOutput> {
  return sttFlow(input);
}

const sttFlow = ai.defineFlow(
  {
    name: 'sttFlow',
    inputSchema: STTInputSchema,
    outputSchema: STTOutputSchema,
  },
  async (input) => {
    const { text } = await ai.generate({
        prompt: [{media: {url: input.audioDataUri}}],
        model: 'googleai/gemini-2.5-flash'
    });

    return { text: text || '' };
  }
);
