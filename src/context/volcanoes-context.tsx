
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Camera = {
  id: string;
  name: string;
  url: string;
  status: "En línea" | "Fuera de línea" | "Advertencia";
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
        id: "volcan_irazu",
        name: "Irazú",
        location: "Costa Rica",
        historicalContext: "El Volcán Irazú es un estratovolcán activo complejo. Es el volcán más alto de Costa Rica. Es conocido por sus erupciones freáticas y su historial de actividad explosiva.",
        cameras: [
            { id: "cam1", name: "Irazú - Cráter Principal", url: "https://www.ovsicori.una.ac.cr/index.php/vulcanologia/camara-volcanes-2/camara-2-v-turrialba", status: "En línea" },
            { id: "cam2", name: "Irazú - Flanco Norte", url: "rtsp://...", status: "En línea" },
        ]
    },
    {
        id: "volcan_etna",
        name: "Etna",
        location: "Italia",
        historicalContext: "El Monte Etna es uno de los volcanes más activos del mundo y está en un estado de erupción casi constante. La actividad ocurre en la cumbre, donde hay cinco cráteres.",
        cameras: [
            { id: "cam3", name: "Etna - Cráteres de la Cumbre", url: "rtsp://...", status: "En línea" },
            { id: "cam4", name: "Etna - Valle del Bove", url: "rtsp://...", status: "Fuera de línea" },
        ]
    },
    {
        id: "volcan_stromboli",
        name: "Stromboli",
        location: "Italia",
        historicalContext: "Stromboli es conocido por sus erupciones pequeñas pero regulares que lanzan lava incandescente a varios cientos de metros de altura. Esta actividad ha estado ocurriendo durante al menos 2,000 años.",
        cameras: [
            { id: "cam5", name: "Stromboli - Sciara del Fuoco", url: "rtsp://...", status: "En línea" }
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
