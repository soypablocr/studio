
"use client";

import { useVolcanoes, Volcano, Camera } from "@/context/volcanoes-context";
import { useParams, notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { Activity, Thermometer, Wind, Waves, Mountain } from "lucide-react";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";

export default function VolcanoDetailPage() {
  const { volcanoes } = useVolcanoes();
  const params = useParams();
  const volcanoId = params.volcanoId;

  const volcano = volcanoes.find((v) => v.id === volcanoId);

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
                title="Nivel Sísmico"
                value="Bajo"
                description="Última hora"
                icon={Waves}
            />
            <StatCard
                title="Emisión de SO₂"
                value="250 t/día"
                description="Promedio diario"
                icon={Wind}
            />
            <StatCard
                title="Deformación"
                value="+0.5 cm"
                description="Últimas 24h"
                icon={Activity}
            />
            <StatCard
                title="Anomalía Térmica"
                value="Leve"
                description="Detectada en cráter"
                icon={Thermometer}
                iconColorClass="text-accent"
            />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
                <CardHeader>
                <CardTitle>Tendencia de Actividad Volcánica</CardTitle>
                <CardDescription>Últimas 24 horas (datos de ejemplo)</CardDescription>
                </CardHeader>
                <CardContent>
                    <ActivityChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Contexto Histórico</CardTitle>
                    <CardDescription>Información relevante sobre el comportamiento del volcán.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{volcano.historicalContext}</p>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Cámaras en Vivo</CardTitle>
                <CardDescription>Monitoreo en tiempo real del volcán.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-2">
                {volcano.cameras.map(camera => (
                    <CameraFeed
                        key={camera.id}
                        name={camera.name}
                        status={camera.status}
                        imageUrl={camera.url}
                        aiHint={`${volcano.name} volcano`}
                        type={camera.type}
                    />
                ))}
            </CardContent>
        </Card>
    </div>
  );
}
