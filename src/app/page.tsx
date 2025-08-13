
"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Thermometer,
  Wind,
  Loader2,
  Send
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


export default function DashboardPage() {
    const [analysisResult, setAnalysisResult] = useState<DetectVolcanicActivityOutput | null>(null);
    const [analysisInput, setAnalysisInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [summary, setSummary] = useState<string | null>(null);

    const handleAnalysis = async () => {
        if (!analysisInput) return;
        
        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);
        setSummary(null);

        try {
            // Basic URL validation
            const isUrl = analysisInput.startsWith('http');
            let photoDataUri = analysisInput;

            if (isUrl) {
                // For simplicity, we'll ask the user to provide a data URI for non-cors friendly images for now.
                // In a real app, you'd handle image fetching and conversion on a server.
                const response = await fetch(analysisInput);
                if (!response.ok) {
                    throw new Error("No se pudo obtener la imagen de la URL.");
                }
                const blob = await response.blob();
                photoDataUri = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result as string);
                    reader.onerror = reject;
                    reader.readAsDataURL(blob);
                });
            }


            const result = await detectVolcanicActivity({
                photoDataUri: photoDataUri,
                historicalContext: "El contexto histórico general se proporciona aquí. Adapte según sea necesario.",
            });
            setAnalysisResult(result);
            setSummary(result.explanation);
        } catch (e: any) {
             setError(e.message || "Ocurrió un error durante el análisis. Inténtalo de nuevo.");
             console.error(e);
        } finally {
            setIsLoading(false);
        }
    };
    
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
            Panel de Control
            </h1>
        </div>
      </div>
      
        <Card>
            <CardHeader>
                <CardTitle>Análisis de Volcán</CardTitle>
                <CardDescription>Pega una URL de imagen para analizar la actividad del volcán.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex w-full items-center space-x-2">
                    <Input 
                        type="text" 
                        placeholder="Pega la URL de la imagen aquí..."
                        value={analysisInput}
                        onChange={(e) => setAnalysisInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAnalysis()}
                    />
                    <Button onClick={handleAnalysis} disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                        Analizar
                    </Button>
                </div>
                 {error && (
                    <Alert variant="destructive" className="mt-4">
                        <AlertTriangle className="w-4 h-4" />
                        <AlertTitle>Error de Análisis</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
            </CardContent>
        </Card>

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
  );
}
