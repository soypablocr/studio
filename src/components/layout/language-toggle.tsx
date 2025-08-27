
"use client";

import * as React from "react";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(language === "es" ? "en" : "es");
    };

    return (
        <Button variant="outline" onClick={toggleLanguage} className="flex items-center gap-2">
            <span className="text-2xl">
                {language === "es" ? "🇪🇸" : "🇬🇧"}
            </span>
            <span className="font-semibold">
                {language === "es" ? "Español" : "English"}
            </span>
        </Button>
    );
}
