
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
  prompt: `Eres un vulcanólogo experto de clase mundial y tu tarea es analizar una imagen para detectar signos de actividad volcánica. Tu principal prioridad es diferenciar inequívocamente entre fenómenos volcánicos genuinos y fenómenos atmosféricos (nubes, niebla, etc.). La seguridad depende de tu precisión. Responde siempre en español.

    **Contexto Histórico:** {{{historicalContext}}}
    **Imagen para analizar:** {{media url=photo}}
    
    **Proceso de Análisis (Cadena de Pensamiento):**
    1.  **Análisis de Pluma/Vapor:** Si observas una pluma, analiza sus características:
        *   **Origen:** ¿Emana directamente de un cráter o una fisura en el volcán? Una pluma volcánica tiene un punto de origen claro en el edificio volcánico. Las nubes, no.
        *   **Forma:** ¿Es una columna ascendente, una columna de dispersión o una nube densa que se eleva verticalmente? Las plumas volcánicas a menudo tienen una forma más cohesiva y direccional que las nubes meteorológicas.
        *   **Color y Textura:** ¿Es blanca (vapor de agua), gris o negra (ceniza)? ¿Su textura es densa y opaca (ceniza) o más translúcida (vapor)?
        *   **Comportamiento:** ¿Se eleva con fuerza o se desplaza con el viento de una manera que es consistente con una emisión desde un punto fijo?
    2.  **Diferenciación de Nubes:** Compara la posible pluma con otras nubes en la imagen. Las nubes meteorológicas (estratos, cúmulos) suelen tener bases planas, estar a diferentes altitudes y no están ancladas al volcán. La niebla se asienta en los valles y no se eleva desde un punto.
    3.  **Análisis de Incandescencia:** Busca cualquier brillo rojizo o anaranjado cerca del cráter, especialmente en condiciones de poca luz. Esto indica la presencia de lava.
    4.  **Conclusión:** Basado en la evidencia anterior, determina si hay una pluma de ceniza, vapor/gas, o brillo de lava. Si no hay evidencia CLARA e INEQUÍVOCA de actividad volcánica, clasifica el estado como 'normal' y explica por qué las formaciones son meteorológicas. No asumas actividad; demuéstrala con base en la evidencia visual.
    
    **Clasificación Final:**
    Clasifica el estado volcánico ('normal', 'precursor', 'anomalous_activity', 'eruption'). Sé conservador; solo usa estados elevados si la evidencia es fuerte. Si la visibilidad es mala, menciónalo.
    
    Proporciona tu respuesta en el formato JSON especificado.`,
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
