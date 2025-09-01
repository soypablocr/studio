
'use server';
/**
 * @fileOverview A flow to send a test alert email using SendGrid.
 *
 * - sendTestAlert - A function that sends a test alert email.
 * - SendTestAlertInput - The input type for the sendTestAlert function.
 * - SendTestAlertOutput - The return type for the sendTestAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import sgMail from '@sendgrid/mail';

const SendTestAlertInputSchema = z.object({
  emails: z.array(z.string().email()).describe('The email addresses to send the test alert to.'),
  isSuspended: z.boolean().optional().describe('Whether notifications are currently suspended.')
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
    if (input.isSuspended) {
        const message = "Las notificaciones están suspendidas. No se envió ninguna alerta de prueba.";
        console.log(message);
        return { message: message };
    }

    const apiKey = process.env.SENDGRID_API_KEY;
    const fromEmail = process.env.SENDGRID_FROM_EMAIL;

    if (!apiKey || !fromEmail || apiKey === "YOUR_API_KEY_HERE" || fromEmail === "your.verified.email@example.com") {
        const warningMessage = "La variable de entorno SENDGRID_API_KEY o SENDGRID_FROM_EMAIL no está configurada correctamente. Se omitirá el envío del correo de prueba.";
        console.warn(warningMessage);
        return { message: warningMessage };
    }

    if (input.emails.length === 0) {
        return { message: "No hay correos para enviar la alerta de prueba." };
    }


    sgMail.setApiKey(apiKey);

    const msg = {
      to: input.emails,
      from: fromEmail, // Debe ser una dirección de correo verificada en tu cuenta de SendGrid
      subject: 'Alerta de Prueba - Volcano IA',
      text: 'Esta es una alerta de prueba de tu sistema Volcano IA. ¡La configuración de correo funciona!',
      html: '<strong>Esta es una alerta de prueba de tu sistema Volcano IA.</strong><p>¡La configuración de correo funciona!</p>',
    };

    try {
      await sgMail.send(msg);
      return {
        message: `Se ha enviado una alerta de prueba a ${input.emails.join(', ')}.`,
      };
    } catch (error: any) {
        console.error('Error al enviar correo con SendGrid:', error.toString());
        if (error.response) {
            console.error('Detalles del error de SendGrid:', error.response.body);
        }
        throw new Error(`Error al enviar el correo de prueba. ${error.response?.body?.errors[0]?.message || 'Revisa la consola del servidor para más detalles.'}`);
    }
  }
);
