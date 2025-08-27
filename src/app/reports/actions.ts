
"use server";

import { generateReport, type GenerateReportInput } from "@/ai/flows/generate-report";
import PDFDocument from 'pdfkit';
import { PassThrough } from 'stream';

export async function generatePdfReport(input: GenerateReportInput): Promise<string> {

    const reportContent = await generateReport(input);

    const doc = new PDFDocument({
        size: 'A4',
        margins: { top: 50, bottom: 50, left: 72, right: 72 },
        font: 'Helvetica'
    });

    const stream = doc.pipe(new PassThrough());
    const chunks: Buffer[] = [];
    stream.on('data', chunk => chunks.push(chunk));
    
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
    
    // Table Header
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

    // Table Rows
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
    

    return new Promise((resolve, reject) => {
        stream.on('end', () => resolve(Buffer.concat(chunks).toString('base64')));
        stream.on('error', reject);
        doc.end();
    });
}
