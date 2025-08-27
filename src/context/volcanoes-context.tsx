
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useRef } from "react";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { detectAvalancheRisk, type DetectAvalancheRiskOutput } from "@/ai/flows/detect-avalanche-risk";
import { sendActivityAlert } from "@/ai/flows/send-activity-alert";
import { getImageDataUri } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";


export type Camera = {
  id: string;
  name: string;
  url: string;
  status: "En línea" | "Fuera de línea" | "Advertencia";
  type: 'image' | 'video';
  previewImageUrl?: string;
};

export type Volcano = {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  googleEarthLink?: string;
  historicalContext: string;
  cameras: Camera[];
  emergencyNumbers: string[];
};

type AnalysisResult<T> = {
    result?: T;
    error?: string;
    timestamp: number;
}

type VolcanicActivityResult = AnalysisResult<DetectVolcanicActivityOutput>;
type AvalancheRiskResult = AnalysisResult<DetectAvalancheRiskOutput>;

type VolcanoesContextType = {
  volcanoes: Volcano[];
  setVolcanoes: React.Dispatch<React.SetStateAction<Volcano[]>>;
  volcanicActivityResults: Record<string, VolcanicActivityResult>;
  avalancheRiskResults: Record<string, AvalancheRiskResult>;
  currentVolcanoActivityIndex: number;
  currentAvalancheVolcanoIndex: number;
  volcanicInterval: number;
  avalancheInterval: number;
};

const VolcanoesContext = createContext<VolcanoesContextType | undefined>(undefined);

const initialVolcanoes: Volcano[] = [
    {
      id: "1",
      name: "Volcán de Fuego",
      location: "Guatemala",
      lat: 14.4735,
      lng: -90.8808,
      googleEarthLink: "https://earth.google.com/web/search/Volc%c3%a1n+de+Fuego,+Guatemala/@14.4716093,-90.88103286,3590.31129742a,7009.52461017d,35y,0h,0t,0r/data=CooBGlwSVgolMHg4NTg5MTc4OTEyNjZjMmMzOjB4MzYxZTdjZmY3YTM0MGY2MBmne_iNCvMsQCF3rjlRXLhWwCobVm9sY8OhbiBkZSBGdWVnbywgR3VhdGVtYWxhGAIgASImCiQJCggrU6PiQkARVU8QodTdQkAZm7Oal8IWLkAhtA25MNPjLUBCAggBOgMKATBCAggASg0I____________ARAA",
      historicalContext: "Volcán muy activo conocido por sus frecuentes explosiones de tipo vulcaniano.",
      cameras: [
        { id: "1-1", name: "Vista INSIVUMEH", url: "https://www.youtube.com/watch?v=ACS_YFPw58c", status: "En línea", type: 'video' },
      ],
      emergencyNumbers: ["Bomberos: 122 / 123", "Policía: 110", "CONRED: 119"],
    },
    {
      id: "2",
      name: "Popocatépetl",
      location: "México",
      lat: 19.0236,
      lng: -98.6225,
      historicalContext: "Actividad estromboliana persistente con emisiones de ceniza y gases.",
      cameras: [
        { id: "2-1", name: "Webcams de México", url: "https://www.youtube.com/watch?v=iFobl2M4ELo", status: "En línea", type: 'video' },
      ],
      emergencyNumbers: ["Emergencias: 911"],
    },
    {
      id: "3",
      name: "Etna",
      location: "Italia",
      lat: 37.7510,
      lng: 14.9934,
      googleEarthLink: "https://earth.google.com/web/search/Etna,+Castiglione+di+Sicilia,+Metropolitan+city+of+Catania,+Italy/@37.75181616,14.9947098,3254.74328691a,3366.27962227d,35y,0h,0t,0r/data=CiwiJgokCTMB5axp4kJAEWrSoQWb3UJAGeEyWKKtFi5AIcRewP2-4y1AQgIIAToDCgEwQgIIAEoNCP___________wEQAA",
      historicalContext: "Volcán activo con erupciones frecuentes, tanto efusivas como explosivas, desde sus cráteres de la cumbre.",
      cameras: [
        { id: "3-1", name: "SkylineWebcams", url: "https://www.youtube.com/watch?v=nTYBKJCqjH8", status: "En línea", type: 'video' },
      ],
      emergencyNumbers: ["Emergencia Única Europea: 112"],
    },
    {
      id: "4",
      name: "Kilauea",
      location: "Hawái, EE. UU.",
      lat: 19.4069,
      lng: -155.2834,
      googleEarthLink: "https://earth.google.com/web/search/K%c4%ablauea,+Hawaii,+USA/@19.40689255,-155.2833786,1036.12655329a,4248.823705d,35y,0h,0t,0r/data=CoQBGlYSUAolMHg3OTUzZGEwYWJhMzE3ZTBkOjB4MjA1YTJkZjk4NzMwMWI5Yhl_eRIiKmgzQCFcbP9vEWljwCoVS8SrbGF1ZWEsIEhhd2FpaSwgVVNBGAIgASImCiQJ65vv5toALUARn9ecThDiLEAZYEVCXjm0VsAhi9D_UIy8VsBCAggBOgMKATBCAggASg0I____________ARAA",
      historicalContext: "Conocido por sus erupciones de lava basáltica, creando flujos de lava que a menudo llegan al océano.",
      cameras: [
        { id: "4-1", name: "USGS", url: "https://www.youtube.com/watch?v=sTXKIz2NGvg", status: "En línea", type: 'video' },
      ],
      emergencyNumbers: ["Emergencias: 911"],
    },
    {
      id: "5",
      name: "Sakurajima",
      location: "Japón",
      lat: 31.5855,
      lng: 130.6575,
      googleEarthLink: "https://earth.google.com/web/search/Sakurajima,+Sakurajimaakamizuch%c5%8d,+Kagoshima,+Japan/@31.58333255,130.65,603.20094739a,3711.42091268d,35y,0h,0t,0r/data=CqIBGnQSbgolMHgzNTNlZjU3MjAwNmFlZDk3OjB4OTc2NWFkMTRjZjYxOGU5NBl1rb1PVZU_QCHNzMzMzFRgQCozU2FrdXJhamltYSwgU2FrdXJhamltYWFrYW1penVjaMWNLCBLYWdvc2hpbWEsIEphcGFuGAIgASImCiQJpDHYOwBsM0ARPK7zllNkM0AZxSce1ABoY8Ah9LDgCyJqY8BCAggBOgMKATBCAggASg0I____________ARAA",
      historicalContext: "Volcán compuesto muy activo con persistentes erupciones vulcanianas que producen grandes nubes de ceniza.",
      cameras: [
        { id: "5-1", name: "MBC Live Camera", url: "https://www.youtube.com/watch?v=PeElJClXtzE", status: "En línea", type: 'video' },
      ],
      emergencyNumbers: ["Policía: 110", "Bomberos/Ambulancia: 119"],
    },
    {
      id: "6",
      name: "Semeru",
      location: "Java Oriental, Indonesia",
      lat: -8.1080,
      lng: 112.9220,
      googleEarthLink: "https://earth.google.com/web/search/Semeru,+Ngampo,+Pasrujambe,+Lumajang+Regency,+East+Java,+Indonesia/@-8.1092729,112.9279417,3483.9792095a,7175.65867564d,35y,0h,0t,0r/data=CrIBGoMBEn0KJTB4MmRkNjNlODllMWQ4MTdiYjoweDljMTRkNGVkM2M0ODhmNTQZ8m52tSY3IMAhcoV3uQg7XEAqQlNlbWVydSwgTmdhbXBvLCBQYXNydWphbWJlLCBMdW1hamFuZyBSZWdlbmN5LCBFYXN0IEphdmEsIEluZG9uZXNpYRgCIAEiJgokCZM67vt2mD9AEUO0Rx4zkj9AGRd82DXDVWBAIYMdwWPWU2BAQgIIAToDCgEwQgIIAEoNCP___________wEQAA?authuser=0",
      historicalContext: "Uno de los volcanes más activos de Indonesia, conocido por sus frecuentes erupciones y flujos piroclásticos.",
      cameras: [
        { id: "6-1", name: "Semeru Volcano Stream", url: "https://www.youtube.com/watch?v=x_yG1LWkuwE", status: "En línea", type: 'video' },
      ],
      emergencyNumbers: ["Ambulancia: 118/119", "Búsqueda y Rescate: 115"],
    },
    {
        id: '12',
        name: 'Península de Reykjanes',
        location: 'Islandia',
        lat: 63.88,
        lng: -22.35,
        googleEarthLink: "https://earth.google.com/web/search/Reykjanes,+Iceland/@63.94064097,-22.24055489,169.43835816a,65363.20256329d,35y,0h,0t,0r/data=CoEBGlMSTQolMHg0OGQ2MDJkYmZkNWI5MTc3OjB4ZWY2MWI0YWQ2ZDEzOGI2ZhnuUF51LvVPQCEJoSh1bl02wCoSUmV5a2phbmVzLCBJY2VsYW5kGAIgASImCiQJGUqTa3YoIMARbIjdgW1HIMAZvt7HTXs_XEAhNqZdfUs3XEBCAggBOgMKATBCAggASg0I____________ARAA?authuser=0",
        historicalContext: 'Zona de intensa actividad volcánica reciente con múltiples fisuras y flujos de lava.',
        cameras: [
            { id: '12-1-a', name: 'RÚV', url: 'https://www.youtube.com/watch?v=Pi8wg2QYZbU', status: 'En línea', type: 'video' }
        ],
        emergencyNumbers: ["Emergencias: 112"],
    }
];

const DEFAULT_VOLCANIC_INTERVAL = 120; 
const DEFAULT_AVALANCHE_INTERVAL = 90; 

export function VolcanoesProvider({ children }: { children: ReactNode }) {
  const [volcanoes, setVolcanoes] = useState<Volcano[]>(initialVolcanoes);
  const [volcanicActivityResults, setVolcanicActivityResults] = useState<Record<string, VolcanicActivityResult>>({});
  const [avalancheRiskResults, setAvalancheRiskResults] = useState<Record<string, AvalancheRiskResult>>({});
  const [currentVolcanoActivityIndex, setCurrentVolcanoActivityIndex] = useState(0);
  const [currentAvalancheVolcanoIndex, setCurrentAvalancheVolcanoIndex] = useState(0);
  const [emails, setEmails] = useState<string[]>([]);
  const { toast } = useToast();
  const isMounted = useRef(true);

  const [volcanicInterval, setVolcanicInterval] = useState(DEFAULT_VOLCANIC_INTERVAL * 1000);
  const [avalancheInterval, setAvalancheInterval] = useState(DEFAULT_AVALANCHE_INTERVAL * 1000);
  const [areNotificationsSuspended, setAreNotificationsSuspended] = useState(false);

  useEffect(() => {
    isMounted.current = true;
    
    const loadSettings = () => {
      const storedEmails = localStorage.getItem("notification_emails");
      if (storedEmails) {
        setEmails(JSON.parse(storedEmails));
      } else {
        setEmails(["pablo.arce@outlook.com"]);
      }
      const storedVolcanicInterval = localStorage.getItem("volcanic_activity_interval");
      if (storedVolcanicInterval) {
        setVolcanicInterval(Math.max(10, JSON.parse(storedVolcanicInterval)) * 1000);
      }
      const storedAvalancheInterval = localStorage.getItem("avalanche_risk_interval");
      if (storedAvalancheInterval) {
        setAvalancheInterval(Math.max(10, JSON.parse(storedAvalancheInterval)) * 1000);
      }
      const storedSuspendedStatus = localStorage.getItem("notifications_suspended");
      if (storedSuspendedStatus) {
        setAreNotificationsSuspended(JSON.parse(storedSuspendedStatus));
      }
    };

    loadSettings();
    
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "notification_emails" || event.key === "volcanic_activity_interval" || event.key === "avalanche_risk_interval" || event.key === "notifications_suspended") {
        loadSettings();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => { 
      isMounted.current = false; 
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);


  const getYoutubeThumbnailUrl = (url: string) => {
    let videoId;
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'youtu.be') {
            videoId = urlObj.pathname.slice(1);
        } else if (urlObj.hostname.includes('youtube.com')) {
            videoId = urlObj.searchParams.get('v');
        }
    } catch (e) {
        console.error("Invalid YouTube URL:", e);
        return null;
    }
    return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null;
  };

  const handleVolcanicActivityAlert = useCallback(async (volcano: Volcano, camera: Camera, result: DetectVolcanicActivityOutput) => {
    if (areNotificationsSuspended) return;
    if ((result.volcanicState === 'anomalous_activity' || result.volcanicState === 'eruption') && emails.length > 0) {
        try {
            await sendActivityAlert({
                emails: emails,
                volcanoName: volcano.name,
                activityState: result.volcanicState,
                mapLink: volcano.googleEarthLink ?? `https://earth.google.com/web/search/${volcano.lat},${volcano.lng}`,
                videoLink: camera.url,
                explanation: result.explanation,
                emergencyNumbers: volcano.emergencyNumbers
            });
            toast({
                title: "Alerta de Actividad Enviada",
                description: `Se ha enviado una notificación para ${volcano.name} a ${emails.join(', ')}.`,
            });
        } catch (alertError: any) {
            console.error("Failed to send activity alert:", alertError);
            toast({
                title: "Error al Enviar Alerta",
                description: `No se pudo enviar la alerta para ${volcano.name}.`,
                variant: "destructive",
            });
        }
    }
  }, [emails, toast, areNotificationsSuspended]);

  const handleAvalancheRiskAlert = useCallback(async (volcano: Volcano, camera: Camera, result: DetectAvalancheRiskOutput) => {
    if (areNotificationsSuspended) return;
    if ((result.riskLevel === 'Considerable' || result.riskLevel === 'Alto') && emails.length > 0) {
        try {
            await sendActivityAlert({
                emails: emails,
                volcanoName: volcano.name,
                activityState: `Riesgo de Avalancha: ${result.riskLevel}`,
                mapLink: volcano.googleEarthLink ?? `https://earth.google.com/web/search/${volcano.lat},${volcano.lng}`,
                videoLink: camera.url,
                confidence: result.confidence,
                explanation: result.explanation,
                emergencyNumbers: volcano.emergencyNumbers
            });
            toast({
                title: "Alerta de Avalancha Enviada",
                description: `Se ha enviado una notificación para ${volcano.name} a ${emails.join(', ')}.`,
            });
        } catch (alertError: any) {
            console.error("Failed to send avalanche alert:", alertError);
            toast({
                title: "Error al Enviar Alerta",
                description: `No se pudo enviar la alerta de avalancha para ${volcano.name}.`,
                variant: "destructive",
            });
        }
    }
  }, [emails, toast, areNotificationsSuspended]);

  const performVolcanicActivityAnalysis = useCallback(async (volcanoIndex: number) => {
    if (!isMounted.current || volcanoes.length === 0) return;

    const volcano = volcanoes[volcanoIndex];
    if (!volcano || !volcano.cameras || volcano.cameras.length === 0) {
        setVolcanicActivityResults(prev => ({ ...prev, [volcano.id]: { error: `No hay cámaras configuradas para ${volcano?.name}.`, timestamp: Date.now() } }));
        return;
    }

    const camera = volcano.cameras[0];
    try {
        const analysisUrl = camera.type === 'video' ? getYoutubeThumbnailUrl(camera.url) : camera.url;
        if (!analysisUrl) throw new Error(`No se pudo obtener la imagen de vista previa para ${volcano.name}`);
        
        const dataUri = await getImageDataUri(analysisUrl);
        const result = await detectVolcanicActivity({ photoDataUri: dataUri, historicalContext: volcano.historicalContext });

        if (isMounted.current) {
            setVolcanicActivityResults(prev => ({ ...prev, [volcano.id]: { result, timestamp: Date.now() } }));
            await handleVolcanicActivityAlert(volcano, camera, result);
        }
    } catch (e: any) {
        if (isMounted.current) {
            setVolcanicActivityResults(prev => ({ ...prev, [volcano.id]: { error: e.message || "Ocurrió un error", timestamp: Date.now() } }));
        }
        console.error(e);
    }
  }, [volcanoes, handleVolcanicActivityAlert]);

  const performAvalancheRiskAnalysis = useCallback(async (volcanoIndex: number) => {
      if (!isMounted.current || volcanoes.length === 0) return;

      const volcano = volcanoes[volcanoIndex];
      if (!volcano || !volcano.cameras || volcano.cameras.length === 0) {
          setAvalancheRiskResults(prev => ({ ...prev, [volcano.id]: { error: `No hay cámaras configuradas para ${volcano?.name}.`, timestamp: Date.now() } }));
          return;
      }

      const camera = volcano.cameras[0];
      try {
          const analysisUrl = camera.type === 'video' ? getYoutubeThumbnailUrl(camera.url) : camera.url;
          if (!analysisUrl) throw new Error(`No se pudo obtener la imagen de vista previa para ${volcano.name}`);
          
          const dataUri = await getImageDataUri(analysisUrl);
          const result = await detectAvalancheRisk({ photoDataUri: dataUri, volcanoName: volcano.name, historicalContext: volcano.historicalContext });

          if (isMounted.current) {
              setAvalancheRiskResults(prev => ({ ...prev, [volcano.id]: { result, timestamp: Date.now() } }));
              await handleAvalancheRiskAlert(volcano, camera, result);
          }
      } catch (e: any) {
          if (isMounted.current) {
              setAvalancheRiskResults(prev => ({ ...prev, [volcano.id]: { error: e.message || "Ocurrió un error", timestamp: Date.now() } }));
          }
          console.error(e);
      }
  }, [volcanoes, handleAvalancheRiskAlert]);


  useEffect(() => {
    if (volcanoes.length === 0 || volcanicInterval <= 0) return;
  
    let volcanicTimeoutId: NodeJS.Timeout;
    const volcanicQueue = [...volcanoes.keys()];
  
    const processVolcanicQueue = async () => {
      if (!isMounted.current) return;
  
      if (volcanicQueue.length > 0) {
        const volcanoIndex = volcanicQueue.shift()!;
        setCurrentVolcanoActivityIndex(volcanoIndex);
        await performVolcanicActivityAnalysis(volcanoIndex);
        if (isMounted.current) {
          volcanicQueue.push(volcanoIndex); // Add it back to the end of the queue
          volcanicTimeoutId = setTimeout(processVolcanicQueue, volcanicInterval);
        }
      }
    };
  
    processVolcanicQueue();
  
    return () => clearTimeout(volcanicTimeoutId);
  
  }, [volcanoes.length, volcanicInterval, performVolcanicActivityAnalysis]);

  useEffect(() => {
    if (volcanoes.length === 0 || avalancheInterval <= 0) return;

    let avalancheTimeoutId: NodeJS.Timeout;
    const avalancheQueue = [...volcanoes.keys()];

    const processAvalancheQueue = async () => {
        if (!isMounted.current) return;

        if (avalancheQueue.length > 0) {
            const volcanoIndex = avalancheQueue.shift()!;
            setCurrentAvalancheVolcanoIndex(volcanoIndex);
            await performAvalancheRiskAnalysis(volcanoIndex);
            if (isMounted.current) {
                avalancheQueue.push(volcanoIndex); // Add it back to the end
                avalancheTimeoutId = setTimeout(processAvalancheQueue, avalancheInterval);
            }
        }
    };

    processAvalancheQueue();

    return () => clearTimeout(avalancheTimeoutId);
    
  }, [volcanoes.length, avalancheInterval, performAvalancheRiskAnalysis]);
  

  return (
    <VolcanoesContext.Provider value={{ volcanoes, setVolcanoes, volcanicActivityResults, avalancheRiskResults, currentVolcanoActivityIndex, currentAvalancheVolcanoIndex, volcanicInterval, avalancheInterval }}>
      {children}
    </VolcanoesContext.Provider>
  );
}

export function useVolcanoes() {
  const context = useContext(VolcanoesContext);
  if (context === undefined) {
    throw new Error("useVolcanoes must be used within a VolcanoesProvider");
  }
  return context;
}

    