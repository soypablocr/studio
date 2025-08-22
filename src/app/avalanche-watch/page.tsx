
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
  AlertTriangle,
  MountainSnow,
  FileText,
  Percent,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { detectAvalancheRisk, type DetectAvalancheRiskOutput } from "@/ai/flows/detect-avalanche-risk";
import { sendActivityAlert } from "@/ai/flows/send-activity-alert";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useVolcanoes, Volcano, Camera } from "@/context/volcanoes-context";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { getImageDataUri } from "@/app/actions";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const ANALYSIS_INTERVAL = 300000; // 5 minutes

export default function AvalancheWatchPage() {
    const { volcanoes } = useVolcanoes();
    const [analysisResult, setAnalysisResult] = useState<DetectAvalancheRiskOutput | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [currentVolcanoIndex, setCurrentVolcanoIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [currentCamera, setCurrentCamera] = useState<Camera | null>(null);
    const [emails, setEmails] = useState<string[]>([]);
    const { toast } = useToast();
    const isMounted = useRef(true);
    const progressIntervalId = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const storedEmails = localStorage.getItem("notification_emails");
        if (storedEmails) {
            setEmails(JSON.parse(storedEmails));
        } else {
            setEmails(["pablo.arce@outlook.com"]);
        }
    }, []);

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
    
    const handleAlerts = useCallback(async (volcano: Volcano, camera: Camera, result: DetectAvalancheRiskOutput) => {
        if ((result.riskLevel === 'Considerable' || result.riskLevel === 'Alto') && emails.length > 0) {
            try {
                await sendActivityAlert({
                    emails: emails,
                    volcanoName: volcano.name,
                    activityState: `Riesgo de Avalancha: ${result.riskLevel}`,
                    mapLink: `https://earth.google.com/web/search/${volcano.lat},${volcano.lng}`,
                    videoLink: camera.url,
                    confidence: result.confidence,
                    explanation: result.explanation,
                    emergencyNumbers: volcano.emergencyNumbers
                });
                toast({
                    title: "Alerta de Avalancha Enviada",
                    description: `Se ha enviado una notificación para ${volcano.name} a ${emails.join(', ')}.`,
                });
            } catch (alertError: any) {
                console.error("Failed to send avalanche alert:", alertError);
                toast({
                    title: "Error al Enviar Alerta",
                    description: `No se pudo enviar la alerta de avalancha para ${volcano.name}.`,
                    variant: "destructive",
                });
            }
        }
    }, [emails, toast]);

    const handleAnalysis = useCallback(async (volcanoIndex: number) => {
        if (!isMounted.current || volcanoes.length === 0) return;
        
        setIsLoading(true);
        setError(null);
        setProgress(0);
        
        const volcano = volcanoes[volcanoIndex];
        if (!volcano || !volcano.cameras || volcano.cameras.length === 0) {
            setError(`No hay cámaras configuradas para ${volcano?.name || 'el volcán seleccionado'}.`);
            setIsLoading(false);
            return;
        }

        const camera = volcano.cameras[0];
        setCurrentCamera(camera);

        try {
            const analysisUrl = camera.type === 'video' ? getYoutubeThumbnailUrl(camera.url) : camera.url;
            if (!analysisUrl) {
                throw new Error(`No se pudo obtener la imagen de vista previa para el volcán: ${volcano.name}`);
            }
            
            const dataUri = await getImageDataUri(analysisUrl);
            
            const result = await detectAvalancheRisk({
                photoDataUri: dataUri,
                volcanoName: volcano.name,
                historicalContext: volcano.historicalContext,
            });

            if (isMounted.current) {
              setAnalysisResult(result);
              await handleAlerts(volcano, camera, result);
            }
        } catch (e: any) {
             if (isMounted.current) {
                setError(e.message || "Ocurrió un error durante el análisis de avalancha.");
             }
             console.error(e);
        } finally {
            if (isMounted.current) {
                setIsLoading(false);
            }
        }
    }, [volcanoes, handleAlerts]);

    useEffect(() => {
        isMounted.current = true;
        if (volcanoes.length > 0) {
            handleAnalysis(currentVolcanoIndex);
        }

        return () => {
            isMounted.current = false;
            if (progressIntervalId.current) {
                clearInterval(progressIntervalId.current);
            }
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [volcanoes, currentVolcanoIndex]);
    
    useEffect(() => {
        if (progressIntervalId.current) {
            clearInterval(progressIntervalId.current);
        }

        if (!isLoading) {
            let currentProgress = 0;
            setProgress(0);
            progressIntervalId.current = setInterval(() => {
                if (isMounted.current) {
                    currentProgress += 100 / (ANALYSIS_INTERVAL / 1000);
                    if (currentProgress >= 100) {
                        currentProgress = 100;
                         if (progressIntervalId.current) {
                            clearInterval(progressIntervalId.current);
                         }
                    }
                    setProgress(currentProgress);
                } else {
                    if (progressIntervalId.current) {
                        clearInterval(progressIntervalId.current);
                    }
                }
            }, 1000);
        }
    
        return () => {
            if (progressIntervalId.current) {
                clearInterval(progressIntervalId.current);
            }
        };
    }, [isLoading]);

    useEffect(() => {
        if (volcanoes.length === 0 || isLoading) return;

        const mainIntervalId = setInterval(() => {
             if (isMounted.current) {
                setCurrentVolcanoIndex(prevIndex => (prevIndex + 1) % volcanoes.length);
             }
        }, ANALYSIS_INTERVAL);
        
        return () => clearInterval(mainIntervalId);
    }, [volcanoes.length, isLoading]);


    const riskLevelVariant: { [key: string]: "secondary" | "destructive" } = {
        Bajo: 'secondary',
        Moderado: 'secondary',
        Considerable: 'destructive',
        Alto: 'destructive'
    };

    const selectedVolcano = volcanoes[currentVolcanoIndex];

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Alerta Temprana de Avalanchas
            </h1>
        </div>
      </div>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Análisis de {selectedVolcano?.name || 'Cargando...'}</CardTitle>
              <CardDescription>
                Análisis automático de riesgo de avalancha cada {ANALYSIS_INTERVAL / 60000} minutos.
              </CardDescription>
            </div>
            {currentCamera && (
                <div className="w-64 h-36 ml-4 flex-shrink-0">
                    <CameraFeed 
                        name={currentCamera.name}
                        status={currentCamera.status}
                        imageUrl={currentCamera.url}
                        aiHint={`${selectedVolcano.name} volcano snow`}
                        type={currentCamera.type}
                    />
                </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
           <Progress value={progress} className="w-full mb-4" showPercentage={true}/>
          {error && (
                <Alert variant="destructive" className="my-4">
                    <AlertTriangle className="w-4 h-4" />
                    <AlertTitle>Error de Análisis</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Nivel de Riesgo</CardTitle>
                        <CardDescription>Evaluación del peligro de avalancha.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <p>Cargando...</p> : (
                            <Badge className="text-xl" variant={riskLevelVariant[analysisResult?.riskLevel || 'Bajo']}>
                                {analysisResult?.riskLevel}
                            </Badge>
                        )}
                    </CardContent>
                </Card>
                <StatCard
                    title="Confianza del Análisis"
                    value={isLoading ? "..." : `${Math.round((analysisResult?.confidence || 0) * 100)}%`}
                    description="Confianza de la IA en la evaluación"
                    icon={Percent}
                />
            </div>
            <div className="mt-4">
            <SummaryCard summary={analysisResult?.explanation || null} isLoading={isLoading} />
            </div>
        </CardContent>
      </Card>
      
    </div>
  );
}
