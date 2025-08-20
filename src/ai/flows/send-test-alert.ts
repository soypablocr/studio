
'use server';
/**
 * @fileOverview A flow to send a test alert email.
 *
 * - sendTestAlert - A function that simulates sending a test alert email.
 * - SendTestAlertInput - The input type for the sendTestAlert function.
 * - SendTestAlertOutput - The return type for the sendTestAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SendTestAlertInputSchema = z.object({
  email: z.string().email().describe('The email address to send the test alert to.'),
});
export type SendTestAlertInput = z.infer<typeof SendTestAlertInputSchema>;

const SendTestAlertOutputSchema = z.object({
  message: z.string().describe('A confirmation message indicating the result of the action.'),
});
export type SendTestAlertOutput = z.infer<typeof SendTestAlertOutputSchema>;

export async function sendTestAlert(input: SendTestAlertInput): Promise<SendTestAlertOutput> {
  return sendTestAlertFlow(input);
}

const sendTestAlertFlow = ai.defineFlow(
  {
    name: 'sendTestAlertFlow',
    inputSchema: SendTestAlertInputSchema,
    outputSchema: SendTestAlertOutputSchema,
  },
  async (input) => {
    console.log(`Simulating sending test alert to: ${input.email}`);
    // In a real application, you would integrate an email sending service here.
    // For example, using a library like Nodemailer or an API service like SendGrid.
    return {
      message: `Se ha enviado una alerta de prueba a ${input.email}.`,
    };
  }
);
