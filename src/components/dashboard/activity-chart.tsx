
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

const chartData = [
  { time: "12 AM", tremors: 5, so2: 300 },
  { time: "3 AM", tremors: 8, so2: 450 },
  { time: "6 AM", tremors: 15, so2: 600 },
  { time: "9 AM", tremors: 12, so2: 800 },
  { time: "12 PM", tremors: 25, so2: 1100 },
  { time: "3 PM", tremors: 30, so2: 1250 },
  { time: "6 PM", tremors: 22, so2: 900 },
  { time: "9 PM", tremors: 18, so2: 750 },
];


export function ActivityChart() {
  const { language } = useLanguage();
  const t = translations[language].components.activityChart;
  
  const chartConfig = {
    tremors: {
      label: t.tremors,
      color: "hsl(var(--chart-1))",
    },
    so2: {
      label: t.so2,
      color: "hsl(var(--chart-2))",
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="h-[350px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value}
        />
        <YAxis />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="tremors" fill="var(--color-tremors)" radius={4} />
        <Bar dataKey="so2" fill="var(--color-so2)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
