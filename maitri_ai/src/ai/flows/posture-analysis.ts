'use server';
/**
 * @fileOverview An AI flow for analyzing posture from a video frame.
 */

import { ai } from '@/ai/genkit';
import {
  PostureAnalysisInput,
  PostureAnalysisInputSchema,
  PostureAnalysisOutput,
  PostureAnalysisOutputSchema,
} from './types';

export async function analyzePosture(
  input: PostureAnalysisInput
): Promise<PostureAnalysisOutput> {
  return postureAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'postureAnalysisPrompt',
  input: { schema: PostureAnalysisInputSchema },
  output: { schema: PostureAnalysisOutputSchema },
  prompt: `You are an expert in analyzing human posture from images. Analyze the provided image of an astronaut and determine their primary posture.
  
  Possible postures: Upright, Slumped, Tense, Relaxed.
  
  Provide a brief, one-sentence explanation for your analysis.
  
  Image: {{media url=imageDataUri}}`,
});

const postureAnalysisFlow = ai.defineFlow(
  {
    name: 'postureAnalysisFlow',
    inputSchema: PostureAnalysisInputSchema,
    outputSchema: PostureAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
