
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Camera = {
  id: string;
  name: string;
  url: string;
  status: string;
};

type CamerasContextType = {
  cameras: Camera[];
  setCameras: React.Dispatch<React.SetStateAction<Camera[]>>;
};

const CamerasContext = createContext<CamerasContextType | undefined>(undefined);

export function CamerasProvider({ children }: { children: ReactNode }) {
  const [cameras, setCameras] = useState<Camera[]>([
    { id: "cam1", name: "Irazú - Cráter Principal", url: "https://www.ovsicori.una.ac.cr/index.php/vulcanologia/camara-volcanes-2/camara-2-v-turrialba", status: "En línea" },
    { id: "cam2", name: "Poás - Vista Norte", url: "rtsp://...", status: "En línea" },
    { id: "cam3", name: "Turrialba - Cámara Térmica", url: "rtsp://...", status: "Fuera de línea" },
  ]);

  return (
    <CamerasContext.Provider value={{ cameras, setCameras }}>
      {children}
    </CamerasContext.Provider>
  );
}

export function useCameras() {
  const context = useContext(CamerasContext);
  if (context === undefined) {
    throw new Error("useCameras must be used within a CamerasProvider");
  }
  return context;
}
