
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useRef } from "react";
import { analyzeVolcanoImage, type AnalyzeVolcanoImageOutput } from "@/ai/flows/analyze-volcano-image";
import { sendActivityAlert } from "@/ai/flows/send-activity-alert";
import { getImageDataUri } from "@/app/actions";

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

type VolcanicActivityResult = {
    result?: AnalyzeVolcanoImageOutput['volcanicActivity'];
    error?: string;
    timestamp: number;
    isLoading?: boolean;
}
type AvalancheRiskResult = {
    result?: AnalyzeVolcanoImageOutput['avalancheRisk'];
    error?: string;
    timestamp: number;
    isLoading?: boolean;
}

type VolcanoesContextType = {
  volcanoes: Volcano[];
  setVolcanoes: React.Dispatch<React.SetStateAction<Volcano[]>>;
  volcanicActivityResults: Record<string, VolcanicActivityResult>;
  avalancheRiskResults: Record<string, AvalancheRiskResult>;
  runAnalysisForVolcano: (volcanoId: string) => Promise<void>;
  isLoading: boolean;
  isAnalysisPaused: boolean;
  pauseAnalysis: () => void;
  resumeAnalysis: () => void;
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
        { id: "4-1", name: "USGS", url: "https://www.youtube.com/watch?v=BqmpkUdMtyA", status: "En línea", type: 'video' },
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
      id: "7",
      name: "Monte Fuji",
      location: "Japón",
      lat: 35.3606,
      lng: 138.7278,
      googleEarthLink: "https://earth.google.com/web/search/Mount+Fuji,+Japan/@35.36239,138.73055,3018.6a,13919.7d,35y,0h,0t,0r/data=CjASLhIgN2MxMWEwYTMxZDI1MTFlN2FjMDNkMzk4ZGRjYWU2MTQiCG92ZXJ2aWV3",
      historicalContext: "Estratovolcán icónico y el pico más alto de Japón. Su última erupción registrada fue en 1707. Aunque actualmente está inactivo, se considera un volcán activo con potencial eruptivo.",
      cameras: [
        { id: "7-1", name: "Fujigoko TV", url: "https://www.youtube.com/watch?v=Sv9hcJ3k5h4", status: "En línea", type: 'video' }
      ],
      emergencyNumbers: ["Policía: 110", "Bomberos/Ambulancia: 119"],
    },
    {
      id: "8",
      name: "Krakatoa",
      location: "Indonesia",
      lat: -6.1021,
      lng: 105.4230,
      googleEarthLink: "https://earth.google.com/web/search/Krakatoa,+Sunda+Strait,+Indonesia/@-6.1021,105.423,1000a,2000d,35y,0h,0t,0r/data=ClcVIgokMHgzZTJkMmEyYzY3Mjc5MmRkOjB4MjM5MGRjY2M2YzVjODQyMRl9QgFQX5hFQCFA4cAK2YlYwCoYS3Jha2F0b2EsIFN1bmRhIFN0cmFpdCwgSW5kb25lc2lhGAIgASgC",
      historicalContext: "Famoso por su catastrófica erupción de 1883, una de las más mortíferas y destructivas de la historia registrada. La isla actual, Anak Krakatau ('Hijo de Krakatoa'), se formó en 1927 y es un sitio de estudio de vulcanismo.",
      cameras: [
        { id: "8-1", name: "CCTV Anak Krakatau", url: "https://www.youtube.com/watch?v=P_0K1-yvT-A", status: "En línea", type: 'video' }
      ],
      emergencyNumbers: ["Ambulancia: 118/119", "Búsqueda y Rescate: 115"],
    },
    {
      id: "9",
      name: "Monte Santa Helena",
      location: "Washington, EE. UU.",
      lat: 46.1912,
      lng: -122.1944,
      googleEarthLink: "https://earth.google.com/web/search/Mount+St.+Helens,+Washington,+USA/@46.1912,-122.1944,2500a,5000d,35y,0h,0t,0r/data=CoYBGk4SRAolMHg1NDk2YjBkMzFlZTU4ZmY5OjB4ZjhlOTExYjE4ZWIxOTg4ZBl0L888L8hAQCEf1F_z0s9fwCoaTW91bnQgU3QuIEhlbGVucywgV2FzaGluZ3RvbiwgVVNBGAIgASgC",
      historicalContext: "Conocido por su devastadora erupción de 1980, que redujo su cumbre y causó la mayor avalancha de escombros en la historia registrada. Permanece como un volcán activo y es monitoreado de cerca.",
      cameras: [
        { id: "9-1", name: "USGS Mount St. Helens", url: "https://www.ovsicori.una.ac.cr/vulcanologia/camaras-volcanes/volcan-turrialba", status: "En línea", type: 'image' }
      ],
      emergencyNumbers: ["Emergencias: 911"],
    },
    {
      id: "10",
      name: "Monte Pinatubo",
      location: "Filipinas",
      lat: 15.1419,
      lng: 120.3508,
      googleEarthLink: "https://earth.google.com/web/search/Mount+Pinatubo,+Philippines/@15.1419,120.3508,1500a,4000d,35y,0h,0t,0r/data=CjESLRIgN2E2ZTY2ZjY0MjM5MTFlN2JmYjNkMzk4ZGRjYWU2MTQiCG92ZXJ2aWV3",
      historicalContext: "Su erupción en 1991 fue la segunda más grande del siglo XX, produciendo flujos piroclásticos masivos y lahares, y tuvo un efecto de enfriamiento global. Ahora tiene un lago de cráter.",
      cameras: [
        { id: "10-1", name: "PHIVOLCS Pinatubo", url: "https://www.youtube.com/watch?v=wissL-2a_Sg", status: "En línea", type: 'video' }
      ],
      emergencyNumbers: ["Emergencias Nacionales: 911"],
    },
    {
      id: "11",
      name: "Cotopaxi",
      location: "Ecuador",
      lat: -0.6806,
      lng: -78.4378,
      googleEarthLink: "https://earth.google.com/web/search/Cotopaxi,+Ecuador/@-0.6806,-78.4378,5900a,8000d,35y,0h,0t,0r/data=ClcVIgokMHgzYTBhNWU1OTAwMDAwMDAwOjB4N2Q0M2U5N2YxNjM3M2E5ZBlbof22Rcd_wCEtG5g_V8xfwCoQQ290b3BheGksIEVjdWFkb3IYASABKAM",
      historicalContext: "Uno de los volcanes activos más altos del mundo. Sus erupciones históricas han producido lahares (flujos de lodo y escombros) que han viajado más de 100 km, representando un alto riesgo para la población cercana.",
      cameras: [
        { id: "11-1", name: "IGEPN Cotopaxi", url: "https://www.youtube.com/watch?v=N6t5_t_yJ-0", status: "En línea", type: 'video' }
      ],
      emergencyNumbers: ["Sistema Integrado de Seguridad: 911"],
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


const getYoutubeThumbnailUrl = (url: string) => {
    if (!url) return null;
    let videoId;
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'youtu.be') {
            videoId = urlObj.pathname.slice(1);
        } else if (urlObj.hostname.includes('youtube.com')) {
            videoId = urlObj.searchParams.get('v');
        }
    } catch (e) {
        return null;
    }
    return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null;
};

export function VolcanoesProvider({ children }: { children: ReactNode }) {
  const [volcanoes, setVolcanoes] = useState<Volcano[]>(initialVolcanoes);
  const [volcanicActivityResults, setVolcanicActivityResults] = useState<Record<string, VolcanicActivityResult>>({});
  const [avalancheRiskResults, setAvalancheRiskResults] = useState<Record<string, AvalancheRiskResult>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalysisPaused, setIsAnalysisPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const pauseAnalysis = useCallback(() => setIsAnalysisPaused(true), []);
  const resumeAnalysis = useCallback(() => setIsAnalysisPaused(false), []);


  const handleVolcanicActivityAlert = useCallback(async (volcano: Volcano, result: AnalyzeVolcanoImageOutput['volcanicActivity']) => {
      const isSuspended = JSON.parse(localStorage.getItem("notifications_suspended") || "false");
      if (isSuspended) return;

      const emails = JSON.parse(localStorage.getItem("notification_emails") || "[]");
      if (emails.length === 0) return;
      
      const criticalStates = ['anomalous_activity', 'eruption'];
      if (criticalStates.includes(result.volcanicState)) {
          try {
              await sendActivityAlert({
                  emails: emails,
                  volcanoName: volcano.name,
                  activityState: result.volcanicState,
                  explanation: result.explanation,
                  mapLink: volcano.googleEarthLink ?? `https://earth.google.com/web/search/${volcano.lat},${volcano.lng}`,
                  videoLink: volcano.cameras[0]?.url,
                  emergencyNumbers: volcano.emergencyNumbers,
                  isSuspended: isSuspended,
              });
          } catch (error) {
              console.error("Failed to send volcanic activity alert:", error);
          }
      }
  }, []);

  const handleAvalancheRiskAlert = useCallback(async (volcano: Volcano, result: AnalyzeVolcanoImageOutput['avalancheRisk']) => {
    const isSuspended = JSON.parse(localStorage.getItem("notifications_suspended") || "false");
    if (isSuspended) return;

    const emails = JSON.parse(localStorage.getItem("notification_emails") || "[]");
    if (emails.length === 0) return;

    const criticalStates = ['Considerable', 'Alto'];
    if (criticalStates.includes(result.riskLevel) && (result.confidence > 0.6)) {
        try {
            await sendActivityAlert({
                emails: emails,
                volcanoName: volcano.name,
                activityState: `Riesgo de Avalancha ${result.riskLevel}`,
                explanation: result.explanation,
                confidence: result.confidence,
                mapLink: volcano.googleEarthLink ?? `https://earth.google.com/web/search/${volcano.lat},${volcano.lng}`,
                videoLink: volcano.cameras[0]?.url,
                emergencyNumbers: volcano.emergencyNumbers,
                isSuspended: isSuspended,
            });
        } catch (error) {
            console.error("Failed to send avalanche risk alert:", error);
        }
    }
  }, []);

  const runAnalysisForVolcano = useCallback(async (volcanoId: string) => {
    const volcano = volcanoes.find(v => v.id === volcanoId);
    if (!volcano || volcano.cameras.length === 0) return;

    setVolcanicActivityResults(prev => ({ ...prev, [volcano.id]: { ...prev[volcano.id], isLoading: true, error: undefined, timestamp: Date.now() } }));
    setAvalancheRiskResults(prev => ({ ...prev, [volcano.id]: { ...prev[volcano.id], isLoading: true, error: undefined, timestamp: Date.now() } }));

    const camera = volcano.cameras[0];
    const imageUrl = camera.type === 'video' ? getYoutubeThumbnailUrl(camera.url) : camera.url;
    
    if (!imageUrl) {
        const errorMsg = "Invalid camera URL";
        setVolcanicActivityResults(prev => ({ ...prev, [volcano.id]: { error: errorMsg, isLoading: false, timestamp: Date.now() } }));
        setAvalancheRiskResults(prev => ({ ...prev, [volcano.id]: { error: errorMsg, isLoading: false, timestamp: Date.now() } }));
        return;
    };

    try {
        const photoDataUri = await getImageDataUri(imageUrl);
        const result = await analyzeVolcanoImage({
            photoDataUri,
            volcanoName: volcano.name,
            historicalContext: volcano.historicalContext
        });
        
        setVolcanicActivityResults(prev => ({ ...prev, [volcano.id]: { result: result.volcanicActivity, isLoading: false, timestamp: Date.now() } }));
        setAvalancheRiskResults(prev => ({ ...prev, [volcano.id]: { result: result.avalancheRisk, isLoading: false, timestamp: Date.now() } }));
        
        await handleVolcanicActivityAlert(volcano, result.volcanicActivity);
        await handleAvalancheRiskAlert(volcano, result.avalancheRisk);

    } catch (error: any) {
        console.error(`Error analyzing ${volcano.name}:`, error);
        const errorMessage = error.message || "An unknown error occurred.";
        setVolcanicActivityResults(prev => ({ ...prev, [volcano.id]: { error: errorMessage, isLoading: false, timestamp: Date.now() } }));
        setAvalancheRiskResults(prev => ({ ...prev, [volcano.id]: { error: errorMessage, isLoading: false, timestamp: Date.now() } }));
    }
  }, [volcanoes, handleVolcanicActivityAlert, handleAvalancheRiskAlert]);

    const runFullAnalysisCycle = useCallback(async () => {
        setIsLoading(true);
        console.log("Iniciando ciclo de análisis completo...");
        for (const volcano of volcanoes) {
            if (isAnalysisPaused) {
                console.log("Ciclo de análisis pausado.");
                break;
            }
            await runAnalysisForVolcano(volcano.id);
            // Short delay between API calls to be safe
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
        console.log("Ciclo de análisis completo finalizado.");
        setIsLoading(false);
    }, [volcanoes, runAnalysisForVolcano, isAnalysisPaused]);

    useEffect(() => {
        const getInterval = () => {
            if (typeof window !== "undefined") {
                const storedInterval = localStorage.getItem('analysis_interval');
                return storedInterval ? parseInt(storedInterval, 10) * 1000 : 7 * 60 * 1000;
            }
            return 7 * 60 * 1000; // 7 minutes default
        };

        const analysisLoop = () => {
            if (!isAnalysisPaused) {
                runFullAnalysisCycle();
            }
            // Schedule next run
            if (timerRef.current) clearTimeout(timerRef.current);
            timerRef.current = setTimeout(analysisLoop, getInterval());
        };

        // Start the first cycle
        analysisLoop();

        const handleStorageChange = () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            timerRef.current = setTimeout(analysisLoop, getInterval());
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [runFullAnalysisCycle, isAnalysisPaused]);


  return (
    <VolcanoesContext.Provider value={{ 
        volcanoes, 
        setVolcanoes, 
        volcanicActivityResults, 
        avalancheRiskResults, 
        runAnalysisForVolcano,
        isLoading,
        isAnalysisPaused,
        pauseAnalysis,
        resumeAnalysis,
    }}>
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

    

    
