"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Flame, Clock, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StatsChart } from "@/components/stats-chart";
import {
  getTodayTotal,
  getWeeklyTotals,
  getMonthlyTotals,
  formatHours,
  getSessions,
} from "@/lib/storage";

interface SummaryData {
  todayTotal: number;
  weekTotal: number;
  monthTotal: number;
  totalSessions: number;
}

export default function StatsPage() {
  const [summary, setSummary] = useState<SummaryData>({
    todayTotal: 0,
    weekTotal: 0,
    monthTotal: 0,
    totalSessions: 0,
  });

  useEffect(() => {
    const todayTotal = getTodayTotal();
    const weekly = getWeeklyTotals(1);
    const monthly = getMonthlyTotals(1);
    const allSessions = getSessions();

    setSummary({
      todayTotal,
      weekTotal: weekly[0]?.total ?? 0,
      monthTotal: monthly[0]?.total ?? 0,
      totalSessions: allSessions.length,
    });
  }, []);

  const summaryCards = [
    {
      icon: <Clock className="h-5 w-5 text-primary" />,
      label: "오늘",
      value: formatHours(summary.todayTotal),
      bg: "bg-primary/5",
    },
    {
      icon: <Flame className="h-5 w-5 text-orange-500" />,
      label: "이번 주",
      value: formatHours(summary.weekTotal),
      bg: "bg-orange-50",
    },
    {
      icon: <Calendar className="h-5 w-5 text-emerald-500" />,
      label: "이번 달",
      value: formatHours(summary.monthTotal),
      bg: "bg-emerald-50",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center bg-background px-4 py-6">
      <div className="w-full max-w-md flex flex-col gap-6">
        <header className="flex items-center gap-3">
          <Link
            href="/"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            aria-label="돌아가기"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground leading-none">
              공부 통계
            </h1>
            <p className="text-xs text-muted-foreground">나의 공부 기록</p>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-3">
          {summaryCards.map((card) => (
            <Card key={card.label} className="border-0 shadow-sm">
              <CardContent className={`py-4 px-3 text-center rounded-xl ${card.bg}`}>
                <div className="flex justify-center mb-1">{card.icon}</div>
                <p className="text-xs text-muted-foreground">{card.label}</p>
                <p className="text-base font-bold text-foreground mt-0.5 leading-tight">
                  {card.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <StatsChart />

        <Card className="border-0 shadow-sm">
          <CardContent className="py-4 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Flame className="h-4 w-4 text-primary" />
              총 공부 세션 수
            </div>
            <span className="text-lg font-bold text-foreground">
              {summary.totalSessions}회
            </span>
          </CardContent>
        </Card>

        {summary.totalSessions === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
            <div className="text-5xl">📚</div>
            <p className="text-base font-semibold text-foreground">
              아직 공부 기록이 없어요
            </p>
            <p className="text-sm text-muted-foreground">
              타이머를 시작해서 첫 기록을 만들어보세요!
            </p>
            <Link
              href="/"
              className="mt-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              타이머 시작하기
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
