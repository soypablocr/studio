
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
**Basándote únicamente en la evidencia visual de la imagen proporcionada**, realiza las siguientes evaluaciones:

**Parte 1: Análisis de Actividad Volcánica**
1.  **Diferenciación de Pluma vs. Nube:** Tu tarea más crítica es distinguir inequívocamente una pluma volcánica de una nube meteorológica. No debes confundirlas.
    *   **Origen:** Una pluma volcánica emana directamente de un cráter o fisura activa en el volcán. Su punto de origen debe ser claramente visible en la estructura volcánica. Las nubes meteorológicas, por otro lado, existen en la atmósfera y no tienen un punto de origen en el volcán.
    *   **Forma y Comportamiento:** Las plumas volcánicas a menudo tienen una forma columnar o ascendente cerca de la fuente y luego se dispersan horizontalmente con el viento. Las nubes suelen tener formas más difusas, estratificadas o irregulares (como cúmulos) y no muestran una conexión directa y continua con el cráter.
    *   **Color y Opacidad:** Las plumas de ceniza son típicamente de color gris, marrón o negro y son opacas, bloqueando la luz. El vapor de agua (gas) puede ser blanco, pero a menudo parece más denso y concentrado en su origen que una nube normal. Las nubes meteorológicas son generalmente blancas o gris claro y más translúcidas.
2.  **Análisis de Incandescencia:** Busca un brillo rojizo/anaranjado inequívoco cerca del cráter o en sus flancos, indicativo de lava. Este brillo debe ser distinguible de la iluminación artificial o la luz solar.
3.  **Clasificación Volcánica:** Basado en la evidencia visual, clasifica el estado volcánico ('normal', 'precursor', 'anomalous_activity', 'eruption'). Sé extremadamente conservador. Si no hay evidencia **visual clara e inequívoca** de actividad (especialmente después de descartar nubes), clasifica como 'normal' y establece los indicadores booleanos (ashPlume, lavaGlow, etc.) en \`false\`. Solo usa estados elevados si la evidencia es fuerte.

**Parte 2: Análisis de Riesgo de Avalancha**
1.  **Cobertura de Nieve:** Evalúa si hay nieve reciente no consolidada visible en las laderas.
2.  **Signos de Inestabilidad:** Busca grietas de avalancha, cornisas de nieve sobrecargadas o evidencia de avalanchas recientes.
3.  **Terreno:** Evalúa la pendiente de las laderas en la imagen (las pendientes entre 30-45 grados son las más peligrosas).
4.  **Clasificación de Riesgo:** Basado en tu análisis visual, clasifica el riesgo de avalancha ('Bajo', 'Moderado', 'Considerable', 'Alto'). Prioriza la seguridad; en caso de duda, elige un nivel de riesgo más alto.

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
