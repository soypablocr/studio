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
        console.error("Failed to generate summary:", error);
        setSummary("Could not load summary. Please try again.");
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
            <CardTitle>AI Summary</CardTitle>
            <CardDescription>Generated overview of current volcanic status.</CardDescription>
        </div>
        <Button size="icon" variant="outline" onClick={generateSummary} disabled={isPending}>
            <Wand2 className={isPending ? "animate-pulse" : ""} />
            <span className="sr-only">Generate new summary</span>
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
