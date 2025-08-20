
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

export default function SettingsPage() {
  const [consensus, setConsensus] = useState(3);
  const [confidence, setConfidence] = useState(85);

  return (
    <div className="container p-4 mx-auto space-y-8 md:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Configuración</h1>
        <p className="text-muted-foreground">Gestiona las configuraciones de alerta y las preferencias del sistema.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Preferencias de Notificación</CardTitle>
            <CardDescription>Establece cómo recibes las alertas críticas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Dirección de Correo Electrónico</Label>
              <Input id="email" type="email" placeholder="tu@ejemplo.com" defaultValue="pablo.arce@outlook.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sms">Número de SMS</Label>
              <Input id="sms" type="tel" placeholder="+15551234567" defaultValue="+15558675309" />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="email-alerts" className="text-base">Alertas por Correo Electrónico</Label>
                <p className="text-sm text-muted-foreground">Recibe alertas para estados de 'Erupción' o 'Actividad Anómala'.</p>
              </div>
              <Switch id="email-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="sms-alerts" className="text-base">Alertas por SMS</Label>
                <p className="text-sm text-muted-foreground">Solo recibe SMS para alertas de estado de 'Erupción'.</p>
              </div>
              <Switch id="sms-alerts" />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="periodic-report" className="text-base">Reporte Periódico por Correo</Label>
                <p className="text-sm text-muted-foreground">Recibe un resumen por correo del estado de los volcanes cada 8 horas.</p>
              </div>
              <Switch id="periodic-report" />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                    <Label htmlFor="activity-alerts" className="text-base">Alertas de Actividad por Correo</Label>
                    <p className="text-sm text-muted-foreground">Recibe un correo si se detecta lava o ceniza.</p>
                </div>
                <Switch id="activity-alerts" defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Umbrales de Alerta</CardTitle>
            <CardDescription>Ajusta la sensibilidad para activar las alertas.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-8">
            <div>
              <Label>Consenso Temporal</Label>
              <p className="mb-4 text-sm text-muted-foreground">Número de fotogramas consecutivos en los que se debe detectar una anomalía antes de que se active una alerta.</p>
              <div className="flex items-center gap-4">
                <Slider value={[consensus]} max={10} step={1} onValueChange={(v) => setConsensus(v[0])} />
                <span className="text-lg font-bold">{consensus}</span>
              </div>
            </div>
            <div>
              <Label>Umbral de Confianza</Label>
              <p className="mb-4 text-sm text-muted-foreground">Puntuación de confianza mínima de la IA para considerar válida una detección.</p>
              <div className="flex items-center gap-4">
                <Slider value={[confidence]} max={100} step={1} onValueChange={(v) => setConfidence(v[0])} />
                <span className="text-lg font-bold">{confidence}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
