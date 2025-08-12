"use client";

import { summarizeDashboard } from "@/ai/flows/summarize-dashboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Wand2 } from "lucide-react";
import { useEffect, useState, useTransition } from "react";

export function SummaryCard() {
  const [summary, setSummary] = useState("");
  const [isPending, startTransition] = useTransition();

  const generateSummary = () => {
    startTransition(async () => {
      try {
        const result = await summarizeDashboard({});
        setSummary(result.summary);
      } catch (error) {
        console.error("No se pudo generar el resumen:", error);
        setSummary("No se pudo cargar el resumen. Por favor, inténtalo de nuevo.");
      }
    });
  };

  useEffect(() => {
    generateSummary();
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Resumen de IA</CardTitle>
            <CardDescription>Resumen generado del estado volcánico actual.</CardDescription>
        </div>
        <Button size="icon" variant="outline" onClick={generateSummary} disabled={isPending}>
            <Wand2 className={isPending ? "animate-pulse" : ""} />
            <span className="sr-only">Generar nuevo resumen</span>
        </Button>
      </CardHeader>
      <CardContent>
        {isPending && !summary ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{summary}</p>
        )}
      </CardContent>
    </Card>
  );
}
