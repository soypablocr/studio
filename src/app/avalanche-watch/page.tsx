
"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { AlertTriangle } from "lucide-react";

export default function AvalancheWatchPage() {
    const { language } = useLanguage();
    const t = translations[language].avalancheWatch;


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
          <CardTitle>Análisis de Avalanchas Desactivado</CardTitle>
          <CardDescription>
            Esta funcionalidad ha sido desactivada para evitar exceder la cuota de la API.
          </CardDescription>
        </CardHeader>
        <CardContent>
             <Alert variant="destructive">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>Funcionalidad en Pausa</AlertTitle>
                <AlertDescription>
                   El monitoreo automático de riesgo de avalancha ha sido desactivado para prevenir el exceso de solicitudes a la API. Para analizar una imagen, por favor utiliza la sección de "Análisis Manual".
                </AlertDescription>
            </Alert>
        </CardContent>
      </Card>
      
    </div>
  );
}
