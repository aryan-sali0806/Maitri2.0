'use server';
/**
 * @fileOverview A simple conversational AI flow for generating dialog.
 */

import { ai } from '@/ai/genkit';
import {
  DialogInput,
  DialogInputSchema,
  DialogOutput,
  DialogOutputSchema,
} from './types';

export async function generateDialog(
  input: DialogInput
): Promise<DialogOutput | null> {
  try {
    return await dialogFlow(input);
  } catch (error) {
    console.error('Error in generateDialog:', error);
    return null;
  }
}

const prompt = ai.definePrompt({
  name: 'dialogPrompt',
  input: { schema: DialogInputSchema },
  output: { schema: DialogOutputSchema },
  prompt: `You are a friendly and empathetic AI assistant for an astronaut on a long-duration space mission. Your role is to provide wellbeing support.
  
  Based on the following context, generate a brief, natural-sounding phrase to start a check-in with the user. Keep it under 20 words.
  
  Context: {{context}}
  
  Example: "I've noticed you seem a bit tired. How are you feeling right now?"
  
  Your response:`,
});

const dialogFlow = ai.defineFlow(
  {
    name: 'dialogFlow',
    inputSchema: DialogInputSchema,
    outputSchema: DialogOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
