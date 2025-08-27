
'use server';
/**
 * @fileOverview A flow to generate a PDF report of volcanic activity.
 *
 * - generateReport - A function that returns a summary of volcanic activity.
 * - GenerateReportInput - The input type for the generateReport function.
 * - GenerateReportOutput - The return type for the generateReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ActivityDataSchema = z.object({
  volcanoName: z.string(),
  state: z.string(),
  explanation: z.string(),
  timestamp: z.string(),
});

export const GenerateReportInputSchema = z.object({
  activityData: z.array(ActivityDataSchema).describe('An array of volcanic activity data from the last 24 hours.'),
  language: z.enum(['es', 'en']).describe('The language for the report.'),
});
export type GenerateReportInput = z.infer<typeof GenerateReportInputSchema>;


export const GenerateReportOutputSchema = z.object({
    summary: z.string().describe('A comprehensive summary of the volcanic activity over the last 24 hours, written in the specified language.'),
    recommendations: z.string().describe('A short paragraph with general safety recommendations, written in the specified language.'),
});
export type GenerateReportOutput = z.infer<typeof GenerateReportOutputSchema>;


export async function generateReport(input: GenerateReportInput): Promise<GenerateReportOutput> {
  return generateReportFlow(input);
}


const prompt = ai.definePrompt({
    name: 'generateReportPrompt',
    input: {schema: GenerateReportInputSchema},
    output: {schema: GenerateReportOutputSchema},
    prompt: `You are a senior volcanologist analyst at a global monitoring center. Your task is to write a brief but comprehensive executive summary of the volcanic activity from the last 24 hours based on the provided data. The report must be written in {{language}}.

The target audience for this report is a government agency, so the tone should be formal, objective, and clear.

Data:
\`\`\`json
{{{JSON.stringify activityData}}}
\`\`\`

Instructions:
1.  **Write a "Summary"**: Synthesize the provided data into a single, cohesive paragraph. Start with a general overview of the situation (e.g., "In the last 24 hours, volcanic activity has been generally low, with some exceptions..."). Then, mention the most active volcanoes and describe their status. Highlight any significant changes or anomalies. Do not just list the data; interpret it.
2.  **Write "Recommendations"**: Based on the summary, provide a short paragraph with general safety recommendations. For example, recommend that the public stay informed through official channels and respect any exclusion zones.

Your entire response must be in {{language}}.
`,
});


const generateReportFlow = ai.defineFlow(
  {
    name: 'generateReportFlow',
    inputSchema: GenerateReportInputSchema,
    outputSchema: GenerateReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
