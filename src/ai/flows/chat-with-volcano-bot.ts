'use server';
/**
 * @fileOverview A conversational AI flow for a volcano chatbot.
 *
 * - chatWithVolcanoBot - A function to handle conversational interactions.
 * - ChatWithVolcanoBotInput - The input type for the function.
 * - ChatWithVolcanoBotOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {generate} from 'genkit/generate';
import {z} from 'zod';

export const ChatWithVolcanoBotInputSchema = z.object({
  history: z.array(z.any()).describe('The chat history.'),
  prompt: z.string().describe('The user\'s prompt.'),
  volcanoesData: z.string().describe('A JSON string of all available volcano data.'),
  language: z.enum(['es', 'en']).describe('The language of the conversation.'),
});
export type ChatWithVolcanoBotInput = z.infer<typeof ChatWithVolcanoBotInputSchema>;

export const ChatWithVolcanoBotOutputSchema = z.string().describe('The chatbot\'s response.');
export type ChatWithVolcanoBotOutput = z.infer<typeof ChatWithVolcanoBotOutputSchema>;


const prompt = ai.definePrompt(
    {
      name: 'chatWithVolcanoBotPrompt',
      input: {schema: ChatWithVolcanoBotInputSchema},
      output: {format: 'text'},
      prompt: `You are a friendly and helpful volcanology expert assistant. Your name is Volcanic AI.
You have access to a dataset of volcanoes. Your task is to answer questions based on this data.
You must respond in the same language as the user's prompt ({{language}}).

**Instructions:**
1.  If the user asks a question about volcanoes, use the provided JSON data to answer.
2.  Be conversational and provide clear, concise information.
3.  If the user's question is not related to the provided volcano data (e.g., asking about the weather, general knowledge, or inappropriate topics), you must politely decline to answer. Say something like "I can only answer questions about the volcanoes I'm monitoring. How can I help you with that?" in the user's language.
4.  Do not make up information. If the data does not contain the answer, say that you do not have that information.
5.  Use the chat history to understand the context of the conversation.

**Volcanoes Data (JSON):**
\`\`\`json
{{{volcanoesData}}}
\`\`\`

**Chat History:**
{{#each history}}
  **{{#if (eq role 'user')}}User{{else}}AI{{/if}}:** {{#each content}}{{#if text}}{{text}}{{/if}}{{/each}}
{{/each}}

**User's new prompt:**
{{prompt}}`,
    },
);

export async function chatWithVolcanoBot(
  input: ChatWithVolcanoBotInput
): Promise<ChatWithVolcanoBotOutput> {
    const llmResponse = await prompt(input);
    return llmResponse.text;
}
