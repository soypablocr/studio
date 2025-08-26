
'use server';

/**
 * @fileOverview Detects and segments volcanic activity from camera feeds using YOLOv8, incorporating historical context for early warning.
 *
 * - detectVolcanicActivity - A function that analyzes images to detect volcanic activity.
 * - DetectVolcanicActivityInput - The input type for the detectVolcanicActivity function.
 * - DetectVolcanicActivityOutput - The return type for the detectVolcanicActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectVolcanicActivityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a volcano, as a data URI that must include a MIME type and use Base64 encoding. Used for uploaded files. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  historicalContext: z.string().describe('Datos históricos de la actividad volcánica.')
});
export type DetectVolcanicActivityInput = z.infer<typeof DetectVolcanicActivityInputSchema>;

const DetectVolcanicActivityOutputSchema = z.object({
  ashPlume: z.boolean().describe('Si se detecta una pluma de ceniza.'),
  steamGas: z.boolean().describe('Si se detecta vapor o gas.'),
  lavaGlow: z.boolean().describe('Si se detecta brillo de lava o incandescencia.'),
  ballisticFragment: z.boolean().describe('Si se detectan fragmentos balísticos.'),
  volcanicState: z.enum(['normal', 'precursor', 'anomalous_activity', 'eruption']).describe('El estado clasificado del volcán.'),
  explanation: z.string().describe('Explicación de la actividad volcánica detectada en español.')
});
export type DetectVolcanicActivityOutput = z.infer<typeof DetectVolcanicActivityOutputSchema>;

export async function detectVolcanicActivity(input: DetectVolcanicActivityInput): Promise<DetectVolcanicActivityOutput> {
  return detectVolcanicActivityFlow(input);
}

const detectVolcanicActivityPrompt = ai.definePrompt({
  name: 'detectVolcanicActivityPrompt',
  input: {schema: z.object({
    photo: z.string(),
    historicalContext: z.string()
  })},
  output: {schema: DetectVolcanicActivityOutputSchema},
  prompt: `Eres un experto en detección de actividad volcánica. Tu objetivo principal es tener una alta sensibilidad a las señales tempranas de actividad, pero sin confundir fenómenos meteorológicos con actividad volcánica. Responde siempre en español.

    Imagen: {{media url=photo}}
    
    Contexto Histórico: {{{historicalContext}}}

    Basado en la imagen y el contexto histórico, determina si hay una pluma de ceniza, vapor o gas, brillo de lava o fragmentos balísticos. Es crucial que no confundas nubes meteorológicas (cúmulos, estratos, etc.), neblina o bruma con plumas de ceniza o vapor. Una pluma volcánica emana directamente del cráter o de una ventilación activa en el volcán. Las nubes normales suelen tener una distribución y apariencia diferente, y pueden estar a diferentes altitudes o distancias.
    
    Sé muy sensible a cualquier indicio real, por sutil que sea. Sin embargo, si no hay evidencia clara de actividad volcánica emanando del volcán, clasifica el estado como 'normal' y explica por qué las formaciones visibles son probablemente meteorológicas.

    Clasifica el estado volcánico como 'normal', 'precursor', 'anomalous_activity', o 'eruption'. Favorece 'precursor' o 'anomalous_activity' si existe la más mínima duda, pero solo si estás seguro de que no es un fenómeno meteorológico.
    
    Explica tu razonamiento en español, justificando por qué elegiste un estado sobre otro. Si la visibilidad es mala debido al clima (niebla, nubes bajas), menciónalo explícitamente en tu explicación.

    Salida en formato JSON:
    {
      "ashPlume": true/false,
      "steamGas": true/false,
      "lavaGlow": true/false,
      "ballisticFragment": true/false,
      "volcanicState": "normal/precursor/anomalous_activity/eruption",
      "explanation": "explicación de la actividad volcánica detectada en español"
    }`,
});

const detectVolcanicActivityFlow = ai.defineFlow(
  {
    name: 'detectVolcanicActivityFlow',
    inputSchema: DetectVolcanicActivityInputSchema,
    outputSchema: DetectVolcanicActivityOutputSchema,
  },
  async input => {
    const {output} = await detectVolcanicActivityPrompt({
        photo: input.photoDataUri,
        historicalContext: input.historicalContext
    });
    return output!;
  }
);
