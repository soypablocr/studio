// Summarize the volcanic activity and alert status for the dashboard.

'use server';

/**
 * @fileOverview Summarizes the current volcanic activity and alert status for the real-time monitoring dashboard.
 *
 * - summarizeDashboard - A function that generates a summary of the volcanic activity.
 * - SummarizeDashboardInput - The input type for the summarizeDashboard function (empty object).
 * - SummarizeDashboardOutput - The return type for the summarizeDashboard function (string).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define input schema
const SummarizeDashboardInputSchema = z.object({});
export type SummarizeDashboardInput = z.infer<typeof SummarizeDashboardInputSchema>;

// Define output schema
const SummarizeDashboardOutputSchema = z.object({
  summary: z.string().describe('A summary of the current volcanic activity and alert status.'),
});
export type SummarizeDashboardOutput = z.infer<typeof SummarizeDashboardOutputSchema>;

// Exported function to call the flow
export async function summarizeDashboard(input: SummarizeDashboardInput): Promise<SummarizeDashboardOutput> {
  return summarizeDashboardFlow(input);
}

const summarizeDashboardPrompt = ai.definePrompt({
  name: 'summarizeDashboardPrompt',
  input: {schema: SummarizeDashboardInputSchema},
  output: {schema: SummarizeDashboardOutputSchema},
  prompt: `You are an AI assistant specializing in volcanology and hazard monitoring.

  Based on available data, summarize the current volcanic activity and alert status for the real-time monitoring dashboard.

  The summary should be concise, informative, and easy to understand for a general audience.
  The data may include:
    - Detected ash plumes, steam, lava, and other volcanic activity indicators.
    - The current volcanic state (normal, precursor, anomalous activity, eruption).
    - Active alerts and their severity.
    - Any recent changes in activity levels.

  Provide a brief overview of the situation, highlighting any potential risks or areas of concern.
  If no anomalous activity is detected, explicitly state that the volcano is currently stable and within normal parameters.

  Summary:`, // No Handlebars vars since there are no inputs
});

const summarizeDashboardFlow = ai.defineFlow(
  {
    name: 'summarizeDashboardFlow',
    inputSchema: SummarizeDashboardInputSchema,
    outputSchema: SummarizeDashboardOutputSchema,
  },
  async input => {
    const {output} = await summarizeDashboardPrompt(input);
    return output!;
  }
);
