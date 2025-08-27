
"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
  import { useLanguage } from "@/context/language-context";
  import { translations } from "@/lib/translations";
  
  export default function GlossaryPage() {
    const { language } = useLanguage();
    const t = translations[language].glossary;
    
    const alertLevels = [
        { value: "item-1", title: t.volcanicAlertLevels.normal.title, description: t.volcanicAlertLevels.normal.description },
        { value: "item-2", title: t.volcanicAlertLevels.precursor.title, description: t.volcanicAlertLevels.precursor.description },
        { value: "item-3", title: t.volcanicAlertLevels.anomalous.title, description: t.volcanicAlertLevels.anomalous.description },
        { value: "item-4", title: t.volcanicAlertLevels.eruption.title, description: t.volcanicAlertLevels.eruption.description }
    ];
  
    const monitoringParams = [
        { value: "param-1", title: t.monitoringParams.seismic.title, description: t.monitoringParams.seismic.description },
        { value: "param-2", title: t.monitoringParams.so2.title, description: t.monitoringParams.so2.description },
        { value: "param-3", title: t.monitoringParams.deformation.title, description: t.monitoringParams.deformation.description },
        { value: "param-4", title: t.monitoringParams.thermal.title, description: t.monitoringParams.thermal.description }
    ];
  
    const avalancheRiskLevels = [
        { value: "risk-1", title: t.avalancheRiskLevels.low.title, description: t.avalancheRiskLevels.low.description },
        { value: "risk-2", title: t.avalancheRiskLevels.moderate.title, description: t.avalancheRiskLevels.moderate.description },
        { value: "risk-3", title: t.avalancheRiskLevels.considerable.title, description: t.avalancheRiskLevels.considerable.description },
        { value: "risk-4", title: t.avalancheRiskLevels.high.title, description: t.avalancheRiskLevels.high.description }
    ];

    return (
      <div className="container p-4 mx-auto space-y-8 md:p-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">{t.title}</h1>
          <p className="text-muted-foreground">{t.description}</p>
        </div>
  
        <Card>
          <CardHeader>
            <CardTitle>{t.volcanicAlertLevels.title}</CardTitle>
            <CardDescription>
              {t.volcanicAlertLevels.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {alertLevels.map(level => (
                <AccordionItem key={level.value} value={level.value}>
                  <AccordionTrigger className="text-lg">{level.title}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {level.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t.avalancheRiskLevels.title}</CardTitle>
            <CardDescription>
              {t.avalancheRiskLevels.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {avalancheRiskLevels.map(level => (
                <AccordionItem key={level.value} value={level.value}>
                  <AccordionTrigger className="text-lg">{level.title}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {level.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t.monitoringParams.title}</CardTitle>
            <CardDescription>
              {t.monitoringParams.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {monitoringParams.map(param => (
                <AccordionItem key={param.value} value={param.value}>
                  <AccordionTrigger className="text-lg">{param.title}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {param.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    );
  }
  
