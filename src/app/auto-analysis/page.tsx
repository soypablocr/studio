
"use client";

import { useVolcanoes } from "@/context/volcanoes-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { AlertTriangle, Cloudy, Loader2, Mountain, Pause, Play, SkipForward, Thermometer } from "lucide-react";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo } from "react";
import { ActivityChart } from "@/components/dashboard/activity-chart";

const generateActivityData = () => {
    const data = [];
    const times = ["12 AM", "3 AM", "6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"];
    for (const time of times) {
        data.push({
            time: time,
            tremors: Math.floor(Math.random() * 40) + 5,
            so2: Math.floor(Math.random() * 1200) + 100,
        });
    }
    return data;
};


export default function AutoAnalysisPage() {
    const { volcanoes, volcanicActivityResults, isLoading: isContextLoading, isAnalysisPaused, pauseAnalysis, resumeAnalysis } = useVolcanoes();
    const { language } = useLanguage();
    const t = translations[language].autoAnalysis;
    
    const [currentVolcanoIndex, setCurrentVolcanoIndex] = useState(0);
    const [isCarouselPaused, setIsCarouselPaused] = useState(false);
    
    const activityData = useMemo(() => generateActivityData(), [currentVolcanoIndex]);

    useEffect(() => {
        if (isCarouselPaused) {
            pauseAnalysis();
            return;
        };
        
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
    const analysisResult = currentVolcano ? volcanicActivityResults[currentVolcano.id] : null;
    
    const volcanicStateTranslations: { [key: string]: string } = t.volcanicStates || {};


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
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{t.analysisOf}</CardTitle>
                        {isContextLoading && volcanicActivityResults[currentVolcano.id]?.isLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{currentVolcano.name}</div>
                        <p className="text-xs text-muted-foreground">{currentVolcano.location}</p>
                    </CardContent>
                </Card>
                <StatCard
                    title={t.alertLevel}
                    value={analysisResult?.result?.volcanicState ? (volcanicStateTranslations[analysisResult.result.volcanicState] || analysisResult.result.volcanicState) : t.noData}
                    description={analysisResult?.timestamp ? `${t.lastAnalysis}: ${new Date(analysisResult.timestamp).toLocaleString()}` : t.alertLevelDescription}
                    icon={AlertTriangle}
                />
                <StatCard
                    title={t.ashPlume}
                    value={analysisResult?.result?.ashPlume ? t.ashPlumeDetected : (analysisResult?.result ? t.ashPlumeNotDetected : t.noData)}
                    description={t.basedOnImage}
                    icon={Cloudy}
                />
                <StatCard
                    title={t.lavaGlow}
                    value={analysisResult?.result?.lavaGlow ? t.lavaGlowDetected : (analysisResult?.result ? t.lavaGlowNotDetected : t.noData)}
                    description={t.detectedInCrater}
                    icon={Thermometer}
                    iconColorClass={analysisResult?.result?.lavaGlow ? "text-destructive" : ""}
                />
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                    <div className="xl:col-span-2 space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Cámara en Vivo</CardTitle>
                                <CardDescription>Monitoreo en tiempo real.</CardDescription>
                            </CardHeader>
                            <CardContent>
                            <CameraFeed
                                    key={currentVolcano.cameras[0].id}
                                    name={currentVolcano.cameras[0].name}
                                    status={currentVolcano.cameras[0].status}
                                    url={currentVolcano.cameras[0].url}
                                    aiHint={`${currentVolcano.name} volcano`}
                                    type={currentVolcano.cameras[0].type}
                                />
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                            <CardTitle>{t.volcanicActivityTrend}</CardTitle>
                            <CardDescription>{t.last24hours}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ActivityChart chartData={activityData} />
                            </CardContent>
                        </Card>
                        
                        {analysisResult && analysisResult.error && (
                            <Alert variant="destructive">
                                <AlertTriangle className="w-4 h-4" />
                                <AlertTitle>{t.errorTitle}</AlertTitle>
                                <AlertDescription>{analysisResult.error}</AlertDescription>
                            </Alert>
                        )}
                    </div>
                    <div className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Resultados del Análisis</CardTitle>
                                <CardDescription>Detalles de la última detección de la IA.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {isContextLoading && volcanicActivityResults[currentVolcano.id]?.isLoading && (
                                     <div className="flex items-center justify-center py-8">
                                         <Loader2 className="w-6 h-6 animate-spin" />
                                         <p className="ml-2">{t.analyzing} {currentVolcano.name}...</p>
                                     </div>
                                )}
                                {analysisResult && analysisResult.result ? (
                                    <div>
                                        <h3 className="mb-2 font-semibold">{t.aiExplanation}</h3>
                                        <p className="p-3 text-sm rounded-md bg-muted text-muted-foreground">{analysisResult.result.explanation}</p>
                                    </div>
                                ) : (
                                    !volcanicActivityResults[currentVolcano.id]?.isLoading && (
                                        <div className="flex flex-col items-center justify-center py-8 text-center">
                                            <p className="mb-4">{t.noAnalysisData}</p>
                                        </div>
                                    )
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
        </>
      )}
    </div>
  );
}
