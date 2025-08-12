// Summarize the volcanic activity and alert status for the dashboard.

'use server';

/**
 * @fileOverview Summarizes the current volcanic activity and alert status for the real-time monitoring dashboard.
 *
 * - summarizeDashboard - A function that generates a summary of the volcanic activity.
 * - SummarizeDashboardInput - The input type for the summarizeDashboard function (empty object).
 * - SummarizeDashboardOutput - The return type for the summarizeDashboard function (string).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define input schema
const SummarizeDashboardInputSchema = z.object({});
export type SummarizeDashboardInput = z.infer<typeof SummarizeDashboardInputSchema>;

// Define output schema
const SummarizeDashboardOutputSchema = z.object({
  summary: z.string().describe('Un resumen de la actividad volcánica actual y el estado de alerta.'),
});
export type SummarizeDashboardOutput = z.infer<typeof SummarizeDashboardOutputSchema>;

// Exported function to call the flow
export async function summarizeDashboard(input: SummarizeDashboardInput): Promise<SummarizeDashboardOutput> {
  return summarizeDashboardFlow(input);
}

const summarizeDashboardPrompt = ai.definePrompt({
  name: 'summarizeDashboardPrompt',
  input: {schema: SummarizeDashboardInputSchema},
  output: {schema: SummarizeDashboardOutputSchema},
  prompt: `Eres un asistente de IA especializado en vulcanología y monitoreo de peligros.

  Basado en los datos disponibles, resume la actividad volcánica actual y el estado de alerta para el panel de monitoreo en tiempo real.

  El resumen debe ser conciso, informativo y fácil de entender para una audiencia general.
  Los datos pueden incluir:
    - Plumas de ceniza, vapor, lava y otros indicadores de actividad volcánica detectados.
    - El estado volcánico actual (normal, precursor, actividad anómala, erupción).
    - Alertas activas y su gravedad.
    - Cualquier cambio reciente en los niveles de actividad.

  Proporciona una breve descripción de la situación, destacando cualquier riesgo potencial o área de preocupación.
  Si no se detecta actividad anómala, indica explícitamente que el volcán está actualmente estable y dentro de los parámetros normales.

  Resumen:`, // No Handlebars vars since there are no inputs
});

const summarizeDashboardFlow = ai.defineFlow(
  {
    name: 'summarizeDashboardFlow',
    inputSchema: SummarizeDashboardInputSchema,
    outputSchema: SummarizeDashboardOutputSchema,
  },
  async input => {
    const {output} = await summarizeDashboardPrompt(input);
    return output!;
  }
);
