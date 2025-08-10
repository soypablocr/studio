'use server';

/**
 * @fileOverview Detects and segments volcanic activity from camera feeds using YOLOv8, incorporating historical context for early warning.
 *
 * - detectVolcanicActivity - A function that analyzes images to detect volcanic activity.
 * - DetectVolcanicActivityInput - The input type for the detectVolcanicActivity function.
 * - DetectVolcanicActivityOutput - The return type for the detectVolcanicActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectVolcanicActivityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the volcano, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  historicalContext: z.string().describe('Historical data of volcanic activity.')
});
export type DetectVolcanicActivityInput = z.infer<typeof DetectVolcanicActivityInputSchema>;

const DetectVolcanicActivityOutputSchema = z.object({
  ashPlume: z.boolean().describe('Whether an ash plume is detected.'),
  steamGas: z.boolean().describe('Whether steam or gas is detected.'),
  lavaGlow: z.boolean().describe('Whether lava glow or incandescence is detected.'),
  ballisticFragment: z.boolean().describe('Whether ballistic fragments are detected.'),
  volcanicState: z.enum(['normal', 'precursor', 'anomalous_activity', 'eruption']).describe('The classified state of the volcano.'),
  explanation: z.string().describe('Explanation of the detected volcanic activity.')
});
export type DetectVolcanicActivityOutput = z.infer<typeof DetectVolcanicActivityOutputSchema>;

export async function detectVolcanicActivity(input: DetectVolcanicActivityInput): Promise<DetectVolcanicActivityOutput> {
  return detectVolcanicActivityFlow(input);
}

const detectVolcanicActivityPrompt = ai.definePrompt({
  name: 'detectVolcanicActivityPrompt',
  input: {schema: DetectVolcanicActivityInputSchema},
  output: {schema: DetectVolcanicActivityOutputSchema},
  prompt: `You are an expert in volcanic activity detection. Analyze the image and historical context to detect volcanic activity.

    Image: {{media url=photoDataUri}}
    Historical Context: {{{historicalContext}}}

    Based on the image and historical context, determine if there is an ash plume, steam gas, lava glow, or ballistic fragments. Also classify the volcanic state as normal, precursor, anomalous_activity, or eruption.
    Explain your reasoning.

    Consider that the primary goal is to have high sensitivity to signals, even if it means occasional false alarms.

    Output in JSON format:
    {
      "ashPlume": true/false,
      "steamGas": true/false,
      "lavaGlow": true/false,
      "ballisticFragment": true/false,
      "volcanicState": "normal/precursor/anomalous_activity/eruption",
      "explanation": "explanation of the detected volcanic activity"
    }`,
});

const detectVolcanicActivityFlow = ai.defineFlow(
  {
    name: 'detectVolcanicActivityFlow',
    inputSchema: DetectVolcanicActivityInputSchema,
    outputSchema: DetectVolcanicActivityOutputSchema,
  },
  async input => {
    const {output} = await detectVolcanicActivityPrompt(input);
    return output!;
  }
);
