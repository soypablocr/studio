
"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Thermometer,
  Wind,
  Loader2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useVolcanoes, Volcano } from "@/context/volcanoes-context";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export default function DashboardPage() {
    const { volcanoes } = useVolcanoes();
    const [analysisResult, setAnalysisResult] = useState<DetectVolcanicActivityOutput | null>(null);
    const [isLoading, setIsLoading] = useState<string | null>(null); // Track loading by camera ID
    const [error, setError] = useState<string | null>(null);
    const [selectedVolcano, setSelectedVolcano] = useState<Volcano | null>(null);
    const [analysisSummary, setAnalysisSummary] = useState<string | null>(null);

    const getYoutubeThumbnailUrl = (url: string) => {
        let videoId;
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname === 'youtu.be') {
                videoId = urlObj.pathname.slice(1);
            } else if (urlObj.hostname.includes('youtube.com')) {
                videoId = urlObj.searchParams.get('v');
            }
        } catch (e) {
            console.error("Invalid YouTube URL:", e);
            return null;
        }
        return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null;
    };

    const handleAnalysis = async (volcano: Volcano, camera: (typeof volcanoes[0]['cameras'][0])) => {
        setIsLoading(camera.id);
        setError(null);
        setAnalysisResult(null);
        setAnalysisSummary(null);
        setSelectedVolcano(volcano);

        try {
            let analysisUrl = camera.type === 'video' ? getYoutubeThumbnailUrl(camera.url) : camera.url;
            if (!analysisUrl) {
                throw new Error("Could not get thumbnail for the provided YouTube URL.");
            }
            
            // We need to fetch the image and convert it to a data URI to avoid CORS issues with the AI service.
            // A proxy server would be a better solution in a production environment.
            const response = await fetch(analysisUrl);
            if (!response.ok) {
                throw new Error(`Failed to fetch image: ${response.statusText}`);
            }
            const blob = await response.blob();
            const dataUri = await new Promise<string>((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.readAsDataURL(blob);
            });
            
            const result = await detectVolcanicActivity({
                photoDataUri: dataUri,
                historicalContext: volcano.historicalContext,
            });

            setAnalysisResult(result);
            setAnalysisSummary(result.explanation);
        } catch (e: any) {
             setError(e.message || "Ocurrió un error durante el análisis. Asegúrate de que la URL sea pública y accesible, o intenta con otra imagen.");
             console.error(e);
        } finally {
            setIsLoading(null);
        }
    };
    
    const volcanicStateTranslations: { [key: string]: string } = {
        normal: 'Normal',
        precursor: 'Precursor',
        anomalous_activity: 'Actividad Anómala',
        eruption: 'Erupción'
    };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Panel de Control Global
            </h1>
        </div>
      </div>
      
      {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>Error de Análisis</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

      {(analysisResult || isLoading) && selectedVolcano && (
          <Collapsible defaultOpen={true} className="mb-4">
              <Card>
                <CollapsibleTrigger asChild>
                    <CardHeader className="flex flex-row items-center justify-between w-full cursor-pointer">
                        <div>
                            <CardTitle>Resultados del Análisis: {selectedVolcano.name}</CardTitle>
                            <CardDescription>Haz clic para expandir o contraer</CardDescription>
                        </div>
                        <Button variant="ghost" size="icon">
                            <ChevronUp className="w-4 h-4" />
                        </Button>
                    </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <CardContent className="mt-4 space-y-4">
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <StatCard
                          title="Nivel de Alerta"
                          value={analysisResult ? volcanicStateTranslations[analysisResult.volcanicState] : "Cargando..."}
                          description="Basado en el análisis de IA"
                          icon={AlertTriangle}
                          iconColorClass="text-accent"
                        />
                        <StatCard
                          title="Pluma de Ceniza"
                          value={isLoading ? "..." : (analysisResult?.ashPlume ? "Detectada" : "No Detectada")}
                          description=""
                          icon={Activity}
                        />
                        <StatCard
                          title="Vapor/Gas"
                          value={isLoading ? "..." : (analysisResult?.steamGas ? "Detectado" : "No Detectado")}
                          description=""
                          icon={Wind}
                        />
                        <StatCard
                          title="Brillo de Lava"
                          value={isLoading ? "..." : (analysisResult?.lavaGlow ? "Detectado" : "No Detectado")}
                          description=""
                          icon={Thermometer}
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <SummaryCard summary={analysisSummary} isLoading={!!isLoading} />
                        <Card>
                            <CardHeader>
                            <CardTitle>Tendencia de Actividad Volcánica</CardTitle>
                            <CardDescription>Últimas 24 horas (datos de ejemplo)</CardDescription>
                            </CardHeader>
                            <CardContent>
                            <ActivityChart />
                            </CardContent>
                        </Card>
                      </div>
                    </CardContent>
                </CollapsibleContent>
              </Card>
          </Collapsible>
      )}

      <Card>
          <CardHeader>
              <CardTitle>Cámaras en Vivo de Volcanes</CardTitle>
              <CardDescription>Monitorea volcanes activos de todo el mundo y analiza su actividad con IA.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {volcanoes.map(volcano => (
                  volcano.cameras.map(camera => (
                    <Card key={camera.id} className="overflow-hidden">
                        <CardHeader className="p-4">
                            <CardTitle className="text-lg">{volcano.name}</CardTitle>
                            <CardDescription>{camera.name}</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 space-y-4">
                           <CameraFeed
                                name={camera.name}
                                status={camera.status}
                                imageUrl={camera.url}
                                aiHint={`${volcano.name} volcano`}
                                type={camera.type}
                           />
                           <div className="p-4">
                                <Button 
                                    className="w-full"
                                    onClick={() => handleAnalysis(volcano, camera)}
                                    disabled={!!isLoading}
                                >
                                    {isLoading === camera.id ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Analizando...
                                        </>
                                    ) : (
                                        "Analizar Ahora"
                                    )}
                                </Button>
                           </div>
                        </CardContent>
                    </Card>
                  ))
              ))}
          </CardContent>
      </Card>
    </div>
  );
}
