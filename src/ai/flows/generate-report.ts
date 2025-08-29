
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
    prompt: `You are a senior volcanologist analyst. Your task is to write a brief but comprehensive executive report on volcanic activity from the last 24 hours based on the provided data. The report must be written in {{language}}. The tone should be formal and objective.

**Chain of Thought:**

**Step 1: Write the Summary**
- Synthesize the provided data into a single, cohesive paragraph.
{{#if volcanoName}}
- Start by stating the focus on "{{volcanoName}}". Describe its status based on the data.
{{else}}
- Start with a general overview. Mention the most active volcanoes and their status.
{{/if}}
- Highlight any significant changes or anomalies. Interpret the data, do not just list it.

**Step 2: Write the Recommendations**
- Based on the summary, provide a short paragraph with general safety recommendations (e.g., stay informed, respect exclusion zones).

**Final Instruction:**
Provide your response as a single, valid JSON object containing the "summary" and "recommendations" keys.

**Data:**
\`\`\`json
{{{activityDataJson}}}
\`\`\`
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
