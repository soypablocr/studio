
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const chartData = [
  { day: "Lunes", risk: 1 },
  { day: "Martes", risk: 2 },
  { day: "Miércoles", risk: 2 },
  { day: "Jueves", risk: 3 },
  { day: "Viernes", risk: 4 },
  { day: "Sábado", risk: 3 },
  { day: "Domingo", risk: 2 },
];

const riskLevels = ["Bajo", "Moderado", "Considerable", "Alto"];
const riskColors = ["#28a745", "#ffc107", "#fd7e14", "#dc3545"];

export function AvalancheRiskChart() {
  const { language } = useLanguage();
  const t = translations[language].components.avalancheRiskChart;

  const chartConfig = {
    risk: {
      label: t?.riskLevel || "Risk Level",
    },
    Bajo: { color: riskColors[0], label: riskLevels[0]},
    Moderado: { color: riskColors[1], label: riskLevels[1]},
    Considerable: { color: riskColors[2], label: riskLevels[2]},
    Alto: { color: riskColors[3], label: riskLevels[3]},
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="h-[350px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.substring(0, 3)}
        />
        <YAxis 
            tickFormatter={(value) => riskLevels[value - 1]} 
            domain={[0, 5]} 
            ticks={[1, 2, 3, 4]}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent 
            formatter={(value, name, props) => (
                <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{backgroundColor: riskColors[props.payload.risk - 1]}}/>
                    <div>
                        <p>{t?.riskLevel || "Risk Level"}</p>
                        <p className="font-bold">{riskLevels[props.payload.risk - 1]}</p>
                    </div>
                </div>
            )}
          />}
        />
        <Bar dataKey="risk" fill="var(--color-risk)" radius={4}>
            {chartData.map((entry, index) => (
                <rect key={`cell-${index}`} fill={riskColors[entry.risk - 1]} />
            ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
