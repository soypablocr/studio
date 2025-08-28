
"use client";

import { useState } from "react";
import { analyzeVolcanoImage, type AnalyzeVolcanoImageOutput } from "@/ai/flows/analyze-volcano-image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getImageDataUri } from "@/app/actions";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

export default function AnalysisPage() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [result, setResult] = useState<AnalyzeVolcanoImageOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [analysisType, setAnalysisType] = useState<'url' | 'upload'>('url');
  const { language } = useLanguage();
  const t = translations[language].analysis;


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
    setPreviewUrl(url); // Show preview immediately
    setPhotoDataUri(null); // clear data uri
    setResult(null);
    setError(null);
  }

  const handleAnalysis = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      let dataUriToAnalyze: string | null = photoDataUri;

      if (analysisType === 'url' && imageUrl) {
        dataUriToAnalyze = await getImageDataUri(imageUrl);
      }
      
      if (!dataUriToAnalyze) {
        throw new Error(t.error.noImage);
      }
      
      const analysisResult = await analyzeVolcanoImage({
          photoDataUri: dataUriToAnalyze,
          volcanoName: "Desconocido (análisis manual)",
          historicalContext: "Contexto no proporcionado. El análisis se basará únicamente en la imagen."
      });

      setResult(analysisResult);
    } catch (e: any) {
      const errorMessage = e.message || t.error.analysisError;
      setError(errorMessage);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const volcanicStateTranslations: { [key: string]: string } = t.volcanicStates;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t.imageSourceCard.title}</CardTitle>
             <CardDescription>{t.imageSourceCard.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Tabs defaultValue="url" className="w-full" onValueChange={(value) => setAnalysisType(value as 'url' | 'upload')}>
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="url">{t.imageSourceCard.urlTab}</TabsTrigger>
                    <TabsTrigger value="upload">{t.imageSourceCard.uploadTab}</TabsTrigger>
                </TabsList>
                <TabsContent value="url" className="mt-4 space-y-2">
                    <Label htmlFor="imageUrl">{t.imageSourceCard.imageUrlLabel}</Label>
                    <Input id="imageUrl" type="text" placeholder="https://..." value={imageUrl} onChange={handleImageUrlChange} />
                </TabsContent>
                <TabsContent value="upload" className="mt-4 space-y-2">
                    <Label htmlFor="fileUpload">{t.imageSourceCard.fileUploadLabel}</Label>
                    <Input id="fileUpload" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
                </TabsContent>
            </Tabs>
            
            <div className="flex items-center justify-center overflow-hidden border-2 border-dashed rounded-lg aspect-video border-muted">
              {previewUrl ? (
                <Image src={previewUrl} alt="Vista previa de la imagen" width={500} height={281} className="object-contain w-full h-full" />
              ) : (
                <p className="text-muted-foreground">{t.imageSourceCard.preview}</p>
              )}
            </div>

            <Button onClick={handleAnalysis} disabled={isLoading || (analysisType === 'url' && !imageUrl) || (analysisType === 'upload' && !photoDataUri)} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {t.imageSourceCard.analyzingButton}
                </>
              ) : (
                t.imageSourceCard.runAnalysisButton
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t.resultsCard.title}</CardTitle>
            <CardDescription>{t.resultsCard.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>{t.resultsCard.errorTitle}</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!result && !isLoading && !error && (
              <div className="py-16 text-center text-muted-foreground">
                <p>{t.resultsCard.noResults}</p>
              </div>
            )}
            {isLoading && (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            )}
            {result && (
              <div className="space-y-6">
                <div className="p-4 rounded-lg bg-muted">
                    <h3 className="mb-2 font-semibold">{t.resultsCard.volcanicActivityTitle}</h3>
                     <div className="space-y-2">
                        <div>
                            <h4 className="font-medium">{t.resultsCard.detectedFeatures}</h4>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {result.volcanicActivity.ashPlume && <Badge variant="destructive">{t.resultsCard.ashPlume}</Badge>}
                                {result.volcanicActivity.steamGas && <Badge>{t.resultsCard.steamGas}</Badge>}
                                {result.volcanicActivity.lavaGlow && <Badge variant="destructive">{t.resultsCard.lavaGlow}</Badge>}
                                {result.volcanicActivity.ballisticFragment && <Badge variant="destructive">{t.resultsCard.ballisticFragment}</Badge>}
                                {!result.volcanicActivity.ashPlume && !result.volcanicActivity.steamGas && !result.volcanicActivity.lavaGlow && !result.volcanicActivity.ballisticFragment && (
                                <Badge variant="secondary">{t.resultsCard.noSignificantFeatures}</Badge>
                                )}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-medium">{t.resultsCard.volcanicState}</h4>
                            <Badge className="mt-1 text-base capitalize" variant={result.volcanicActivity.volcanicState === 'normal' ? 'secondary' : 'destructive'}>
                                {volcanicStateTranslations[result.volcanicActivity.volcanicState] || result.volcanicActivity.volcanicState}
                            </Badge>
                        </div>
                        <div>
                            <h4 className="font-medium">{t.resultsCard.aiExplanation}</h4>
                            <p className="mt-1 text-sm text-muted-foreground">{result.volcanicActivity.explanation}</p>
                        </div>
                    </div>
                </div>

                <div className="p-4 rounded-lg bg-muted">
                     <h3 className="mb-2 font-semibold">{t.resultsCard.avalancheRiskTitle}</h3>
                     <div className="space-y-2">
                        <div>
                            <h4 className="font-medium">{t.resultsCard.riskLevel}</h4>
                            <Badge className="mt-1 text-base capitalize" variant={result.avalancheRisk.riskLevel === 'Bajo' || result.avalancheRisk.riskLevel === 'Moderado' ? 'secondary' : 'destructive'}>
                                {result.avalancheRisk.riskLevel}
                            </Badge>
                        </div>
                        <div>
                            <h4 className="font-medium">{t.resultsCard.confidence}</h4>
                             <p className="text-sm font-bold text-muted-foreground">{(result.avalancheRisk.confidence * 100).toFixed(0)}%</p>
                        </div>
                        <div>
                            <h4 className="font-medium">{t.resultsCard.aiExplanation}</h4>
                            <p className="mt-1 text-sm text-muted-foreground">{result.avalancheRisk.explanation}</p>
                        </div>
                    </div>
                </div>
                
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
