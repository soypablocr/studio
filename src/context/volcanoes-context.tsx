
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

const initialVolcanoes: Volcano[] = [];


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
