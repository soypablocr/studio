
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

export default function DashboardPage() {
    const router = useRouter();
    const { language } = useLanguage();
    const t = translations[language].volcanoDetailPage;


    useEffect(() => {
        router.replace('/auto-analysis');
    }, [router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p>{t.redirecting}</p>
    </div>
  );
}
