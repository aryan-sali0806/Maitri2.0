/**
 * @fileOverview Type definitions for AI flows.
 */

import { z } from 'zod';

// dialog-flow.ts
export const DialogInputSchema = z.object({
  context: z.string().describe('The context for the conversation.'),
});
export type DialogInput = z.infer<typeof DialogInputSchema>;

export const DialogOutputSchema = z.object({
  response: z.string().describe('The AI-generated response.'),
});
export type DialogOutput = z.infer<typeof DialogOutputSchema>;

// emotion-analysis.ts
export const EmotionAnalysisInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A frame from a video feed, as a data URI that must include a MIME type (e.g., 'image/jpeg') and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type EmotionAnalysisInput = z.infer<typeof EmotionAnalysisInputSchema>;

export const EmotionAnalysisOutputSchema = z.object({
  emotion: z
    .string()
    .describe(
      'The primary emotion detected (e.g., Happy, Sad, Neutral, Stressed, Anxious, Fatigued).'
    ),
  reason: z.string().describe('A brief explanation for the detected emotion.'),
});
export type EmotionAnalysisOutput = z.infer<
  typeof EmotionAnalysisOutputSchema
>;

// posture-analysis.ts
export const PostureAnalysisInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A frame from a video feed, as a data URI that must include a MIME type (e.g., 'image/jpeg') and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type PostureAnalysisInput = z.infer<typeof PostureAnalysisInputSchema>;

export const PostureAnalysisOutputSchema = z.object({
  posture: z
    .string()
    .describe(
      'The primary posture detected (e.g., Upright, Slumped, Tense, Relaxed).'
    ),
  reason: z.string().describe('A brief explanation for the detected posture.'),
});
export type PostureAnalysisOutput = z.infer<
  typeof PostureAnalysisOutputSchema
>;

// report-flow.ts
export const ReportInputSchema = z.object({
  date: z.string().describe('The current date for the report.'),
  emotion: z.string().describe('The detected emotion.'),
  emotionReason: z.string().describe('The reason for the detected emotion.'),
  posture: z.string().describe('The detected posture.'),
  postureReason: z.string().describe('The reason for the detected posture.'),
});
export type ReportInput = z.infer<typeof ReportInputSchema>;

export const ReportOutputSchema = z.object({
  report: z.string().describe('The full, formatted wellbeing report.'),
});
export type ReportOutput = z.infer<typeof ReportOutputSchema>;

// stt-flow.ts
export const STTInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio clip, as a data URI that must include a MIME type (e.g., 'audio/webm' or 'audio/wav') and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type STTInput = z.infer<typeof STTInputSchema>;

export const STTOutputSchema = z.object({
  text: z.string().describe('The transcribed text from the audio.'),
});
export type STTOutput = z.infer<typeof STTOutputSchema>;

// support-dialog-flow.ts
export const SupportDialogInputSchema = z.object({
  userInput: z.string().describe('The latest text input from the user.'),
  history: z
    .string()
    .optional()
    .describe('The history of the conversation so far.'),
});
export type SupportDialogInput = z.infer<typeof SupportDialogInputSchema>;

export const SupportDialogOutputSchema = z.object({
  response: z.string().describe("The AI assistant's response to the user."),
});
export type SupportDialogOutput = z.infer<typeof SupportDialogOutputSchema>;
