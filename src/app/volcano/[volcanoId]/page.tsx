
"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useVolcanoes, Volcano } from "@/context/volcanoes-context";
import { useParams, notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { Activity, Thermometer, Wind, Waves, Mountain, Newspaper, Loader2, RefreshCw } from "lucide-react";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { getVolcanoNews, GetVolcanoNewsOutput } from "@/ai/flows/get-volcano-news";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

function NewsSection({ volcanoName }: { volcanoName: string }) {
    const [news, setNews] = useState<GetVolcanoNewsOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { language } = useLanguage();
    const t = translations[language].volcanoDetailPage;

    const fetchNews = useCallback(async () => {
        if (!volcanoName) return;
        setIsLoading(true);
        setError(null);
        try {
            const newsData = await getVolcanoNews({ volcanoName });
            setNews(newsData);
        } catch (err: any) {
            setError(t.newsFetchError);
            console.error("Error fetching news:", err);
        } finally {
            setIsLoading(false);
        }
    }, [volcanoName, t.newsFetchError]);

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <Newspaper className="w-6 h-6" />
                            {t.recentNews}
                        </CardTitle>
                        <CardDescription>{t.recentNewsDescription.replace('{volcanoName}', volcanoName)}</CardDescription>
                    </div>
                     <Button onClick={fetchNews} disabled={isLoading} size="sm" variant="outline">
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                        {t.searchNews}
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="space-y-2">
                                <Skeleton className="h-5 w-3/4" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        ))}
                    </div>
                )}

                {error && (
                    <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>{t.newsErrorTitle || 'Error'}</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {!isLoading && !error && news && (
                    <div className="space-y-6">
                        {news.articles.length > 0 ? (
                            news.articles.map((article, index) => (
                                <div key={index} className="space-y-1.5">
                                    <h4 className="font-semibold">{article.title}</h4>
                                    <p className="text-sm text-muted-foreground">{article.summary}</p>
                                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                                        <span>{t.source}: {article.source}</span>
                                        <span>{new Date(article.date).toLocaleDateString()}</span>
                                        <Button variant="link" size="sm" asChild className="p-0 h-auto">
                                            <a href={article.url} target="_blank" rel="noopener noreferrer">{t.readMore}</a>
                                        </Button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-center text-muted-foreground py-8">{t.noRecentNews}</p>
                        )}
                    </div>
                )}
                 {!isLoading && !error && !news && (
                    <div className="text-center text-muted-foreground py-8">
                        <p>{t.clickToSearch}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

const generateActivityData = () => {
    const data = [];
    const times = ["12 AM", "3 AM", "6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"];
    for (const time of times) {
        data.push({
            time: time,
            tremors: Math.floor(Math.random() * 40) + 5, // Random tremors between 5 and 45
            so2: Math.floor(Math.random() * 1200) + 100, // Random SO2 between 100 and 1300
        });
    }
    return data;
};


export default function VolcanoDetailPage() {
  const { volcanoes } = useVolcanoes();
  const params = useParams();
  const volcanoId = params.volcanoId as string;
  const [volcano, setVolcano] = useState<Volcano | undefined | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { language } = useLanguage();
  const t = translations[language].volcanoDetailPage;
  
  const activityData = useMemo(() => generateActivityData(), [volcanoId]);


  useEffect(() => {
    if (volcanoes.length > 0) {
      const foundVolcano = volcanoes.find((v) => v.id === volcanoId);
      setVolcano(foundVolcano);
      setIsLoading(false);
    }
  }, [volcanoes, volcanoId]);

  if (isLoading) {
    return (
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </div>
    );
  }

  if (!volcano) {
    notFound();
  }
  
  const latestActivity = activityData[activityData.length - 1];
  const seismicLevelValue = latestActivity.tremors < 15 ? t.seismicLevels.low : latestActivity.tremors < 30 ? t.seismicLevels.moderate : t.seismicLevels.high;

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <div className="flex items-center justify-between space-y-2">
            <div className="flex items-center gap-4">
                <Mountain className="w-8 h-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">
                        {volcano.name}
                    </h1>
                    <p className="text-muted-foreground">{volcano.location}</p>
                </div>
            </div>
        </div>
      
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
                title={t.seismicLevel}
                value={seismicLevelValue}
                description={t.seismicLevelDescription}
                icon={Waves}
            />
            <StatCard
                title={t.so2Emission}
                value={`${latestActivity.so2} t/día`}
                description={t.so2EmissionDescription}
                icon={Wind}
            />
            <StatCard
                title={t.deformation}
                value={t.deformationValue}
                description={t.deformationDescription}
                icon={Activity}
            />
            <StatCard
                title={t.thermalAnomaly}
                value={t.thermalAnomalyValue}
                description={t.thermalAnomalyDescription}
                icon={Thermometer}
                iconColorClass="text-accent"
            />
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="xl:col-span-2">
                <Card>
                    <CardHeader>
                    <CardTitle>{t.volcanicActivityTrend}</CardTitle>
                    <CardDescription>{t.last24hours}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ActivityChart chartData={activityData} />
                    </CardContent>
                </Card>
            </div>
             <div className="space-y-4">
                 <Card>
                    <CardHeader>
                        <CardTitle>{t.historicalContext}</CardTitle>
                        <CardDescription>{t.historicalContextDescription}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{volcano.historicalContext}</p>
                    </CardContent>
                </Card>
             </div>
        </div>

        <NewsSection volcanoName={volcano.name} />

        <Card>
            <CardHeader>
                <CardTitle>{t.liveCameras}</CardTitle>
                <CardDescription>{t.liveCamerasDescription}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-2">
                {volcano.cameras.map(camera => (
                    <CameraFeed
                        key={camera.id}
                        name={camera.name}
                        status={camera.status}
                        url={camera.url}
                        aiHint={`${volcano.name} volcano`}
                        type={camera.type}
                    />
                ))}
            </CardContent>
        </Card>
    </div>
  );
}

    
