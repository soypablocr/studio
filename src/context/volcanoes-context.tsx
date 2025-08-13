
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
      historicalContext: "Volcán muy activo conocido por sus frecuentes explosiones de tipo vulcaniano.",
      cameras: [
        { id: "1-1", name: "Vista INSIVUMEH", url: "https://www.youtube.com/watch?v=1PyN-k3gA2U", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "2",
      name: "Popocatépetl",
      location: "México",
      historicalContext: "Actividad estromboliana persistente con emisiones de ceniza y gases.",
      cameras: [
        { id: "2-1", name: "Webcams de México", url: "https://www.youtube.com/watch?v=yQyPUMpA5-0", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "3",
      name: "Etna",
      location: "Italia",
      historicalContext: "Volcán activo con erupciones frecuentes, tanto efusivas como explosivas, desde sus cráteres de la cumbre.",
      cameras: [
        { id: "3-1", name: "SkylineWebcams", url: "https://www.youtube.com/watch?v=wzO40IcsL4c", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "4",
      name: "Kilauea",
      location: "Hawái, EE. UU.",
      historicalContext: "Conocido por sus erupciones de lava basáltica, creando flujos de lava que a menudo llegan al océano.",
      cameras: [
        { id: "4-1", name: "USGS Live", url: "https://www.usgs.gov/media/images/m-1cam-live-video-halema-uma-u-summit-overlook-0", status: "En línea", type: 'image' },
      ],
    },
    {
      id: "5",
      name: "Sakurajima",
      location: "Japón",
      historicalContext: "Volcán compuesto muy activo con persistentes erupciones vulcanianas que producen grandes nubes de ceniza.",
      cameras: [
        { id: "5-1", name: "MBC Live Camera", url: "https://www.youtube.com/watch?v=wM3n900oH_A", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "6",
      name: "Stromboli",
      location: "Italia",
      historicalContext: "Famoso por su actividad estromboliana casi continua, con pequeñas explosiones de lava.",
      cameras: [
        { id: "6-1", name: "Vista en Vivo", url: "https://www.youtube.com/watch?v=4yGmsdNU3sM", status: "En línea", type: 'video' },
      ],
    },
    {
      id: "7",
      name: "Reventador",
      location: "Ecuador",
      historicalContext: "Volcán remoto y activo en los Andes, caracterizado por explosiones, flujos de lava y lahares.",
      cameras: [
        { id: "7-1", name: "IGEPN Stream", url: "https://www.youtube.com/watch?v=y2a4enA3glc", status: "En línea", type: 'video' },
      ],
    },
    {
        id: '8',
        name: 'Turrialba',
        location: 'Costa Rica',
        historicalContext: 'Conocido por sus erupciones freáticas y emisiones de ceniza que han afectado a la aviación.',
        cameras: [
            { id: '8-1', name: 'OVSICORI-UNA', url: 'https://www.ovsicori.una.ac.cr/index.php/vulcanologia/camara-volcanes-2/camara-2-v-turrialba', status: 'En línea', type: 'image' }
        ]
    },
    {
        id: '9',
        name: 'Irazú',
        location: 'Costa Rica',
        historicalContext: 'El volcán más alto de Costa Rica, conocido por su lago de cráter de color verde.',
        cameras: [
            { id: '9-1', name: 'OVSICORI-UNA', url: 'https://www.ovsicori.una.ac.cr/imgs/vulcanologia/camara_volcan_irazu/irazu_05.jpg', status: 'En línea', type: 'image' }
        ]
    },
    {
        id: '10',
        name: 'Villarrica',
        location: 'Chile',
        historicalContext: 'Uno de los volcanes más activos de Chile, con un lago de lava persistente en su cráter.',
        cameras: [
            { id: '10-1', name: 'POVI Stream', url: 'https://www.youtube.com/watch?v=b4Sty8oN53Y', status: 'En línea', type: 'video' }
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

