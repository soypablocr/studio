
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, FileDown } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { useVolcanoes } from "@/context/volcanoes-context";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { generateReport, GenerateReportInput, GenerateReportOutput } from "@/ai/flows/generate-report";


const generatePdfOnClient = async (reportContent: GenerateReportOutput, input: GenerateReportInput) => {
    // Dynamically import pdfkit and file-saver only on the client side
    const PDFDocument = (await import('pdfkit')).default;
    const { saveAs } = await import('file-saver');

    const doc = new PDFDocument({
        size: 'A4',
        margins: { top: 50, bottom: 50, left: 72, right: 72 },
    });

    const stream = doc.pipe({
        chunks: [] as Buffer[],
        write(chunk: any) {
            this.chunks.push(Buffer.from(chunk));
        },
        end() {
            const pdfBlob = new Blob(this.chunks, { type: 'application/pdf' });
            saveAs(pdfBlob, `volcanic_report_${new Date().toISOString().split('T')[0]}.pdf`);
        },
        on(event: any, callback: any) {
            if (event === 'finish') {
                this.endCallback = callback;
            }
        },
        destroy() {},
        endCallback() {}
    } as any);

    // Register a font
    doc.font('Helvetica');

    // Header
    doc.fontSize(20).font('Helvetica-Bold').text('Volcanic Activity Report', { align: 'center' });
    doc.fontSize(12).font('Helvetica').text(`Generated on: ${new Date().toLocaleString(input.language)}`, { align: 'center' });
    doc.moveDown(2);

    // Summary Section
    doc.fontSize(16).font('Helvetica-Bold').text('1. Executive Summary');
    doc.moveDown(0.5);
    doc.fontSize(12).font('Helvetica').text(reportContent.summary, { align: 'justify' });
    doc.moveDown(2);

     // Recommendations Section
    doc.fontSize(16).font('Helvetica-Bold').text('2. Recommendations');
    doc.moveDown(0.5);
    doc.fontSize(12).font('Helvetica').text(reportContent.recommendations, { align: 'justify' });
    doc.moveDown(2);

    // Data Table Section
    doc.fontSize(16).font('Helvetica-Bold').text('3. Detailed Activity Data');
    doc.moveDown(1);
    
    const tableTop = doc.y;
    const itemX = 72;
    const stateX = 200;
    const timeX = 350;
    const rowHeight = 25;

    doc.fontSize(10).font('Helvetica-Bold');
    doc.text('Volcano', itemX, tableTop);
    doc.text('Detected State', stateX, tableTop);
    doc.text('Timestamp', timeX, tableTop);
    doc.y += rowHeight;

    doc.moveTo(itemX - 10, doc.y - (rowHeight/2)).lineTo(520, doc.y - (rowHeight/2)).stroke();

    doc.fontSize(10).font('Helvetica');
    input.activityData.forEach(item => {
        const y = doc.y;
        doc.text(item.volcanoName, itemX, y, { width: 120 });
        doc.text(item.state, stateX, y, { width: 140 });
        doc.text(new Date(item.timestamp).toLocaleString(input.language), timeX, y, { width: 160 });
        doc.y += rowHeight;
        doc.moveTo(itemX - 10, doc.y - (rowHeight/2)).lineTo(520, doc.y - (rowHeight/2)).stroke();
    });

    // Footer
    doc.fontSize(8).font('Helvetica-Oblique').text('This report was generated automatically by the Volcano IA monitoring system.', 
        72, 
        doc.page.height - 40,
        { align: 'center' }
    );
    
    doc.end();
}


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
                setIsLoading(false);
                return;
            }
            
            const reportInput: GenerateReportInput = {
                activityData: recentActivity,
                language: language
            };
            
            const reportContent = await generateReport(reportInput);
            
            await generatePdfOnClient(reportContent, reportInput);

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
