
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
  photoUrl: z.string().optional().describe(
    "A URL of a photo of a volcano. This is used when analyzing an image from a URL."
  ),
  photoDataUri: z
    .string()
    .optional()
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
  prompt: `Eres un experto en detección de actividad volcánica. Analiza la imagen y el contexto histórico para detectar actividad volcánica. Responde siempre en español.

    Imagen: {{media url=photo}}
    
    Contexto Histórico: {{{historicalContext}}}

    Basado en la imagen y el contexto histórico, determina si hay una pluma de ceniza, vapor o gas, brillo de lava o fragmentos balísticos. También clasifica el estado volcánico como normal, precursor, actividad anómala o erupción.
    Explica tu razonamiento en español.

    Considera que el objetivo principal es tener una alta sensibilidad a las señales, incluso si eso significa falsas alarmas ocasionales.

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
    if (!input.photoUrl && !input.photoDataUri) {
        throw new Error("Se debe proporcionar photoUrl o photoDataUri.");
    }
    
    const photo = input.photoUrl ?? input.photoDataUri!;

    const {output} = await detectVolcanicActivityPrompt({
        photo,
        historicalContext: input.historicalContext
    });
    return output!;
  }
);
