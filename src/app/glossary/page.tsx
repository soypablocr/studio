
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

  const monitoringParams = [
    {
        value: "param-1",
        title: "Nivel Sísmico",
        description: "Se refiere a la frecuencia y magnitud de los terremotos y tremores volcánicos. Un aumento en la sismicidad puede indicar que el magma se está moviendo debajo de la superficie, lo cual es a menudo un precursor de una erupción."
    },
    {
        value: "param-2",
        title: "Emisión de SO₂",
        description: "El dióxido de azufre (SO₂) es un gas volcánico importante. Cambios en la cantidad de SO₂ emitida pueden señalar una mayor probabilidad de una erupción, ya que indica que el magma está más cerca de la superficie."
    },
    {
        value: "param-3",
        title: "Deformación del Terreno",
        description: "Mide cómo la superficie del volcán se hincha o se deshincha. La acumulación de magma bajo tierra puede hacer que el suelo se infle. Estos cambios se miden con precisión utilizando GPS y otros instrumentos."
    },
    {
        value: "param-4",
        title: "Anomalía Térmica",
        description: "Se refiere a un aumento de la temperatura en la superficie del volcán, detectado a través de imágenes infrarrojas. Las anomalías térmicas pueden indicar la presencia de magma cerca de la superficie o la actividad de fumarolas calientes."
    }
  ]

  const avalancheRiskLevels = [
    {
        value: "risk-1",
        title: "Bajo",
        description: "Condiciones generalmente seguras. La nieve es estable y es poco probable que se produzcan avalanchas, excepto en zonas muy aisladas y con terreno extremo."
    },
    {
        value: "risk-2",
        title: "Moderado",
        description: "Existe una mayor inestabilidad en laderas específicas, especialmente en terreno empinado. Las avalanchas naturales son poco probables, pero las provocadas por humanos son posibles. Se requiere precaución."
    },
    {
        value: "risk-3",
        title: "Considerable",
        description: "Existe una inestabilidad peligrosa en muchas laderas. Las avalanchas naturales son posibles y las provocadas por humanos son probables. Se desaconseja viajar por zonas de avalanchas."
    },
    {
        value: "risk-4",
        title: "Alto",
        description: "Inestabilidad muy peligrosa y generalizada. Las avalanchas naturales son probables y las provocadas por humanos son casi seguras. Se deben evitar todas las zonas de avalanchas. El peligro es muy alto."
    }
  ]
  
  export default function GlossaryPage() {
    return (
      <div className="container p-4 mx-auto space-y-8 md:p-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Glosario de Términos</h1>
          <p className="text-muted-foreground">Entiende el significado de cada nivel de alerta y los parámetros de monitoreo.</p>
        </div>
  
        <Card>
          <CardHeader>
            <CardTitle>Niveles de Alerta Volcánica</CardTitle>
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

        <Card>
          <CardHeader>
            <CardTitle>Niveles de Riesgo de Avalancha</CardTitle>
            <CardDescription>
              Estos son los niveles utilizados para clasificar el riesgo de avalancha en laderas volcánicas.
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
            <CardTitle>Parámetros de Monitoreo</CardTitle>
            <CardDescription>
              Estas son las métricas clave utilizadas para evaluar la actividad de un volcán.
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
  
