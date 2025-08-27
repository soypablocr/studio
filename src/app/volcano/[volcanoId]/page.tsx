
"use client";

import { useEffect, useState } from "react";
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
import { Activity, Thermometer, Wind, Waves, Mountain, Newspaper, Loader2 } from "lucide-react";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { getVolcanoNews, GetVolcanoNewsOutput } from "@/ai/flows/get-volcano-news";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

function NewsSection({ volcanoName }: { volcanoName: string }) {
    const [news, setNews] = useState<GetVolcanoNewsOutput | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { language } = useLanguage();
    const t = translations[language].volcanoDetailPage;


    useEffect(() => {
        async function fetchNews() {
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
        }
        
        if (volcanoName) {
            fetchNews();
            const intervalId = setInterval(fetchNews, 24 * 60 * 60 * 1000); // 24 hours
            return () => clearInterval(intervalId);
        }
    }, [volcanoName, t.newsFetchError]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Newspaper className="w-6 h-6" />
                    {t.recentNews}
                </CardTitle>
                <CardDescription>{t.recentNewsDescription.replace('{volcanoName}', volcanoName)}</CardDescription>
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
                {error && <p className="text-sm text-destructive">{error}</p>}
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
                            <p className="text-sm text-muted-foreground">{t.noRecentNews}</p>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}


export default function VolcanoDetailPage() {
  const { volcanoes } = useVolcanoes();
  const params = useParams();
  const volcanoId = params.volcanoId as string;
  const [volcano, setVolcano] = useState<Volcano | undefined | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { language } = useLanguage();
  const t = translations[language].volcanoDetailPage;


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
                value={t.seismicLevelValue}
                description={t.seismicLevelDescription}
                icon={Waves}
            />
            <StatCard
                title={t.so2Emission}
                value={t.so2EmissionValue}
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
                        <ActivityChart />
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
