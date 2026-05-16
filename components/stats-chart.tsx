"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getDailyTotals,
  getWeeklyTotals,
  getMonthlyTotals,
  formatHours,
} from "@/lib/storage";

const chartConfig = {
  hours: {
    label: "공부 시간",
    color: "var(--color-chart-1)",
  },
} satisfies ChartConfig;

function secondsToHours(seconds: number): number {
  return parseFloat((seconds / 3600).toFixed(1));
}

function DailyChart() {
  const raw = getDailyTotals(14);
  const data = raw.map((d) => ({
    label: d.date.slice(5).replace("-", "/"),
    hours: secondsToHours(d.total),
    total: d.total,
  }));

  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" className="opacity-30" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11 }}
          interval={1}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11 }}
          tickFormatter={(v) => `${v}h`}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value, _name, item) =>
                formatHours(item.payload.total)
              }
            />
          }
        />
        <Bar dataKey="hours" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}

function WeeklyChart() {
  const raw = getWeeklyTotals(8);
  const data = raw.map((w) => ({
    label: w.week,
    hours: secondsToHours(w.total),
    total: w.total,
  }));

  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" className="opacity-30" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11 }}
          tickFormatter={(v) => `${v}h`}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value, _name, item) =>
                formatHours(item.payload.total)
              }
            />
          }
        />
        <Bar dataKey="hours" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}

function MonthlyChart() {
  const raw = getMonthlyTotals(12);
  const data = raw.map((m) => ({
    label: m.month,
    hours: secondsToHours(m.total),
    total: m.total,
  }));

  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" className="opacity-30" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11 }}
          tickFormatter={(v) => `${v}h`}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value, _name, item) =>
                formatHours(item.payload.total)
              }
            />
          }
        />
        <Bar dataKey="hours" fill="var(--color-chart-3)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}

export function StatsChart() {
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">공부 기록</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily">
          <TabsList className="mb-4 w-full">
            <TabsTrigger value="daily" className="flex-1">일별</TabsTrigger>
            <TabsTrigger value="weekly" className="flex-1">주별</TabsTrigger>
            <TabsTrigger value="monthly" className="flex-1">월별</TabsTrigger>
          </TabsList>
          <TabsContent value="daily">
            <DailyChart />
          </TabsContent>
          <TabsContent value="weekly">
            <WeeklyChart />
          </TabsContent>
          <TabsContent value="monthly">
            <MonthlyChart />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
