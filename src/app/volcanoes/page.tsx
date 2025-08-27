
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
import { useVolcanoes, Volcano } from "@/context/volcanoes-context";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

export default function VolcanoesPage() {
    const { volcanoes } = useVolcanoes();
    const router = useRouter();
    const { language } = useLanguage();
    const t = translations[language].volcanoesPage;


    const openEarth = (volcano: Volcano) => {
        const url = volcano.googleEarthLink ?? `https://earth.google.com/web/search/${volcano.lat},${volcano.lng}`;
        window.open(url, '_blank');
    }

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
              <CardTitle>{t.liveCameras}</CardTitle>
              <CardDescription>{t.description}</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {volcanoes.map(volcano => (
                <Card key={volcano.id} className="flex flex-col overflow-hidden">
                    <CardHeader className="p-4">
                        <CardTitle className="text-lg">{volcano.name}</CardTitle>
                        <CardDescription>{volcano.location}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow p-0 space-y-4">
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
                    <CardFooter className="flex justify-end p-4 mt-auto">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => openEarth(volcano)}
                            className="mr-2"
                        >
                            <MapPin className="w-4 h-4" />
                            <span className="sr-only">{t.viewOnMap}</span>
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => router.push(`/volcano/${volcano.id}`)}
                        >
                            <LineChart className="w-4 h-4 mr-2" />
                            {t.viewPanel}
                        </Button>
                   </CardFooter>
                </Card>
              ))}
          </CardContent>
      </Card>
    </div>
  );
}
