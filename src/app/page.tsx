
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/auto-analysis');
    }, [router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p>Redirigiendo al panel de análisis...</p>
    </div>
  );
}
