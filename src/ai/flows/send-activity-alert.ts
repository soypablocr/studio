
'use server';
/**
 * @fileOverview A flow to send a volcanic activity alert email using SendGrid.
 *
 * - sendActivityAlert - A function that sends an activity alert email.
 * - SendActivityAlertInput - The input type for the sendActivityAlert function.
 * - SendActivityAlertOutput - The return type for the sendActivityAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import sgMail from '@sendgrid/mail';

const SendActivityAlertInputSchema = z.object({
  emails: z.array(z.string().email()).describe('The email addresses to send the alert to.'),
  volcanoName: z.string().describe('The name of the volcano.'),
  activityState: z.string().describe('The detected volcanic state or risk level.'),
  mapLink: z.string().describe("The URL to the volcano's location on a map."),
  videoLink: z.string().describe('The URL to the live video feed of the volcano.'),
  confidence: z.number().optional().describe('The confidence level of the analysis (0-1).'),
  explanation: z.string().optional().describe('The AI-generated explanation for the state.'),
  emergencyNumbers: z.array(z.string()).optional().describe('A list of emergency contact numbers for the region.'),
  isSuspended: z.boolean().optional().describe('Whether notifications are currently suspended.')
});
export type SendActivityAlertInput = z.infer<typeof SendActivityAlertInputSchema>;

const SendActivityAlertOutputSchema = z.object({
  message: z.string().describe('A confirmation message indicating the result of the action.'),
});
export type SendActivityAlertOutput = z.infer<typeof SendActivityAlertOutputSchema>;

export async function sendActivityAlert(input: SendActivityAlertInput): Promise<SendActivityAlertOutput> {
  return sendActivityAlertFlow(input);
}

const sendActivityAlertFlow = ai.defineFlow(
  {
    name: 'sendActivityAlertFlow',
    inputSchema: SendActivityAlertInputSchema,
    outputSchema: SendActivityAlertOutputSchema,
  },
  async (input) => {

    if (input.isSuspended) {
        const message = "Las notificaciones están suspendidas. No se envió ninguna alerta.";
        console.log(message);
        return { message: message };
    }

    const apiKey = process.env.SENDGRID_API_KEY;
    const fromEmail = process.env.SENDGRID_FROM_EMAIL;

    if (!apiKey || !fromEmail || apiKey === "YOUR_API_KEY_HERE" || fromEmail === "your.verified.email@example.com") {
      const warningMessage = "SendGrid API key or sender email not configured. Skipping email alert.";
      console.warn(warningMessage);
      return { message: warningMessage };
    }
    
    if (input.emails.length === 0) {
        return { message: "No hay correos para enviar la alerta." };
    }

    sgMail.setApiKey(apiKey);

    const subject = `Alerta de Actividad: ${input.volcanoName} - Estado: ${input.activityState}`;
    
    // Build a more detailed email body
    let html = `
      <h1>Alerta de Actividad Volcánica / Avalancha</h1>
      <p>Se ha detectado un nuevo estado de actividad para el <strong>${input.volcanoName}</strong>.</p>
      <ul>
        <li><strong>Volcán:</strong> ${input.volcanoName}</li>
        <li><strong>Estado/Riesgo Detectado:</strong> ${input.activityState}</li>
      </ul>`;

    if (input.confidence !== undefined) {
      html += `
      <p><strong>Nivel de Confianza del Análisis:</strong> ${Math.round(input.confidence * 100)}%</p>
      `;
    }

    if (input.explanation) {
      html += `
      <h2>Resumen de la IA:</h2>
      <p style="background-color:#f3f4f6; border-left: 4px solid #ccc; padding: 10px; margin: 10px 0;">
        ${input.explanation}
      </p>
      `;
    }
    
    html += `
      <h2>Recursos:</h2>
      <ul>
        <li><a href="${input.mapLink}">Ver ubicación en Google Earth (3D)</a></li>
        <li><a href="${input.videoLink}">Ver cámara en vivo</a></li>
      </ul>`;
      
    if (input.emergencyNumbers && input.emergencyNumbers.length > 0) {
        html += `
            <h2>Números de Emergencia (${input.volcanoName}):</h2>
            <p>${input.emergencyNumbers.join(' / ')}</p>
        `;
    }

    html += `
      <p>Por favor, mantente informado a través de los canales oficiales.</p>
      <p><em>Este es un correo generado automáticamente por Volcano IA.</em></p>
    `;

    const msg = {
      to: input.emails,
      from: fromEmail,
      subject: subject,
      html: html,
      text: html.replace(/<[^>]*>?/gm, ''), // Simple text version
    };

    try {
      await sgMail.send(msg);
      const successMessage = `Alerta de actividad para ${input.volcanoName} enviada a ${input.emails.join(', ')}.`;
      console.log(successMessage);
      return {
        message: successMessage,
      };
    } catch (error: any) {
        console.error('Error al enviar correo con SendGrid:', error.toString());
        if (error.response) {
            console.error('Detalles del error de SendGrid:', error.response.body);
        }
        throw new Error(`Error al enviar el correo de actividad. ${error.response?.body?.errors[0]?.message || 'Revisa la consola del servidor para más detalles.'}`);
    }
  }
);
