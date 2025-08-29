import { z } from 'zod';

export const ChatWithVolcanoBotInputSchema = z.object({
  history: z.array(z.any()).describe('The chat history.'),
  prompt: z.string().describe("The user's prompt."),
  volcanoesData: z
    .string()
    .describe('A JSON string of all available volcano data.'),
  language: z.enum(['es', 'en']).describe('The language of the conversation.'),
});
export type ChatWithVolcanoBotInput = z.infer<
  typeof ChatWithVolcanoBotInputSchema
>;

export const ChatWithVolcanoBotOutputSchema = z
  .string()
  .describe("The chatbot's response.");
export type ChatWithVolcanoBotOutput = z.infer<
  typeof ChatWithVolcanoBotOutputSchema
>;

export interface Message {
  role: 'user' | 'model';
  content: { text: string }[];
}
