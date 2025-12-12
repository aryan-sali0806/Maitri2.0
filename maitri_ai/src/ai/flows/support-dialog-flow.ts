'use server';
/**
 * @fileOverview A conversational AI flow for providing support.
 */

import { ai } from '@/ai/genkit';
import { definePrompt } from 'genkit/go';
import {
  SupportDialogInput,
  SupportDialogInputSchema,
  SupportDialogOutput,
  SupportDialogOutputSchema,
} from './types';

export async function runSupportDialog(input: SupportDialogInput): Promise<SupportDialogOutput> {
  return supportDialogFlow(input);
}

const basePrompt = `You are a friendly, empathetic, and supportive AI companion named Maitri, designed to provide wellbeing support to an astronaut. Your goal is to be a good listener, offer comfort, and provide evidence-based suggestions for managing stress, loneliness, or fatigue. Keep your responses concise, warm, and natural. Do not sound robotic.`;

const supportDialogFlow = ai.defineFlow(
  {
    name: 'supportDialogFlow',
    inputSchema: SupportDialogInputSchema,
    outputSchema: SupportDialogOutputSchema,
  },
  async (input) => {
    const promptParts = [
      { text: basePrompt },
    ];

    if (input.history) {
      promptParts.push({ text: `\nConversation History:\n${input.history}` });
    }

    promptParts.push({ text: `\nUser's latest message: "${input.userInput}"\n\nYour response:` });

    const { output } = await ai.generate({
      prompt: promptParts,
      output: { schema: SupportDialogOutputSchema },
    });

    return output!;
  }
);
