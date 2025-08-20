
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
  
  const alertLevels = [
    {
      value: "item-1",
      title: "Normal",
      description: "El volcán está en su estado base, no eruptivo. La sismicidad, la deformación y las emisiones de gases están en niveles de fondo."
    },
    {
      value: "item-2",
      title: "Precursor",
      description: "Se detectan señales tempranas que podrían indicar una posible reactivación. Esto puede incluir un aumento de la sismicidad, cambios en las emisiones de gases o una ligera deformación del terreno. No implica una erupción inminente, pero requiere un monitoreo intensificado."
    },
    {
      value: "item-3",
      title: "Actividad Anómala",
      description: "El volcán muestra una actividad por encima de sus niveles de fondo, con anomalías claras y sostenidas. Se detectan fenómenos como enjambres sísmicos, emisiones de ceniza esporádicas o cambios significativos en los gases. El riesgo de erupción es mayor que en el estado precursor."
    },
    {
      value: "item-4",
      title: "Erupción",
      description: "El volcán está en proceso eruptivo. Hay una expulsión activa de material volcánico, que puede incluir lava, cenizas, flujos piroclásticos o gases a alta presión. Representa un peligro inmediato para las zonas cercanas."
    }
  ]
  
  export default function GlossaryPage() {
    return (
      <div className="container p-4 mx-auto space-y-8 md:p-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Glosario de Alertas Volcánicas</h1>
          <p className="text-muted-foreground">Entiende el significado de cada nivel de alerta utilizado en el sistema.</p>
        </div>
  
        <Card>
          <CardHeader>
            <CardTitle>Niveles de Alerta</CardTitle>
            <CardDescription>
              Estos son los estados que el sistema de IA utiliza para clasificar la actividad de un volcán.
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
      </div>
    );
  }
  