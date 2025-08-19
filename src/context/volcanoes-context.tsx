
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Camera = {
  id: string;
  name: string;
  url: string;
  status: "En línea" | "Fuera de línea" | "Advertencia";
  type: 'image' | 'video';
};

export type Volcano = {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  historicalContext: string;
  cameras: Camera[];
};

type VolcanoesContextType = {
  volcanoes: Volcano[];
  setVolcanoes: React.Dispatch<React.SetStateAction<Volcano[]>>;
};

const VolcanoesContext = createContext<VolcanoesContextType | undefined>(undefined);

const initialVolcanoes: Volcano[] = [
    {
      id: "1",
      name: "Volcán de Fuego",
      location: "Guatemala",
      lat: 14.4735,
      lng: -90.8808,
      historicalContext: "Volcán muy activo conocido por sus frecuentes explosiones de tipo vulcaniano.",
      cameras: [
        { id: "1-1", name: "Vista INSIVUMEH", url: "https://www.youtube.com/watch?v=ACS_YFPw58c", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "2",
      name: "Popocatépetl",
      location: "México",
      lat: 19.0236,
      lng: -98.6225,
      historicalContext: "Actividad estromboliana persistente con emisiones de ceniza y gases.",
      cameras: [
        { id: "2-1", name: "Webcams de México", url: "https://www.youtube.com/watch?v=rayKu7F6Ub4", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "3",
      name: "Etna",
      location: "Italia",
      lat: 37.7510,
      lng: 14.9934,
      historicalContext: "Volcán activo con erupciones frecuentes, tanto efusivas como explosivas, desde sus cráteres de la cumbre.",
      cameras: [
        { id: "3-1", name: "SkylineWebcams", url: "https://www.youtube.com/watch?v=b0vYIlg9BZM", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "4",
      name: "Kilauea",
      location: "Hawái, EE. UU.",
      lat: 19.4069,
      lng: -155.2834,
      historicalContext: "Conocido por sus erupciones de lava basáltica, creando flujos de lava que a menudo llegan al océano.",
      cameras: [
        { id: "4-1", name: "USGS", url: "https://www.youtube.com/watch?v=sTXKIz2NGvg", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "5",
      name: "Sakurajima",
      location: "Japón",
      lat: 31.5855,
      lng: 130.6575,
      historicalContext: "Volcán compuesto muy activo con persistentes erupciones vulcanianas que producen grandes nubes de ceniza.",
      cameras: [
        { id: "5-1", name: "MBC Live Camera", url: "https://www.youtube.com/watch?v=PeElJClXtzE", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "6",
      name: "Semeru",
      location: "Indonesia",
      lat: -8.1080,
      lng: 112.9220,
      historicalContext: "Uno de los volcanes más activos de Indonesia, conocido por sus frecuentes erupciones y flujos piroclásticos.",
      cameras: [
        { id: "6-1", name: "Semeru Volcano Stream", url: "https://www.youtube.com/watch?v=x_yG1LWkuwE", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "7",
      name: "Reventador",
      location: "Ecuador",
      lat: -0.0775,
      lng: -77.6561,
      historicalContext: "Volcán remoto y activo en los Andes, caracterizado por explosiones, flujos de lava y lahares.",
      cameras: [
        { id: "7-1", name: "IGEPN Stream", url: "https://www.youtube.com/watch?v=y2a4enA3glc", status: "En línea", type: 'video' },
      ],
    },
    {
        id: '8',
        name: 'Turrialba',
        location: 'Costa Rica',
        lat: 10.025,
        lng: -83.767,
        historicalContext: 'Conocido por sus erupciones freáticas y emisiones de ceniza que han afectado a la aviación.',
        cameras: [
            { id: '8-1', name: 'OVSICORI-UNA', url: 'https://www.ovsicori.una.ac.cr/index.php/vulcanologia/camara-volcanes-2/camara-2-v-turrialba', status: 'En línea', type: 'image' }
        ]
    },
    {
        id: '9',
        name: 'Irazú',
        location: 'Costa Rica',
        lat: 9.979,
        lng: -83.852,
        historicalContext: 'El volcán más alto de Costa Rica, conocido por su lago de cráter de color verde.',
        cameras: [
            { id: '9-1', name: 'OVSICORI-UNA', url: 'https://www.ovsicori.una.ac.cr/imgs/vulcanologia/camara_volcan_irazu/irazu_05.jpg', status: 'En línea', type: 'image' }
        ]
    },
    {
        id: '10',
        name: 'Villarrica',
        location: 'Chile',
        lat: -39.420,
        lng: -71.934,
        historicalContext: 'Uno de los volcanes más activos de Chile, con un lago de lava persistente en su cráter.',
        cameras: [
            { id: '10-1', name: 'POVI Stream', url: 'https://www.youtube.com/watch?v=b4Sty8oN53Y', status: 'En línea', type: 'video' }
        ]
    },
    {
        id: '11',
        name: 'Monte Santa Helena',
        location: 'Washington, EE. UU.',
        lat: 46.1914,
        lng: -122.1956,
        historicalContext: 'Famoso por su catastrófica erupción de 1980, ahora es monitoreado de cerca.',
        cameras: [
            { id: '11-1', name: 'US Forest Service', url: 'https://www.youtube.com/watch?v=K7p43Ie_Dx0', status: 'En línea', type: 'video' }
        ]
    },
    {
        id: '12',
        name: 'Península de Reykjanes',
        location: 'Islandia',
        lat: 63.88,
        lng: -22.35,
        historicalContext: 'Zona de intensa actividad volcánica reciente con múltiples fisuras y flujos de lava.',
        cameras: [
            { id: '12-1', name: 'RÚV', url: 'https://www.youtube.com/watch?v=Pi8wg2QYZbU', status: 'En línea', type: 'video' }
        ]
    },
    {
        id: '13',
        name: 'Monte Fuji',
        location: 'Japón',
        lat: 35.3606,
        lng: 138.7278,
        historicalContext: 'El pico más alto de Japón, un volcán activo pero con bajo riesgo de erupción actualmente.',
        cameras: [
            { id: '13-1', name: 'Live Fuji', url: 'https://www.youtube.com/watch?v=gsijDOHLTMk', status: 'En línea', type: 'video' }
        ]
    },
    {
        id: '14',
        name: 'Volcan Mayon',
        location: 'Filipinas',
        lat: 13.2566,
        lng: 123.6853,
        historicalContext: 'Famoso por su cono casi perfecto, es uno de los volcanes más activos de Filipinas, con erupciones de lava y flujos piroclásticos.',
        cameras: [
            { id: '14-1', name: 'ABS-CBN News', url: 'https://www.youtube.com/watch?v=C72Ug3aQXNk', status: 'En línea', type: 'video' }
        ]
    }
];

export function VolcanoesProvider({ children }: { children: ReactNode }) {
  const [volcanoes, setVolcanoes] = useState<Volcano[]>(initialVolcanoes);

  return (
    <VolcanoesContext.Provider value={{ volcanoes, setVolcanoes }}>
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
