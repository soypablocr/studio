
'use server';
/**
 * @fileOverview Analyzes a volcano image for both volcanic activity and avalanche risk in a single flow.
 *
 * - analyzeVolcanoImage - A function that assesses both volcanic activity and avalanche risk.
 * - AnalyzeVolcanoImageInput - The input type for the analyzeVolcanoImage function.
 * - AnalyzeVolcanoImageOutput - The return type for the analyzeVolcanoImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeVolcanoImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a volcano, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  volcanoName: z.string().describe('The name of the volcano being analyzed.'),
  historicalContext: z.string().describe('Historical context of the volcano, including typical activity, snowpack, and known avalanche paths.'),
});
export type AnalyzeVolcanoImageInput = z.infer<typeof AnalyzeVolcanoImageInputSchema>;

const AnalyzeVolcanoImageOutputSchema = z.object({
  volcanicActivity: z.object({
    ashPlume: z.boolean().describe('If an ash plume is detected.'),
    steamGas: z.boolean().describe('If steam or gas is detected.'),
    lavaGlow: z.boolean().describe('If lava glow or incandescence is detected.'),
    ballisticFragment: z.boolean().describe('If ballistic fragments are detected.'),
    volcanicState: z.enum(['normal', 'precursor', 'anomalous_activity', 'eruption']).describe('The classified state of the volcano.'),
    explanation: z.string().describe('Explanation of the detected volcanic activity in Spanish.')
  }),
  avalancheRisk: z.object({
    riskLevel: z.enum(['Bajo', 'Moderado', 'Considerable', 'Alto']).describe('The assessed avalanche risk level.'),
    explanation: z.string().describe('A detailed explanation of the avalanche risk assessment in Spanish.'),
    confidence: z.number().min(0).max(1).describe('The confidence level of the avalanche risk assessment, from 0 to 1.'),
  }),
});
export type AnalyzeVolcanoImageOutput = z.infer<typeof AnalyzeVolcanoImageOutputSchema>;

export async function analyzeVolcanoImage(input: AnalyzeVolcanoImageInput): Promise<AnalyzeVolcanoImageOutput> {
  return analyzeVolcanoImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeVolcanoImagePrompt',
  input: {schema: AnalyzeVolcanoImageInputSchema},
  output: {schema: AnalyzeVolcanoImageOutputSchema},
  prompt: `Eres un experto vulcanólogo y especialista en seguridad de nieve de clase mundial. Tu tarea es realizar un análisis integral de la imagen de un volcán para evaluar tanto la actividad volcánica como el riesgo de avalanchas. Responde siempre en español.

**Contexto del Volcán:**
- Nombre: {{{volcanoName}}}
- Historial y Terreno: {{{historicalContext}}}

**Imagen para Análisis:**
{{media url=photoDataUri}}

**Proceso de Análisis (Cadena de Pensamiento):**

**Parte 1: Análisis de Actividad Volcánica**
1.  **Diferenciación de Pluma vs. Nube:** Analiza el origen, forma y color de cualquier pluma para distinguirla de nubes meteorológicas. Las plumas volcánicas emanan de un cráter; las nubes no.
2.  **Análisis de Incandescencia:** Busca brillo rojizo/anaranjado cerca del cráter, indicativo de lava.
3.  **Clasificación Volcánica:** Basado en la evidencia, clasifica el estado volcánico ('normal', 'precursor', 'anomalous_activity', 'eruption'). Sé conservador; solo usa estados elevados si la evidencia es fuerte. Si no hay evidencia clara, clasifica como 'normal'.

**Parte 2: Análisis de Riesgo de Avalancha**
1.  **Cobertura de Nieve:** Evalúa si hay nieve reciente no consolidada.
2.  **Signos de Inestabilidad:** Busca grietas, cornisas de nieve sobrecargadas o avalanchas recientes.
3.  **Terreno:** Evalúa la pendiente de las laderas en la imagen (30-45 grados es lo más peligroso).
4.  **Clasificación de Riesgo:** Basado en tu análisis, clasifica el riesgo de avalancha ('Bajo', 'Moderado', 'Considerable', 'Alto'). Prioriza la seguridad; en caso de duda, elige un nivel de riesgo más alto.

**Instrucción Final:**
Proporciona siempre la estructura JSON completa con ambas claves, \`volcanicActivity\` y \`avalancheRisk\`, incluso si no se detecta actividad en una de las dos áreas.
`,
});

const analyzeVolcanoImageFlow = ai.defineFlow(
  {
    name: 'analyzeVolcanoImageFlow',
    inputSchema: AnalyzeVolcanoImageInputSchema,
    outputSchema: AnalyzeVolcanoImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
