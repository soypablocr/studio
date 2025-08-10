// This file classifies the volcanic state based on detected objects and historical patterns using temporal analysis.
// It exports the classifyVolcanicState function, the ClassifyVolcanicStateInput type, and the ClassifyVolcanicStateOutput type.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyVolcanicStateInputSchema = z.object({
  detections: z.array(
    z.object({
      class: z.string(),
      confidence: z.number(),
      box: z.array(z.number()).length(4),
    })
  ).describe('Array of detected objects with class, confidence, and bounding box.'),
  historicalContext: z.string().describe('Historical context of volcanic activity.'),
  timestamp: z.string().describe('Timestamp of the observation.'),
});
export type ClassifyVolcanicStateInput = z.infer<typeof ClassifyVolcanicStateInputSchema>;

const ClassifyVolcanicStateOutputSchema = z.object({
  volcanicState: z.enum(['normal', 'precursor', 'anomalous_activity', 'eruption']).describe('Classification of the volcanic state.'),
  explanation: z.string().describe('Explanation of the classification.'),
});
export type ClassifyVolcanicStateOutput = z.infer<typeof ClassifyVolcanicStateOutputSchema>;

export async function classifyVolcanicState(input: ClassifyVolcanicStateInput): Promise<ClassifyVolcanicStateOutput> {
  return classifyVolcanicStateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyVolcanicStatePrompt',
  input: {schema: ClassifyVolcanicStateInputSchema},
  output: {schema: ClassifyVolcanicStateOutputSchema},
  prompt: `You are an expert volcanologist classifying the current state of a volcano based on recent detections and historical context.

Detections: {{{JSON.stringify detections}}}

Historical Context: {{{historicalContext}}}

Timestamp: {{{timestamp}}}

Based on the detections, historical context, and timestamp, classify the current volcanic state as one of the following: normal, precursor, anomalous_activity, or eruption.  Explain your reasoning.
`,
});

const classifyVolcanicStateFlow = ai.defineFlow(
  {
    name: 'classifyVolcanicStateFlow',
    inputSchema: ClassifyVolcanicStateInputSchema,
    outputSchema: ClassifyVolcanicStateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
