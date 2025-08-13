
"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ChevronDown,
  Thermometer,
  Wind,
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

export default function DashboardPage() {
    const { volcanoes } = useVolcanoes();
    const [selectedVolcano, setSelectedVolcano] = useState(volcanoes[0]);

    const handleVolcanoChange = (volcanoId: string) => {
        const volcano = volcanoes.find(v => v.id === volcanoId);
        if(volcano) {
            setSelectedVolcano(volcano);
        }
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
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Nivel de Alerta"
          value="Naranja"
          description="Agitación Creciente"
          icon={AlertTriangle}
          iconColorClass="text-accent"
        />
        <StatCard
          title="Actividad Sísmica"
          value="Moderada"
          description="3.2 MMI prom."
          icon={Activity}
        />
        <StatCard
          title="Emisiones de Gas (SO₂)"
          value="1,200 t/día"
          description="+15% desde la última hora"
          icon={Wind}
        />
        <StatCard
          title="Temperatura del Cráter"
          value="350°C"
          description="Anomalía térmica detectada"
          icon={Thermometer}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <div className="space-y-4 lg:col-span-4">
           <SummaryCard />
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
            <CameraFeed key={feed.id} {...feed} imageUrl={"https://placehold.co/600x400.png"} aiHint={"volcano"} />
          ))}
        </div>
      </div>
    </div>
  );
}
