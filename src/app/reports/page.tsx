
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, FileDown } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { useVolcanoes } from "@/context/volcanoes-context";
import { generatePdfReport } from "./actions";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export default function ReportsPage() {
    const { language } = useLanguage();
    const t = translations[language].reports;
    const { volcanoes, volcanicActivityResults } = useVolcanoes();
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleGenerateReport = async () => {
        setIsLoading(true);
        try {
            const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;
            
            const recentActivity = Object.entries(volcanicActivityResults)
                .filter(([_, result]) => result.timestamp >= twentyFourHoursAgo && result.result)
                .map(([volcanoId, result]) => {
                    const volcano = volcanoes.find(v => v.id === volcanoId);
                    return {
                        volcanoName: volcano?.name || 'Unknown',
                        state: result.result!.volcanicState,
                        explanation: result.result!.explanation,
                        timestamp: new Date(result.timestamp).toISOString()
                    };
                });

            if (recentActivity.length === 0) {
                toast({
                    title: t.noDataToast.title,
                    description: t.noDataToast.description,
                    variant: "destructive"
                });
                return;
            }
            
            const pdfBase64 = await generatePdfReport({
                activityData: recentActivity,
                language: language
            });

            const link = document.createElement("a");
            link.href = `data:application/pdf;base64,${pdfBase64}`;
            link.download = `volcanic_report_${new Date().toISOString().split('T')[0]}.pdf`;
            link.click();

            toast({
                title: t.successToast.title,
                description: t.successToast.description,
            });

        } catch (error: any) {
            console.error("Error generating report:", error);
            toast({
                title: t.errorToast.title,
                description: error.message || t.errorToast.description,
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };


  return (
    <div className="container p-4 mx-auto space-y-8 md:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>{t.generate.title}</CardTitle>
            <CardDescription>{t.generate.description}</CardDescription>
        </CardHeader>
        <CardContent>
            <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>{t.generate.alertTitle}</AlertTitle>
                <AlertDescription>
                   {t.generate.alertDescription}
                </AlertDescription>
            </Alert>
        </CardContent>
        <CardContent>
            <Button onClick={handleGenerateReport} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {t.generate.loadingButton}
                </>
              ) : (
                <>
                    <FileDown className="w-4 h-4 mr-2" />
                    {t.generate.button}
                </>
              )}
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
