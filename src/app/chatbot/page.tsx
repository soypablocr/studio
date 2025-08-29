
"use client";

import { Bot } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { ChatInterface } from "@/components/chatbot/chat-interface";
import { useVolcanoes } from "@/context/volcanoes-context";


export default function ChatbotPage() {
    const { language } = useLanguage();
    const t = translations[language].chatbot;
    const { volcanoes } = useVolcanoes();

    const volcanoesData = JSON.stringify(volcanoes, null, 2);

    return (
        <div className="flex flex-col h-full">
            <header className="p-4 border-b md:p-6">
                <div className="flex items-center gap-4">
                    <Bot className="w-8 h-8 text-primary" />
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight font-headline">
                            {t.title}
                        </h1>
                        <p className="text-muted-foreground">{t.description}</p>
                    </div>
                </div>
            </header>
            <main className="flex-1 overflow-hidden">
                <ChatInterface 
                    volcanoesData={volcanoesData} 
                    language={language}
                    translations={t.chat}
                />
            </main>
        </div>
    );
}
