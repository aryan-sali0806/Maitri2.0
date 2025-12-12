'use server';
/**
 * @fileOverview An AI flow for analyzing emotions from a video frame.
 */

import { ai } from '@/ai/genkit';
import {
  EmotionAnalysisInput,
  EmotionAnalysisInputSchema,
  EmotionAnalysisOutput,
  EmotionAnalysisOutputSchema,
} from './types';

export async function analyzeEmotion(
  input: EmotionAnalysisInput
): Promise<EmotionAnalysisOutput> {
  return emotionAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emotionAnalysisPrompt',
  input: { schema: EmotionAnalysisInputSchema },
  output: { schema: EmotionAnalysisOutputSchema },
  prompt: `You are an expert in analyzing human emotions from images. Analyze the provided image of an astronaut's face and determine their primary emotion.
  
  Possible emotions: Happy, Sad, Neutral, Stressed, Anxious, Fatigued.
  
  Provide a brief, one-sentence explanation for your analysis.
  
  Image: {{media url=imageDataUri}}`,
});

const emotionAnalysisFlow = ai.defineFlow(
  {
    name: 'emotionAnalysisFlow',
    inputSchema: EmotionAnalysisInputSchema,
    outputSchema: EmotionAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
