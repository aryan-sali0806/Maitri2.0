'use server';

import { analyzeEmotion } from '@/ai/flows/emotion-analysis';
import { analyzePosture } from '@/ai/flows/posture-analysis';
import { generateReport } from '@/ai/flows/report-flow';

export async function analyzeWellbeing(imageDataUri: string) {
  try {
    const [emotionResult, postureResult] = await Promise.all([
      analyzeEmotion({ imageDataUri }),
      analyzePosture({ imageDataUri }),
    ]);

    const reportResult = await generateReport({
      date: new Date().toLocaleDateString(),
      emotion: emotionResult.emotion,
      emotionReason: emotionResult.reason,
      posture: postureResult.posture,
      postureReason: postureResult.reason,
    });

    return {
      emotion: emotionResult.emotion,
      emotionReason: emotionResult.reason,
      posture: postureResult.posture,
      postureReason: postureResult.reason,
      report: reportResult.report,
    };
  } catch (error) {
    console.error('Wellbeing analysis failed:', error);
    return null;
  }
}
