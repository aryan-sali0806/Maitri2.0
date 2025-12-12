'use server';
/**
 * @fileOverview An AI flow for generating a mission wellbeing report.
 */

import { ai } from '@/ai/genkit';
import {
  ReportInput,
  ReportInputSchema,
  ReportOutput,
  ReportOutputSchema,
} from './types';

export async function generateReport(input: ReportInput): Promise<ReportOutput> {
  return reportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reportPrompt',
  input: { schema: ReportInputSchema },
  output: { schema: ReportOutputSchema },
  prompt: `You are an AI mission support specialist. Your task is to generate a formal, structured wellbeing report for an astronaut based on the provided analysis. The report will be sent to another department for monitoring.

  Determine a one-word status from the following options: Calm, Stable, Fatigued, Stressed, Anxious, Critical. Base this status on the overall severity of the combined emotional and physical analysis.

  **Date:** {{date}}
  
  **Emotional Analysis:**
  - Emotion: {{emotion}}
  - Reason: {{emotionReason}}
  
  **Physical Analysis:**
  - Posture: {{posture}}
  - Reason: {{postureReason}}
  
  **Overall Assessment:**
  Synthesize the emotional and physical analysis into a brief, professional summary of the astronaut's current wellbeing. Start this section with the one-word status you determined.
  
  **Recommended Action:**
  Based on the assessment, suggest a simple, supportive action. If the status is Calm or Stable, recommend "Continue monitoring."`,
});

const reportFlow = ai.defineFlow(
  {
    name: 'reportFlow',
    inputSchema: ReportInputSchema,
    outputSchema: ReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
