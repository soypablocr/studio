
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useVolcanoes } from "@/context/volcanoes-context";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

export default function AvalancheWatchPage() {
    const { volcanoes, avalancheRiskResults, currentAvalancheVolcanoIndex, avalancheInterval } = useVolcanoes();
    const [progress, setProgress] = useState(0);
    const progressIntervalId = useRef<NodeJS.Timeout | null>(null);
    const isMounted = useRef(true);
    const { language } = useLanguage();
    const t = translations[language].avalancheWatch;


    const selectedVolcano = volcanoes[currentAvalancheVolcanoIndex];
    const analysisResult = selectedVolcano ? avalancheRiskResults[selectedVolcano.id] : null;
    const isLoading = !analysisResult;
    const error = analysisResult?.error ?? null;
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
        if (avalancheInterval > 0) {
            progressIntervalId.current = setInterval(() => {
                if (isMounted.current) {
                    currentProgress += 100 / (avalancheInterval / 1000);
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
    }, [currentAvalancheVolcanoIndex, avalancheInterval]);


    const riskLevelVariant: { [key: string]: "secondary" | "destructive" } = {
        Bajo: 'secondary',
        Moderado: 'secondary',
        Considerable: 'destructive',
        Alto: 'destructive',
        Low: 'secondary',
        Moderate: 'secondary',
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
                {t.description.replace('{interval}', (avalancheInterval/1000).toString())}
              </CardDescription>
            </div>
            {currentCamera && (
                <div className="w-64 h-36 ml-4 flex-shrink-0">
                    <CameraFeed 
                        name={currentCamera.name}
                        status={currentCamera.status}
                        url={currentCamera.url}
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
                    <AlertTitle>{t.errorTitle}</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>{t.riskLevel}</CardTitle>
                        <CardDescription>{t.riskLevelDescription}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <p>{t.loading}</p> : (
                            <Badge className="text-xl" variant={riskLevelVariant[analysisResult?.result?.riskLevel || 'Bajo']}>
                                {analysisResult?.result?.riskLevel}
                            </Badge>
                        )}
                    </CardContent>
                </Card>
                <StatCard
                    title={t.analysisConfidence}
                    value={isLoading ? "..." : `${Math.round((analysisResult?.result?.confidence || 0) * 100)}%`}
                    description={t.analysisConfidenceDescription}
                    icon={Percent}
                />
            </div>
            <div className="mt-4">
            <SummaryCard summary={analysisResult?.result?.explanation || null} isLoading={isLoading} />
            </div>
        </CardContent>
      </Card>
      
    </div>
  );
}
