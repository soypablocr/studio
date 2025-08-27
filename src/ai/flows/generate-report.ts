
'use server';
/**
 * @fileOverview A flow to generate a PDF report of volcanic activity.
 *
 * - generateReport - A function that returns a summary of volcanic activity.
 */

import {ai} from '@/ai/genkit';
import { GenerateReportInputSchema, GenerateReportOutputSchema, type GenerateReportInput, type GenerateReportOutput } from '@/types';
import { z } from 'zod';


export async function generateReport(input: GenerateReportInput): Promise<GenerateReportOutput> {
  return generateReportFlow(input);
}


const prompt = ai.definePrompt({
    name: 'generateReportPrompt',
    input: {schema: z.object({ activityDataJson: z.string(), language: z.enum(['es', 'en']), volcanoName: z.string().optional() })},
    output: {schema: GenerateReportOutputSchema},
    prompt: `You are a senior volcanologist analyst at a global monitoring center. Your task is to write a brief but comprehensive executive summary of the volcanic activity from the last 24 hours based on the provided data. The report must be written in {{language}}.

The target audience for this report is a government agency, so the tone should be formal, objective, and clear.

{{#if volcanoName}}
The report should focus exclusively on the volcano: **{{volcanoName}}**.
{{else}}
The report should summarize the activity of all volcanoes present in the data.
{{/if}}

Data:
\`\`\`json
{{{activityDataJson}}}
\`\`\`

Instructions:
1.  **Write a "Summary"**: Synthesize the provided data into a single, cohesive paragraph. 
    {{#if volcanoName}}
    Start by stating the focus on "{{volcanoName}}". Then, describe its status based on the data.
    {{else}}
    Start with a general overview of the situation (e.g., "In the last 24 hours, volcanic activity has been generally low, with some exceptions..."). Then, mention the most active volcanoes and describe their status.
    {{/if}}
    Highlight any significant changes or anomalies. Do not just list the data; interpret it.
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
    const {output} = await prompt({
        activityDataJson: JSON.stringify(input.activityData, null, 2),
        language: input.language,
        volcanoName: input.volcanoName,
    });
    return output!;
  }
);
