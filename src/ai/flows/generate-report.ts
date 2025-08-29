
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


const summaryPrompt = ai.definePrompt({
    name: 'generateReportSummaryPrompt',
    input: {schema: z.object({ activityDataJson: z.string(), language: z.enum(['es', 'en']), volcanoName: z.string().optional() })},
    prompt: `You are a senior volcanologist analyst. Your task is to write a brief but comprehensive executive summary of volcanic activity from the last 24 hours based on the provided data. The report must be written in {{language}}. The tone should be formal and objective.

Synthesize the provided data into a single, cohesive paragraph.
{{#if volcanoName}}
- Start by stating the focus on "{{volcanoName}}". Describe its status based on the data.
{{else}}
- Start with a general overview. Mention the most active volcanoes and their status.
{{/if}}
- Highlight any significant changes or anomalies. Interpret the data, do not just list it.

**Data:**
\`\`\`json
{{{activityDataJson}}}
\`\`\`
`,
});

const recommendationsPrompt = ai.definePrompt({
    name: 'generateReportRecommendationsPrompt',
    input: {schema: z.object({ summary: z.string(), language: z.enum(['es', 'en']) })},
    prompt: `Based on the following summary of volcanic activity, provide a short paragraph with general safety recommendations (e.g., stay informed, respect exclusion zones). The recommendations must be written in {{language}}.

**Summary:**
{{{summary}}}
`,
});


const generateReportFlow = ai.defineFlow(
  {
    name: 'generateReportFlow',
    inputSchema: GenerateReportInputSchema,
    outputSchema: GenerateReportOutputSchema,
  },
  async input => {
    const activityDataJson = JSON.stringify(input.activityData, null, 2);

    const summaryResponse = await summaryPrompt({
        activityDataJson,
        language: input.language,
        volcanoName: input.volcanoName,
    });
    
    const summary = summaryResponse.text;

    const recommendationsResponse = await recommendationsPrompt({
        summary,
        language: input.language,
    });
    
    const recommendations = recommendationsResponse.text;

    return {
        summary,
        recommendations,
    };
  }
);
