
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

type ChartData = {
  time: string;
  tremors: number;
  so2: number;
};

interface ActivityChartProps {
    chartData: ChartData[];
}

export function ActivityChart({ chartData }: ActivityChartProps) {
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
