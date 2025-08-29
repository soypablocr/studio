
"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Download, FileText } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { useVolcanoes } from "@/context/volcanoes-context";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { generateReport } from "@/ai/flows/generate-report";
import { Separator } from "@/components/ui/separator";
import type { GenerateReportInput, GenerateReportOutput } from "@/types";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { AvalancheRiskChart } from "@/components/dashboard/avalanche-risk-chart";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";


const generateActivityData = () => {
    const data = [];
    const times = ["12 AM", "3 AM", "6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"];
    for (const time of times) {
        data.push({
            time: time,
            tremors: Math.floor(Math.random() * 40) + 5,
            so2: Math.floor(Math.random() * 1200) + 100,
        });
    }
    return data;
};

export default function ReportsPage() {
    const { language } = useLanguage();
    const t = translations[language].reports;
    const { volcanoes, volcanicActivityResults } = useVolcanoes();
    const [isLoading, setIsLoading] = useState(false);
    const [reportContent, setReportContent] = useState<GenerateReportOutput | null>(null);
    const [reportInput, setReportInput] = useState<GenerateReportInput | null>(null);
    const [selectedVolcanoId, setSelectedVolcanoId] = useState<string>("all");
    const { toast } = useToast();
    
    const activityChartData = useMemo(() => generateActivityData(), []);

    const handleGenerateReport = async () => {
        setIsLoading(true);
        setReportContent(null);
        setReportInput(null);
        try {
            const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;
            
            const allRecentActivity = Object.entries(volcanicActivityResults)
                .filter(([_, result]) => result.timestamp >= twentyFourHoursAgo && result.result);
            
            let filteredActivity = allRecentActivity;
            let volcanoName: string | undefined;

            if (selectedVolcanoId !== "all") {
                filteredActivity = allRecentActivity.filter(([volcanoId, _]) => volcanoId === selectedVolcanoId);
                const selectedVolcano = volcanoes.find(v => v.id === selectedVolcanoId);
                volcanoName = selectedVolcano?.name;
            }

            const activityData = filteredActivity.map(([volcanoId, result]) => {
                    const volcano = volcanoes.find(v => v.id === volcanoId);
                    return {
                        volcanoName: volcano?.name || 'Unknown',
                        state: result.result!.volcanicState,
                        explanation: result.result!.explanation,
                        timestamp: new Date(result.timestamp).toISOString()
                    };
            });

            if (activityData.length === 0) {
                toast({
                    title: t.noDataToast.title,
                    description: t.noDataToast.description,
                    variant: "destructive"
                });
                setIsLoading(false);
                return;
            }
            
            const input: GenerateReportInput = {
                activityData: activityData,
                language: language,
                volcanoName: volcanoName
            };
            
            const content = await generateReport(input);
            setReportContent(content);
            setReportInput(input);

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
    
    const handleDownloadPdf = () => {
        const input = document.getElementById('report-preview');
        if (input) {
            setIsLoading(true);
            html2canvas(input, {
                scale: 2,
                useCORS: true,
                logging: false, 
            }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const ratio = canvasWidth / pdfWidth;
                const imgHeight = canvasHeight / ratio;

                let heightLeft = imgHeight;
                let position = 0;
                
                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                heightLeft -= pdfHeight;

                while (heightLeft > 0) {
                    position = -heightLeft;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                    heightLeft -= pdfHeight;
                }
                
                const volcanoName = reportInput?.volcanoName?.replace(/\s+/g, '_') || "general";
                const date = new Date().toISOString().split('T')[0];
                pdf.save(`reporte-volcanico-${volcanoName}-${date}.pdf`);

            }).catch(err => {
                console.error("Error generating PDF", err);
                 toast({
                    title: "Error al generar PDF",
                    description: "No se pudo crear el archivo PDF. Revisa la consola para más detalles.",
                    variant: "destructive"
                });
            }).finally(() => {
                setIsLoading(false);
            });
        }
    };


  return (
    <div className="container p-4 mx-auto space-y-8 md:p-8">
      <div className="no-print">
        <h1 className="text-3xl font-bold tracking-tight font-headline">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>
      
      <Card className="no-print">
        <CardHeader>
            <CardTitle>{t.generate.title}</CardTitle>
            <CardDescription>{t.generate.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="volcano-select">{t.generate.selectVolcanoLabel}</Label>
                <Select value={selectedVolcanoId} onValueChange={setSelectedVolcanoId}>
                    <SelectTrigger id="volcano-select" className="w-full md:w-1/3">
                        <SelectValue placeholder={t.generate.selectVolcanoPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">{t.generate.allVolcanoes}</SelectItem>
                        {volcanoes.map(v => (
                            <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>{t.generate.alertTitle}</AlertTitle>
                <AlertDescription>
                   {t.generate.alertDescription}
                </AlertDescription>
            </Alert>
        </CardContent>
        <CardFooter>
            <div className="flex gap-4">
                <Button onClick={handleGenerateReport} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t.generate.loadingButton}
                    </>
                  ) : (
                    <>
                        <FileText className="w-4 h-4 mr-2" />
                        {t.generate.button}
                    </>
                  )}
                </Button>
                {reportContent && (
                    <Button variant="outline" onClick={handleDownloadPdf} disabled={isLoading}>
                        {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                        {t.generate.printButton}
                    </Button>
                )}
            </div>
        </CardFooter>
      </Card>
      
      {reportContent && reportInput && (
        <div id="report-preview-wrapper" className="bg-background">
          <div id="report-preview" className="space-y-8 p-8">
              <div className="text-center">
                  <h1 className="text-3xl font-bold">{t.preview.title}</h1>
                  <p className="text-sm text-muted-foreground">{new Date().toLocaleString(language)}</p>
                  {reportInput.volcanoName && <p className="text-lg font-semibold">{t.preview.focus}: {reportInput.volcanoName}</p>}
              </div>
              
              <Card className="printable-card">
                <CardHeader>
                  <CardTitle>{t.preview.summaryTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{reportContent.summary}</p>
                </CardContent>
              </Card>

              <Card className="printable-card">
                <CardHeader>
                  <CardTitle>{t.preview.recommendationsTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{reportContent.recommendations}</p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 gap-8 xl:grid-cols-2" style={{pageBreakInside: 'avoid'}}>
                  <Card className="printable-card">
                      <CardHeader>
                          <CardTitle>{t.preview.volcanicActivityTitle}</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <ActivityChart chartData={activityChartData} />
                      </CardContent>
                  </Card>
                  <Card className="printable-card">
                      <CardHeader>
                          <CardTitle>{t.preview.avalancheRiskTitle}</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <AvalancheRiskChart />
                      </CardContent>
                  </Card>
              </div>

              <Card className="printable-card">
                <CardHeader>
                  <CardTitle>{t.preview.dataTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportInput.activityData.map((item, index) => (
                      <div key={index} style={{pageBreakInside: 'avoid'}}>
                        <h4 className="font-bold">{item.volcanoName}</h4>
                        <p><strong>{t.preview.state}:</strong> {item.state}</p>
                        <p><strong>{t.preview.timestamp}:</strong> {new Date(item.timestamp).toLocaleString(language)}</p>
                        <p className="mt-2 text-sm text-muted-foreground"><strong>{t.preview.explanation}:</strong> {item.explanation}</p>
                        {index < reportInput.activityData.length - 1 && <Separator className="my-4"/>}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <div className="hidden text-xs text-center text-muted-foreground pt-8 print-only">
                  <p>{t.preview.footer}</p>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}
