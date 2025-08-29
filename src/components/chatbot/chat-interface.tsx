
"use client"
import { useState, useRef, useEffect, useCallback } from "react";
import { chatWithVolcanoBot } from "@/ai/flows/chat-with-volcano-bot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, Loader2, Send, User } from "lucide-react";
import { type Message } from "@/types/chatbot";


interface ChatInterfaceProps {
    volcanoesData: string;
    language: 'es' | 'en';
    translations: {
        placeholder: string;
        initialMessage: string;
    }
}

export function ChatInterface({ volcanoesData, language, translations }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', content: [{ text: translations.initialMessage }] }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: "smooth"
            });
        }
    };
    
    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    
    // Update initial message when language changes
    useEffect(() => {
        setMessages([{ role: 'model', content: [{ text: translations.initialMessage }] }]);
    }, [translations.initialMessage]);


    const handleSend = useCallback(async () => {
        if (input.trim() === "" || isLoading) return;

        const userMessage: Message = { role: 'user', content: [{ text: input }] };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        try {
            // Prepare history for the AI, excluding the initial welcome message
            const historyForAI = newMessages.slice(1, -1).map(msg => ({
                role: msg.role,
                content: msg.content.map(part => ({ text: part.text })),
                isUser: msg.role === 'user'
            }));

            const response = await chatWithVolcanoBot({
                history: historyForAI,
                prompt: input,
                volcanoesData: volcanoesData,
                language: language
            });

            const botMessage: Message = { role: 'model', content: [{ text: response }] };
            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            console.error("Error calling chatbot AI:", error);
            const errorMessage: Message = { role: 'model', content: [{ text: 'Sorry, I encountered an error. Please try again.' }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading, messages, volcanoesData, language]);

    return (
        <div className="flex flex-col h-full p-4">
            <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef as any}>
                <div className="space-y-6">
                    {messages.map((message, index) => (
                        <div key={index} className={`flex items-start gap-4 ${message.role === 'user' ? 'justify-end' : ''}`}>
                            {message.role === 'model' && (
                                <Avatar className="w-8 h-8 border">
                                    <AvatarFallback><Bot /></AvatarFallback>
                                </Avatar>
                            )}
                            <div className={`max-w-md p-3 rounded-lg ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                <p className="text-sm whitespace-pre-wrap">{message.content.map(c => c.text).join('')}</p>
                            </div>
                             {message.role === 'user' && (
                                <Avatar className="w-8 h-8 border">
                                    <AvatarFallback><User /></AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                         <div className="flex items-start gap-4">
                            <Avatar className="w-8 h-8 border">
                                <AvatarFallback><Bot /></AvatarFallback>
                            </Avatar>
                             <div className="max-w-md p-3 rounded-lg bg-muted">
                                <Loader2 className="w-5 h-5 animate-spin"/>
                             </div>
                         </div>
                    )}
                </div>
            </ScrollArea>
            <div className="flex items-center gap-2 pt-4 mt-auto border-t">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={translations.placeholder}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    disabled={isLoading}
                    className="flex-1"
                />
                <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4"/>}
                    <span className="sr-only">Send</span>
                </Button>
            </div>
        </div>
    );
}
