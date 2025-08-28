
"use client";

import { useState, useEffect } from "react";
import { useVolcanoes } from "@/context/volcanoes-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { AlertTriangle, Loader2, Mountain, Percent, Pause, Play, SkipForward } from "lucide-react";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { Button } from "@/components/ui/button";

export default function AvalancheWatchPage() {
    const { volcanoes, avalancheRiskResults, isAnalysisPaused, pauseAnalysis, resumeAnalysis } = useVolcanoes();
    const { language } = useLanguage();
    const t = translations[language].avalancheWatch;
    
    const [currentVolcanoIndex, setCurrentVolcanoIndex] = useState(0);
    const [isCarouselPaused, setIsCarouselPaused] = useState(false);

    useEffect(() => {
        if (isCarouselPaused) {
            pauseAnalysis();
            return;
        }

        resumeAnalysis();

        const carouselTimer = setInterval(() => {
            setCurrentVolcanoIndex((prevIndex) => (prevIndex + 1) % (volcanoes.length || 1));
        }, 15000); // Rotate every 15 seconds

        return () => clearInterval(carouselTimer);
    }, [volcanoes.length, isCarouselPaused, pauseAnalysis, resumeAnalysis]);

    const handleNext = () => {
        setCurrentVolcanoIndex((prevIndex) => (prevIndex + 1) % (volcanoes.length || 1));
    };

    const handleTogglePause = () => {
        setIsCarouselPaused(prevState => !prevState);
    };

    const currentVolcano = volcanoes[currentVolcanoIndex];
    const analysisResult = currentVolcano ? avalancheRiskResults[currentVolcano.id] : null;

    if (volcanoes.length === 0) {
        return (
            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }
  
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <Mountain className="w-8 h-8 text-primary" />
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                {t.title}
                </h1>
                <p className="text-muted-foreground">{t.description}</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleTogglePause}>
                {isCarouselPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                <span className="sr-only">{isCarouselPaused ? t.resume : t.pause}</span>
            </Button>
             <Button variant="outline" size="icon" onClick={handleNext} disabled={!isCarouselPaused}>
                <SkipForward className="h-4 w-4" />
                <span className="sr-only">{t.next}</span>
            </Button>
        </div>
      </div>
      
      {!currentVolcano ? <Loader2 className="w-8 h-8 animate-spin" /> : (
        <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{t.analysisOf}</CardTitle>
                        {analysisResult?.isLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{currentVolcano.name}</div>
                        <p className="text-xs text-muted-foreground">{currentVolcano.location}</p>
                    </CardContent>
                </Card>
                <StatCard
                    title={t.riskLevel}
                    value={analysisResult?.result?.riskLevel || t.noData}
                    description={analysisResult?.timestamp ? `${t.lastAnalysis}: ${new Date(analysisResult.timestamp).toLocaleString()}` : t.riskLevelDescription}
                    icon={AlertTriangle}
                />
                <StatCard
                    title={t.analysisConfidence}
                    value={analysisResult?.result ? `${Math.round(analysisResult.result.confidence * 100)}%` : t.noData}
                    description={t.analysisConfidenceDescription}
                    icon={Percent}
                />
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                    <div className="xl:col-span-2 space-y-4">
                        {analysisResult && analysisResult.error && (
                            <Alert variant="destructive">
                                <AlertTriangle className="w-4 h-4" />
                                <AlertTitle>{t.errorTitle}</AlertTitle>
                                <AlertDescription>{analysisResult.error}</AlertDescription>
                            </Alert>
                        )}

                        <Card>
                            <CardHeader>
                                <CardTitle>Resultados del Análisis</CardTitle>
                                <CardDescription>Detalles de la última evaluación de riesgo de la IA.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {analysisResult?.isLoading && (
                                     <div className="flex items-center justify-center py-8">
                                         <Loader2 className="w-6 h-6 animate-spin" />
                                         <p className="ml-2">Analizando {currentVolcano.name}...</p>
                                     </div>
                                )}
                                {analysisResult && analysisResult.result ? (
                                    <div>
                                        <h3 className="mb-2 font-semibold">Explicación de la IA</h3>
                                        <p className="p-3 text-sm rounded-md bg-muted text-muted-foreground">{analysisResult.result.explanation}</p>
                                    </div>
                                ) : (
                                     !analysisResult?.isLoading && !analysisResult?.error && (
                                        <div className="flex items-center justify-center py-8 text-center">
                                            <p>Los datos del análisis automático aparecerán aquí.</p>
                                        </div>
                                    )
                                )}
                            </CardContent>
                        </Card>

                    </div>
                    <div className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Cámara en Vivo</CardTitle>
                                <CardDescription>Imagen utilizada para el análisis.</CardDescription>
                            </CardHeader>
                            <CardContent>
                            <CameraFeed
                                    key={currentVolcano.cameras[0].id}
                                    name={currentVolcano.cameras[0].name}
                                    status={currentVolcano.cameras[0].status}
                                    url={currentVolcano.cameras[0].url}
                                    aiHint={`${currentVolcano.name} volcano snow`}
                                    type={currentVolcano.cameras[0].type}
                                />
                            </CardContent>
                        </Card>
                    </div>
                </div>
        </>
      )}
    </div>
  );
}
