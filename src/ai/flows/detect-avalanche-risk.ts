
'use server';
/**
 * @fileOverview Detects avalanche risk on volcanoes using image analysis and contextual data.
 *
 * - detectAvalancheRisk - A function that assesses avalanche risk.
 * - DetectAvalancheRiskInput - The input type for the detectAvalancheRisk function.
 * - DetectAvalancheRiskOutput - The return type for the detectAvalancheRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAvalancheRiskInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a volcano, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  volcanoName: z.string().describe('The name of the volcano being analyzed.'),
  historicalContext: z.string().describe('Historical context of the volcano, including typical snowpack and known avalanche paths.'),
});
export type DetectAvalancheRiskInput = z.infer<typeof DetectAvalancheRiskInputSchema>;

const DetectAvalancheRiskOutputSchema = z.object({
  riskLevel: z.enum(['Bajo', 'Moderado', 'Considerable', 'Alto']).describe('The assessed avalanche risk level.'),
  explanation: z.string().describe('A detailed explanation of the risk assessment in Spanish.'),
  confidence: z.number().min(0).max(1).describe('The confidence level of the assessment, from 0 to 1.'),
});
export type DetectAvalancheRiskOutput = z.infer<typeof DetectAvalancheRiskOutputSchema>;

export async function detectAvalancheRisk(input: DetectAvalancheRiskInput): Promise<DetectAvalancheRiskOutput> {
  return detectAvalancheRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectAvalancheRiskPrompt',
  input: {schema: DetectAvalancheRiskInputSchema},
  output: {schema: DetectAvalancheRiskOutputSchema},
  prompt: `Eres un experto en seguridad de nieve y avalanchas con especialización en terreno volcánico. Tu tarea es evaluar el riesgo de avalancha para el {{volcanoName}} basándote en la imagen proporcionada y el contexto histórico.

Tu análisis debe ser extremadamente cauteloso. Prioriza la seguridad sobre todo lo demás. Si existe alguna duda, inclínate por un nivel de riesgo más alto.

Contexto del Volcán:
- Nombre: {{{volcanoName}}}
- Historial y Terreno: {{{historicalContext}}}

Imagen para Análisis:
{{media url=photoDataUri}}

Factores a considerar para tu evaluación:
1.  **Cobertura de Nieve:** ¿Hay una capa de nieve significativa y reciente? Busca nieve fresca y no consolidada.
2.  **Signos de Inestabilidad:** ¿Puedes identificar grietas en la nieve, avalanchas recientes (incluso pequeñas) o cornisas de nieve sobrecargadas?
3.  **Terreno:** Basado en la imagen, evalúa la pendiente de las laderas. Las pendientes entre 30 y 45 grados son las más propensas a avalanchas.
4.  **Temperatura (Inferido):** ¿La apariencia de la nieve (húmeda, seca) sugiere un calentamiento reciente que podría debilitar la capa de nieve?
5.  **Contexto Histórico:** Usa la información proporcionada para entender las zonas de avalancha conocidas y el comportamiento típico de la nieve en este volcán.

Después de tu análisis, proporciona el nivel de riesgo y una explicación detallada.

Niveles de Riesgo:
- **Bajo:** Condiciones generalmente seguras. Nieve estable.
- **Moderado:** Mayor inestabilidad en laderas específicas. Se requiere precaución.
- **Considerable:** Inestabilidad peligrosa. Las avalanchas naturales son posibles y las desencadenadas por humanos son probables.
- **Alto:** Inestabilidad muy peligrosa. Las avalanchas naturales son probables; las desencadenadas por humanos son casi seguras.

Proporciona tu respuesta en formato JSON.
`,
});

const detectAvalancheRiskFlow = ai.defineFlow(
  {
    name: 'detectAvalancheRiskFlow',
    inputSchema: DetectAvalancheRiskInputSchema,
    outputSchema: DetectAvalancheRiskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
