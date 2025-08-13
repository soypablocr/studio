"use client";

import { useState } from "react";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AnalysisPage() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [result, setResult] = useState<DetectVolcanicActivityOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [analysisType, setAnalysisType] = useState<'url' | 'upload'>('url');


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setResult(null);
      setError(null);
      setImageUrl(""); // Clear image url if a file is selected
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setPreviewUrl(dataUri);
        setPhotoDataUri(dataUri);
      };
      reader.readAsDataURL(selectedFile);
    }
  };
  
  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setImageUrl(url);
    setPreviewUrl(url);
    setPhotoDataUri(null); // clear data uri
    setResult(null);
    setError(null);
  }

  const handleAnalysis = async () => {
    if (analysisType === 'url' && !imageUrl) return;
    if (analysisType === 'upload' && !photoDataUri) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
        let dataUri: string;

        if (analysisType === 'url') {
            // To prevent CORS issues, we'll proxy the image fetch through a server-side action or a dedicated API endpoint in a real app.
            // For this prototype, we'll assume the AI can handle public URLs, or we can use a serverless function to fetch and convert.
            // For now, let's just pass the URL and let the AI flow handle it, assuming it's a public URL.
            
            // We need to fetch the image and convert it to a data URI to avoid CORS issues with the AI service.
            // A proxy server would be a better solution in a production environment.
            const response = await fetch(imageUrl);
            if (!response.ok) {
                throw new Error(`Failed to fetch image: ${response.statusText}`);
            }
            const blob = await response.blob();
            dataUri = await new Promise<string>((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.readAsDataURL(blob);
            });
        } else {
            dataUri = photoDataUri!;
        }

      const analysisResult = await detectVolcanicActivity({ 
          photoDataUri: dataUri, 
          historicalContext: "La actividad sísmica reciente ha sido baja. El volcán es conocido por erupciones freáticas con poca advertencia." 
        });

      setResult(analysisResult);
    } catch (e) {
      setError("Ocurrió un error durante el análisis. Por favor, inténtalo de nuevo.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const volcanicStateTranslations: { [key: string]: string } = {
    normal: 'Normal',
    precursor: 'Precursor',
    anomalous_activity: 'Actividad Anómala',
    eruption: 'Erupción'
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Análisis Manual</h1>
        <p className="text-muted-foreground">Sube una imagen o proporciona una URL para detectar actividad volcánica.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Fuente de la Imagen</CardTitle>
             <CardDescription>Sube una imagen o introduce la URL de una imagen pública.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Tabs defaultValue="url" className="w-full" onValueChange={(value) => setAnalysisType(value as 'url' | 'upload')}>
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="url">URL</TabsTrigger>
                    <TabsTrigger value="upload">Subir</TabsTrigger>
                </TabsList>
                <TabsContent value="url" className="mt-4 space-y-2">
                    <Label htmlFor="imageUrl">URL de la Imagen</Label>
                    <Input id="imageUrl" type="text" placeholder="https://..." value={imageUrl} onChange={handleImageUrlChange} />
                </TabsContent>
                <TabsContent value="upload" className="mt-4 space-y-2">
                    <Label htmlFor="fileUpload">Subir Archivo</Label>
                    <Input id="fileUpload" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
                </TabsContent>
            </Tabs>
            
            <div className="flex items-center justify-center overflow-hidden border-2 border-dashed rounded-lg aspect-video border-muted">
              {previewUrl ? (
                <Image src={previewUrl} alt="Vista previa de la imagen" width={500} height={281} className="object-contain w-full h-full" />
              ) : (
                <p className="text-muted-foreground">La vista previa de la imagen aparecerá aquí</p>
              )}
            </div>

            <Button onClick={handleAnalysis} disabled={isLoading || (analysisType === 'url' && !imageUrl) || (analysisType === 'upload' && !photoDataUri)} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analizando...
                </>
              ) : (
                "Ejecutar Análisis"
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resultados del Análisis</CardTitle>
            <CardDescription>Detección y clasificación impulsada por IA.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!result && !isLoading && !error && (
              <div className="py-16 text-center text-muted-foreground">
                <p>Los resultados se mostrarán aquí después del análisis.</p>
              </div>
            )}
            {isLoading && (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            )}
            {result && (
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-semibold">Características Detectadas</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.ashPlume && <Badge variant="destructive">Pluma de Ceniza</Badge>}
                    {result.steamGas && <Badge>Vapor/Gas</Badge>}
                    {result.lavaGlow && <Badge variant="destructive">Brillo de Lava</Badge>}
                    {result.ballisticFragment && <Badge variant="destructive">Fragmento Balístico</Badge>}
                    {!result.ashPlume && !result.steamGas && !result.lavaGlow && !result.ballisticFragment && (
                      <Badge variant="secondary">Sin características significativas</Badge>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Estado Volcánico</h3>
                  <Badge className="text-base capitalize" variant={result.volcanicState === 'normal' ? 'secondary' : 'destructive'}>
                    {volcanicStateTranslations[result.volcanicState] || result.volcanicState}
                  </Badge>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Explicación de la IA</h3>
                  <p className="p-3 text-sm rounded-md bg-muted text-muted-foreground">{result.explanation}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
