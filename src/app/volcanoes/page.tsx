
"use client";

import {
  MapPin,
  LineChart
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useVolcanoes } from "@/context/volcanoes-context";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { useRouter } from "next/navigation";

export default function VolcanoesPage() {
    const { volcanoes } = useVolcanoes();
    const router = useRouter();

    const openMaps = (lat: number, lng: number) => {
        window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
    }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Cámaras de Volcanes
            </h1>
        </div>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Cámaras en Vivo</CardTitle>
              <CardDescription>Monitorea volcanes activos de todo el mundo. Para un análisis detallado, ve a la sección de "Análisis Auto".</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {volcanoes.map(volcano => (
                  volcano.cameras.map(camera => (
                    <Card key={camera.id} className="flex flex-col overflow-hidden">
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
                        </CardContent>
                        <CardFooter className="flex justify-end p-4 mt-auto">
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={() => openMaps(volcano.lat, volcano.lng)}
                                className="mr-2"
                            >
                                <MapPin className="w-4 h-4" />
                                <span className="sr-only">Ver en mapa</span>
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => router.push(`/volcano/${volcano.id}`)}
                            >
                                <LineChart className="w-4 h-4 mr-2" />
                                Ver Panel
                            </Button>
                       </CardFooter>
                    </Card>
                  ))
              ))}
          </CardContent>
      </Card>
    </div>
  );
}
