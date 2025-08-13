
"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Thermometer,
  Wind,
  Loader2,
  Send,
  Youtube,
  Image as ImageIcon
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Image from "next/image";

export default function DashboardPage() {
    const [analysisResult, setAnalysisResult] = useState<DetectVolcanicActivityOutput | null>(null);
    const [imageUrl, setImageUrl] = useState('');
    const [videoUrl, setVideoUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [summary, setSummary] = useState<string | null>(null);
    const [currentTab, setCurrentTab] = useState("image");

    const getYoutubeVideoId = (url: string) => {
        if (!url) return null;
        let videoId;
        if (url.includes('youtube.com/watch')) {
            videoId = new URL(url).searchParams.get('v');
        } else if (url.includes('youtu.be')) {
            videoId = new URL(url).pathname.split('/')[1];
        }
        return videoId;
    }

    const handleAnalysis = async (analysisInput: string) => {
        if (!analysisInput) return;
        
        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);
        setSummary(null);

        try {
            const result = await detectVolcanicActivity({
                photoDataUri: analysisInput,
                historicalContext: "El contexto histórico general se proporciona aquí. Adapte según sea necesario.",
            });
            setAnalysisResult(result);
            setSummary(result.explanation);
        } catch (e: any) {
             setError(e.message || "Ocurrió un error durante el análisis. Asegúrate de que la URL sea pública y accesible, o intenta con otra imagen.");
             console.error(e);
        } finally {
            setIsLoading(false);
        }
    };
    
    const videoId = getYoutubeVideoId(videoUrl);
    const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    const thumbnailUrl = videoId ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg` : null;

    const handleVideoAnalysis = () => {
        if (thumbnailUrl) {
            handleAnalysis(thumbnailUrl);
        } else {
            setError("URL de YouTube no válida. No se puede encontrar la miniatura para el análisis.");
        }
    }
    
    const volcanicStateTranslations: { [key: string]: string } = {
        normal: 'Normal',
        precursor: 'Precursor',
        anomalous_activity: 'Actividad Anómala',
        eruption: 'Erupción'
    };

    const handleTabChange = (value: string) => {
        setCurrentTab(value);
        setError(null);
        setAnalysisResult(null);
        setSummary(null);
        setImageUrl('');
        setVideoUrl('');
    };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Panel de Control
            </h1>
        </div>
      </div>
      
        <Tabs value={currentTab} onValueChange={handleTabChange}>
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="image">
                    <ImageIcon className="mr-2" />
                    Análisis de Imagen
                </TabsTrigger>
                <TabsTrigger value="video">
                    <Youtube className="mr-2" />
                    Análisis de Video
                </TabsTrigger>
            </TabsList>
            <TabsContent value="image">
                <Card>
                    <CardHeader>
                        <CardTitle>Análisis de Imagen de Volcán</CardTitle>
                        <CardDescription>Pega una URL de imagen pública para analizar la actividad del volcán.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex w-full items-center space-x-2">
                            <Input 
                                type="text" 
                                placeholder="Pega la URL de la imagen aquí..."
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAnalysis(imageUrl)}
                                disabled={isLoading}
                            />
                            <Button onClick={() => handleAnalysis(imageUrl)} disabled={isLoading || !imageUrl}>
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                Analizar
                            </Button>
                        </div>
                        {imageUrl && !isLoading && (
                            <div className="relative mt-4 overflow-hidden border rounded-lg aspect-video">
                                <Image src={imageUrl} alt="Vista previa de análisis" layout="fill" objectFit="contain" />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="video">
                 <Card>
                    <CardHeader>
                        <CardTitle>Análisis de Video de Volcán</CardTitle>
                        <CardDescription>Pega una URL de YouTube para analizar una miniatura del video.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex w-full items-center space-x-2">
                            <Input 
                                type="text" 
                                placeholder="Pega la URL del video de YouTube aquí..."
                                value={videoUrl}
                                onChange={(e) => setVideoUrl(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleVideoAnalysis()}
                                disabled={isLoading}
                            />
                             <Button onClick={handleVideoAnalysis} disabled={isLoading || !videoUrl}>
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                Analizar
                            </Button>
                        </div>
                        {embedUrl ? (
                            <div className="mt-4 overflow-hidden border rounded-lg aspect-video">
                                <iframe
                                    src={embedUrl}
                                    title="Reproductor de video de YouTube"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                ></iframe>
                            </div>
                        ) : videoUrl && !isLoading && (
                             <Alert variant="destructive" className="mt-4">
                                <AlertTriangle className="w-4 h-4" />
                                <AlertTitle>URL no válida</AlertTitle>
                                <AlertDescription>Por favor, introduce una URL válida de YouTube.</AlertDescription>
                            </Alert>
                        )}
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>

        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>Error de Análisis</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

      {(analysisResult || isLoading) && (
          <div className="mt-4 space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Nivel de Alerta"
              value={analysisResult ? volcanicStateTranslations[analysisResult.volcanicState] : "N/A"}
              description={analysisResult ? "Basado en el análisis" : "Esperando análisis"}
              icon={AlertTriangle}
              iconColorClass="text-accent"
            />
            <StatCard
              title="Pluma de Ceniza"
              value={analysisResult?.ashPlume ? "Detectada" : "No Detectada"}
              description={analysisResult ? "" : "Esperando análisis"}
              icon={Activity}
            />
            <StatCard
              title="Vapor/Gas"
              value={analysisResult?.steamGas ? "Detectado" : "No Detectado"}
              description={analysisResult ? "" : "Esperando análisis"}
              icon={Wind}
            />
            <StatCard
              title="Brillo de Lava"
              value={analysisResult?.lavaGlow ? "Detectado" : "No Detectado"}
              description={analysisResult ? "" : "Esperando análisis"}
              icon={Thermometer}
            />
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-4">
               <SummaryCard summary={summary} isLoading={isLoading} />
              <Card>
                <CardHeader>
                  <CardTitle>Tendencia de Actividad Volcánica</CardTitle>
                  <CardDescription>Últimas 24 horas</CardDescription>
                </CardHeader>
                <CardContent>
                  <ActivityChart />
                </CardContent>
              </Card>
            </div>
          </div>
          </div>
      )}
    </div>
  );
}
