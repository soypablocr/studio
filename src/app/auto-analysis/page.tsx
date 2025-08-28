
"use client";

import { useVolcanoes } from "@/context/volcanoes-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { AlertTriangle, Cloudy, Loader2, Mountain, Sparkles, Thermometer } from "lucide-react";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { summarizeDashboard } from "@/ai/flows/summarize-dashboard";
import { useQuery } from "@/hooks/use-query";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";


export default function AutoAnalysisPage() {
    const { volcanoes, volcanicActivityResults, runAnalysisForVolcano, isLoading: isAnalysisLoading } = useVolcanoes();
    const { language } = useLanguage();
    const t = translations[language].autoAnalysis;
    
    const [currentVolcanoId, setCurrentVolcanoId] = useState<string | undefined>(volcanoes[0]?.id);

    useEffect(() => {
        if (!currentVolcanoId && volcanoes.length > 0) {
            setCurrentVolcanoId(volcanoes[0].id);
        }
    }, [volcanoes, currentVolcanoId]);

    const currentVolcano = volcanoes.find(v => v.id === currentVolcanoId);
    const analysisResult = currentVolcano ? volcanicActivityResults[currentVolcano.id] : null;

    const { data: summary, isLoading: isSummaryLoading, error: summaryError } = useQuery(
      summarizeDashboard,
      {},
      { enabled: !!currentVolcano && !!analysisResult?.result }
    );
    
    const volcanicStateTranslations: { [key: string]: string } = t.volcanicStates || {};

    const handleRunAnalysis = () => {
        if(currentVolcanoId) {
            runAnalysisForVolcano(currentVolcanoId);
        }
    }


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
            <Button onClick={handleRunAnalysis} disabled={isAnalysisLoading || !currentVolcanoId}>
                {isAnalysisLoading && currentVolcanoId === (analysisResult ? currentVolcano?.id : '') ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t.analyzing}
                    </>
                ) : (
                    <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        {t.analyzeNow}
                    </>
                )}
            </Button>
            <Select value={currentVolcanoId} onValueChange={setCurrentVolcanoId}>
                <SelectTrigger className="w-[280px]">
                    <SelectValue placeholder="Selecciona un volcán" />
                </SelectTrigger>
                <SelectContent>
                    {volcanoes.map(v => (
                        <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
      </div>
      
      {!currentVolcano ? <Loader2 className="w-8 h-8 animate-spin" /> : (
        <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{t.analysisOf}</CardTitle>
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
                                <ActivityChart />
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
                        <SummaryCard summary={summary?.summary ?? null} isLoading={isSummaryLoading || (isAnalysisLoading && currentVolcanoId === (analysisResult ? currentVolcano?.id : ''))} />
                        <Card>
                            <CardHeader>
                                <CardTitle>Resultados del Análisis</CardTitle>
                                <CardDescription>Detalles de la última detección de la IA.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {isAnalysisLoading && currentVolcanoId === (analysisResult ? currentVolcano?.id : '') && (
                                     <div className="flex items-center justify-center py-8">
                                         <Loader2 className="w-6 h-6 animate-spin" />
                                         <p className="ml-2">Analizando...</p>
                                     </div>
                                )}
                                {!isAnalysisLoading && analysisResult && analysisResult.result ? (
                                    <div>
                                        <h3 className="mb-2 font-semibold">Explicación de la IA</h3>
                                        <p className="p-3 text-sm rounded-md bg-muted text-muted-foreground">{analysisResult.result.explanation}</p>
                                    </div>
                                ) : (
                                    !isAnalysisLoading && (
                                        <div className="flex items-center justify-center py-8 text-center">
                                            <p>Aún no hay resultados. Haz clic en "Analizar Ahora" para empezar.</p>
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
