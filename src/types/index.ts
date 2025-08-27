import { z } from 'zod';

const ActivityDataSchema = z.object({
  volcanoName: z.string(),
  state: z.string(),
  explanation: z.string(),
  timestamp: z.string(),
});

export const GenerateReportInputSchema = z.object({
  activityData: z.array(ActivityDataSchema).describe('An array of volcanic activity data from the last 24 hours.'),
  language: z.enum(['es', 'en']).describe('The language for the report.'),
  volcanoName: z.string().optional().describe('The name of a specific volcano to focus the report on.'),
});
export type GenerateReportInput = z.infer<typeof GenerateReportInputSchema>;


export const GenerateReportOutputSchema = z.object({
    summary: z.string().describe('A comprehensive summary of the volcanic activity over the last 24 hours, written in the specified language.'),
    recommendations: z.string().describe('A short paragraph with general safety recommendations, written in the specified language.'),
});
export type GenerateReportOutput = z.infer<typeof GenerateReportOutputSchema>;
