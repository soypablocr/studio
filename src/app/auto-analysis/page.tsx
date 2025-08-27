
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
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
import { type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useVolcanoes, Camera } from "@/context/volcanoes-context";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

export default function AutoAnalysisPage() {
    const { volcanoes, volcanicActivityResults, currentVolcanoActivityIndex, volcanicInterval } = useVolcanoes();
    const [progress, setProgress] = useState(0);
    const progressIntervalId = useRef<NodeJS.Timeout | null>(null);
    const isMounted = useRef(true);
    const { language } = useLanguage();
    const t = translations[language].autoAnalysis;

    const selectedVolcano = volcanoes[currentVolcanoActivityIndex];
    const analysisResult = selectedVolcano ? volcanicActivityResults[selectedVolcano.id] : null;
    const isLoading = !analysisResult;
    const error = analysisResult?.error || null;
    
    const currentCamera = selectedVolcano?.cameras[0] ?? null;

    useEffect(() => {
        isMounted.current = true;
        return () => { isMounted.current = false; };
    }, []);

    useEffect(() => {
        if (progressIntervalId.current) {
            clearInterval(progressIntervalId.current);
        }
        
        let currentProgress = 0;
        setProgress(0);

        if (volcanicInterval > 0) {
            progressIntervalId.current = setInterval(() => {
                if (isMounted.current) {
                    currentProgress += 100 / (volcanicInterval / 1000);
                    if (currentProgress >= 100) {
                        currentProgress = 0;
                    }
                    setProgress(currentProgress);
                }
            }, 1000);
        }


        return () => {
            if (progressIntervalId.current) {
                clearInterval(progressIntervalId.current);
            }
        };
    }, [currentVolcanoActivityIndex, volcanicInterval]);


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
            {t.title}
            </h1>
        </div>
      </div>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{t.analysisOf} {selectedVolcano?.name || t.loading}</CardTitle>
              <CardDescription>
                {t.description.replace('{interval}', (volcanicInterval / 1000).toString())}
              </CardDescription>
            </div>
            {currentCamera && (
                <div className="w-64 h-36 ml-4 flex-shrink-0">
                    <CameraFeed 
                        name={currentCamera.name}
                        status={currentCamera.status}
                        url={currentCamera.url}
                        aiHint={`${selectedVolcano.name} volcano`}
                        type={currentCamera.type}
                    />
                </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
           <Progress value={progress} className="w-full mb-4" showPercentage={true} />
          {error && (
                <Alert variant="destructive" className="my-4">
                    <AlertTriangle className="w-4 h-4" />
                    <AlertTitle>{t.errorTitle}</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title={t.alertLevel}
                    value={!isLoading && analysisResult?.result ? volcanicStateTranslations[analysisResult.result.volcanicState] : t.loading}
                    description={t.alertLevelDescription}
                    icon={AlertTriangle}
                    iconColorClass="text-primary"
                />
                <StatCard
                    title={t.ashPlume}
                    value={isLoading ? "..." : (analysisResult?.result?.ashPlume ? t.ashPlumeDetected : t.ashPlumeNotDetected)}
                    description=""
                    icon={Activity}
                />
                <StatCard
                    title={t.steamGas}
                    value={isLoading ? "..." : (analysisResult?.result?.steamGas ? t.steamGasDetected : t.steamGasNotDetected)}
                    description=""
                    icon={Wind}
                />
                <StatCard
                    title={t.lavaGlow}
                    value={isLoading ? "..." : (analysisResult?.result?.lavaGlow ? t.lavaGlowDetected : t.lavaGlowNotDetected)}
                    description=""
                    icon={Thermometer}
                />
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-4">
            <SummaryCard summary={analysisResult?.result?.explanation || null} isLoading={isLoading} />
            <Card>
                <CardHeader>
                <CardTitle>{t.volcanicActivityTrend}</CardTitle>
                <CardDescription>{t.last24hours}</CardDescription>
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
