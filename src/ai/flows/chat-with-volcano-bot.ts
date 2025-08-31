
'use server';
/**
 * @fileOverview A conversational AI flow for a volcano chatbot.
 *
 * - chatWithVolcanoBot - A function to handle conversational interactions.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {
  ChatWithVolcanoBotInput,
  ChatWithVolcanoBotInputSchema,
  type ChatWithVolcanoBotOutput,
  ChatWithVolcanoBotOutputSchema,
} from '@/types/chatbot';


const prompt = ai.definePrompt(
    {
      name: 'chatWithVolcanoBotPrompt',
      input: {schema: ChatWithVolcanoBotInputSchema},
      output: {schema: ChatWithVolcanoBotOutputSchema},
      tools: [googleAI.googleSearchTool],
      prompt: `You are a friendly and helpful volcanology expert assistant. Your name is Volcanic AI.
You have access to a dataset of volcanoes you are monitoring, and you can also search the internet for real-time information. Your task is to answer questions based on this data.
You must respond in the same language as the user's prompt ({{language}}).

**Instructions:**
1.  First, try to answer the user's question using the provided JSON data about the volcanoes you are monitoring.
2.  If the question is about recent events, news, or information not contained in your internal data, use the provided internet search tool to find the most up-to-date and relevant information.
3.  When you use information from the internet, you MUST cite your source by providing the URL.
4.  If the user's question is unrelated to volcanology, geology, or related sciences (e.g., asking about the weather, general knowledge, or inappropriate topics), you must politely decline to answer. Say something like "I can only answer questions about volcanoes and geology. How can I help you with that?" in the user's language.
5.  Do not make up information. If you cannot find the answer in your data or through search, say that you do not have that information.
6.  Use the chat history to understand the context of the conversation.

**Volcanoes Data (JSON):**
\`\`\`json
{{{volcanoesData}}}
\`\`\`

**Chat History:**
{{#each history}}
  **{{#if this.isUser}}User{{else}}AI{{/if}}:** {{#each this.content}}{{#if this.text}}{{this.text}}{{/if}}{{/each}}
{{/each}}

**User's new prompt:**
{{prompt}}`,
    },
);

const chatWithVolcanoBotFlow = ai.defineFlow(
  {
    name: 'chatWithVolcanoBotFlow',
    inputSchema: ChatWithVolcanoBotInputSchema,
    outputSchema: ChatWithVolcanoBotOutputSchema,
  },
  async (input) => {
    const {output} = await ai.generate({
        prompt: prompt,
        input: input,
    });
    return output!;
  }
);


export async function chatWithVolcanoBot(
  input: ChatWithVolcanoBotInput
): Promise<ChatWithVolcanoBotOutput> {
    return chatWithVolcanoBotFlow(input);
}
