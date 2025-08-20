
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
        { id: "3-1", name: "SkylineWebcams", url: "https://www.youtube.com/watch?v=nTYBKJCqjH8", status: "En línea", type: 'video' },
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
      location: "Java Oriental, Indonesia",
      lat: -8.1080,
      lng: 112.9220,
      historicalContext: "Uno de los volcanes más activos de Indonesia, conocido por sus frecuentes erupciones y flujos piroclásticos.",
      cameras: [
        { id: "6-1", name: "Semeru Volcano Stream", url: "https://www.youtube.com/watch?v=x_yG1LWkuwE", status: "En línea", type: 'video' },
      ],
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
