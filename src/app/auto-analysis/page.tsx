
"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Thermometer,
  Wind,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useVolcanoes, Volcano, Camera } from "@/context/volcanoes-context";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { getImageDataUri } from "@/app/actions";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Progress } from "@/components/ui/progress";

const ANALYSIS_INTERVAL = 30000; // 30 seconds

export default function AutoAnalysisPage() {
    const { volcanoes } = useVolcanoes();
    const [analysisResult, setAnalysisResult] = useState<DetectVolcanicActivityOutput | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [currentVolcanoIndex, setCurrentVolcanoIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [currentCamera, setCurrentCamera] = useState<Camera | null>(null);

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

    useEffect(() => {
        if (volcanoes.length === 0) return;

        let intervalId: NodeJS.Timeout;
        let progressIntervalId: NodeJS.Timeout;

        const handleAnalysis = async (volcanoIndex: number) => {
            setIsLoading(true);
            setError(null);
            setProgress(0);
            
            const volcano = volcanoes[volcanoIndex];
            const camera = volcano.cameras[0];
            setCurrentCamera(camera);

            try {
                const analysisUrl = camera.type === 'video' ? getYoutubeThumbnailUrl(camera.url) : camera.url;
                if (!analysisUrl) {
                    throw new Error(`Could not get thumbnail for volcano: ${volcano.name}`);
                }
                
                const dataUri = await getImageDataUri(analysisUrl);
                
                const result = await detectVolcanicActivity({
                    photoDataUri: dataUri,
                    historicalContext: volcano.historicalContext,
                });

                setAnalysisResult(result);
            } catch (e: any) {
                 setError(e.message || "Ocurrió un error durante el análisis.");
                 console.error(e);
            } finally {
                setIsLoading(false);
                // After analysis, start the progress bar for the next cycle
                let currentProgress = 0;
                progressIntervalId = setInterval(() => {
                    currentProgress += 100 / (ANALYSIS_INTERVAL / 1000);
                    setProgress(currentProgress);
                }, 1000);
            }
        };
        
        const startAnalysisCycle = () => {
            // Initial analysis
            handleAnalysis(currentVolcanoIndex);

            // Set up interval to cycle through volcanoes
            intervalId = setInterval(() => {
                clearInterval(progressIntervalId); // Clear previous progress interval
                setCurrentVolcanoIndex(prevIndex => {
                    const nextIndex = (prevIndex + 1) % volcanoes.length;
                    handleAnalysis(nextIndex);
                    return nextIndex;
                });
            }, ANALYSIS_INTERVAL);
        }

        startAnalysisCycle();

        // Cleanup on component unmount
        return () => {
            clearInterval(intervalId);
            clearInterval(progressIntervalId);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [volcanoes, currentVolcanoIndex]);

    const volcanicStateTranslations: { [key: string]: string } = {
        normal: 'Normal',
        precursor: 'Precursor',
        anomalous_activity: 'Actividad Anómala',
        eruption: 'Erupción'
    };

    const selectedVolcano = volcanoes[currentVolcanoIndex];

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Panel de Análisis Automático
            </h1>
        </div>
      </div>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Análisis de {selectedVolcano?.name || 'Cargando...'}</CardTitle>
              <CardDescription>
                Análisis automático ciclando a través de los volcanes cada {ANALYSIS_INTERVAL / 1000} segundos.
              </CardDescription>
            </div>
            {currentCamera && (
                <div className="w-48 h-28 ml-4">
                    <CameraFeed 
                        name={currentCamera.name}
                        status={currentCamera.status}
                        imageUrl={currentCamera.url}
                        aiHint={`${selectedVolcano.name} volcano`}
                        type={currentCamera.type}
                    />
                </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
           <Progress value={progress} className="w-full mb-4 h-2" />
          {error && (
                <Alert variant="destructive" className="my-4">
                    <AlertTriangle className="w-4 h-4" />
                    <AlertTitle>Error de Análisis</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Nivel de Alerta"
                    value={!isLoading && analysisResult ? volcanicStateTranslations[analysisResult.volcanicState] : "Cargando..."}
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
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-4">
            <SummaryCard summary={analysisResult?.explanation || null} isLoading={isLoading} />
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
      </Card>
      
    </div>
  );
}
