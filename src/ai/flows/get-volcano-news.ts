
'use server';

/**
 * @fileOverview A flow to fetch recent news about a volcano.
 *
 * - getVolcanoNews - A function that returns a list of recent news articles.
 * - GetVolcanoNewsInput - The input type for the getVolcanoNews function.
 * - GetVolcanoNewsOutput - The return type for the getVolcanoNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetVolcanoNewsInputSchema = z.object({
  volcanoName: z.string().describe('The name of the volcano to search news for.'),
});
export type GetVolcanoNewsInput = z.infer<typeof GetVolcanoNewsInputSchema>;

const NewsArticleSchema = z.object({
    title: z.string().describe('The headline of the news article.'),
    source: z.string().describe('The name of the news source (e.g., Reuters, BBC News, a local newspaper).'),
    summary: z.string().describe('A brief summary of the news article.'),
    url: z.string().url().describe('A plausible but fake URL to the news article.'),
    date: z.string().describe('The publication date of the article in the format "YYYY-MM-DD".'),
});

const GetVolcanoNewsOutputSchema = z.object({
  articles: z.array(NewsArticleSchema).describe('A list of recent news articles about the volcano.'),
});
export type GetVolcanoNewsOutput = z.infer<typeof GetVolcanoNewsOutputSchema>;


export async function getVolcanoNews(input: GetVolcanoNewsInput): Promise<GetVolcanoNewsOutput> {
  return getVolcanoNewsFlow(input);
}


const prompt = ai.definePrompt({
    name: 'getVolcanoNewsPrompt',
    input: {schema: GetVolcanoNewsInputSchema},
    output: {schema: GetVolcanoNewsOutputSchema},
    prompt: `You are a news aggregator AI. Your task is to find and summarize the top 3 most recent and relevant news articles about the volcano: {{{volcanoName}}}. The response must be in Spanish.

    Generate realistic but fictional news articles. The articles should reflect plausible events for a volcano, such as increased seismic activity, new gas emissions, tourist warnings, or minor eruptive events. The dates should be from the last year, and can include plausible future dates up to the end of 2025.

    For each article, provide:
    1.  A realistic title/headline in Spanish.
    2.  A plausible Spanish-language news source (e.g., a major news agency from a Spanish-speaking country, a national geological survey, or a local newspaper).
    3.  A concise summary of the article's content in Spanish.
    4.  A fake, but realistic-looking, Spanish-language URL. The URL should look functional and relevant.
    5.  A date within the last year or up to the end of 2025.

    Return the information in the specified JSON format.
    `,
});


const getVolcanoNewsFlow = ai.defineFlow(
  {
    name: 'getVolcanoNewsFlow',
    inputSchema: GetVolcanoNewsInputSchema,
    outputSchema: GetVolcanoNewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
