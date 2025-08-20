
"use client";

import { useState } from "react";
import {
  Loader2,
  MapPin,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useVolcanoes, Volcano, Camera } from "@/context/volcanoes-context";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const { volcanoes } = useVolcanoes();
    const [isLoading, setIsLoading] = useState<string | null>(null); // Track loading by camera ID
    const router = useRouter();


    const handleAnalysis = (volcano: Volcano, camera: Camera) => {
      router.push('/analysis');
    };
    
    const openMaps = (lat: number, lng: number) => {
        window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
    }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Panel de Control Global
            </h1>
        </div>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Cámaras en Vivo de Volcanes</CardTitle>
              <CardDescription>Monitorea volcanes activos de todo el mundo. Para un análisis detallado, ve a la sección de "Análisis".</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {volcanoes.map(volcano => (
                  volcano.cameras.map(camera => (
                    <Card key={camera.id} className="overflow-hidden">
                        <CardHeader className="p-4">
                            <CardTitle className="text-lg">{volcano.name}</CardTitle>
                            <CardDescription>{volcano.location}</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 space-y-4">
                           <CameraFeed
                                name={camera.name}
                                status={camera.status}
                                imageUrl={camera.url}
                                aiHint={`${volcano.name} volcano`}
                                type={camera.type}
                           />
                           <div className="flex gap-2 p-4">
                                <Button 
                                    className="w-full"
                                    onClick={() => router.push('/analysis')}
                                >
                                    Ir a Análisis Manual
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => openMaps(volcano.lat, volcano.lng)}
                                >
                                    <MapPin className="w-4 h-4" />
                                    <span className="sr-only">Ver en mapa</span>
                                </Button>
                           </div>
                        </CardContent>
                    </Card>
                  ))
              ))}
          </CardContent>
      </Card>
    </div>
  );
}
