"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Wand2 } from "lucide-react";

interface SummaryCardProps {
    summary: string | null;
    isLoading: boolean;
}

export function SummaryCard({ summary, isLoading }: SummaryCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Resumen de IA</CardTitle>
            <CardDescription>Resumen generado del estado volcánico actual.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {summary || "El resumen del análisis de la IA aparecerá aquí."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
