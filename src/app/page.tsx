
"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ChevronDown,
  Thermometer,
  Wind,
  Loader2,
  Send
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { useVolcanoes } from "@/context/volcanoes-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


export default function DashboardPage() {
    const { volcanoes } = useVolcanoes();
    const [selectedVolcano, setSelectedVolcano] = useState(volcanoes[0]);
    const [analysisResult, setAnalysisResult] = useState<DetectVolcanicActivityOutput | null>(null);
    const [analysisInput, setAnalysisInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [summary, setSummary] = useState<string | null>(null);

    const handleVolcanoChange = (volcanoId: string) => {
        const volcano = volcanoes.find(v => v.id === volcanoId);
        if(volcano) {
            setSelectedVolcano(volcano);
            setAnalysisResult(null);
            setAnalysisInput('');
            setSummary(null);
        }
    };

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
                historicalContext: selectedVolcano.historicalContext,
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


  const alerts = [
    {
      id: "1",
      type: "Actividad Anómala",
      details: "Emisiones elevadas de gas SO2 detectadas.",
      time: "hace 2 minutos",
      severity: "advertencia",
    },
    {
      id: "2",
      type: "Precursor",
      details: "Temblores sísmicos menores registrados cerca del cráter.",
      time: "hace 15 minutos",
      severity: "info",
    },
    {
      id: "3",
      type: "Sistema",
      details: "Feed de cámara 'Cámara Cráter 1' restaurado.",
      time: "hace 1 hora",
      severity: "default",
    },
  ];

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Panel de Control
            </h1>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="text-xl">
                        {selectedVolcano.name}
                        <ChevronDown className="ml-2 h-5 w-5" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {volcanoes.map(volcano => (
                        <DropdownMenuItem key={volcano.id} onSelect={() => handleVolcanoChange(volcano.id)}>
                            {volcano.name}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
      
        <Card>
            <CardHeader>
                <CardTitle>Análisis de Volcán</CardTitle>
                <CardDescription>Pega una URL de imagen o video de YouTube para analizar la actividad del volcán.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex w-full items-center space-x-2">
                    <Input 
                        type="text" 
                        placeholder="Pega la URL aquí..."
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
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <div className="space-y-4 lg:col-span-4">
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
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Alertas Recientes</CardTitle>
            <CardDescription>
              Últimas notificaciones del sistema y de actividad.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {alerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell>
                      <div className="font-medium">{alert.type}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {alert.details}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={
                          alert.severity === "advertencia"
                            ? "destructive"
                            : "secondary"
                        }
                        className="capitalize"
                      >
                        {alert.severity}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-bold tracking-tight font-headline">
          Cámaras en Vivo
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {selectedVolcano.cameras.map((feed) => (
            <CameraFeed key={feed.id} {...feed} imageUrl={feed.url} aiHint={"volcano"} />
          ))}
        </div>
      </div>
    </div>
  );
}
