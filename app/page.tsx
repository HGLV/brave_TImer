"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { BarChart2, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StudyTimer } from "@/components/study-timer";
import { DailyProgress } from "@/components/daily-progress";
import { GoalDialog } from "@/components/goal-dialog";
import { getTodayTotal, getSettings, formatHours } from "@/lib/storage";

export default function HomePage() {
  const [todayTotal, setTodayTotal] = useState(0);
  const [goalSeconds, setGoalSeconds] = useState(36000);
  const [currentElapsed, setCurrentElapsed] = useState(0);

  useEffect(() => {
    setTodayTotal(getTodayTotal());
    setGoalSeconds(getSettings().dailyGoalSeconds);
  }, []);

  const handleSessionSaved = useCallback(() => {
    setTodayTotal(getTodayTotal());
    setCurrentElapsed(0);
  }, []);

  const handleGoalChange = useCallback((seconds: number) => {
    setGoalSeconds(seconds);
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center bg-background px-4 py-6">
      <div className="w-full max-w-md flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground leading-none">
                열품타
              </h1>
              <p className="text-xs text-muted-foreground">열공 품위있게 타이머</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Link
              href="/stats"
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label="통계 보기"
            >
              <BarChart2 className="h-5 w-5" />
            </Link>
            <GoalDialog onGoalChange={handleGoalChange} />
          </div>
        </header>

        <Card className="border-0 shadow-lg bg-white">
          <CardContent className="flex flex-col items-center py-10 px-6">
            <StudyTimer
              onSessionSaved={handleSessionSaved}
              onElapsedChange={setCurrentElapsed}
            />
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="py-5 px-5">
            <DailyProgress
              todayTotal={todayTotal}
              goalSeconds={goalSeconds}
              currentElapsed={currentElapsed}
            />
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card className="border-0 shadow-sm">
            <CardContent className="py-4 px-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">오늘 저장된 기록</p>
              <p className="text-xl font-bold text-foreground">
                {formatHours(todayTotal)}
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="py-4 px-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">오늘 목표</p>
              <p className="text-xl font-bold text-primary">
                {formatHours(goalSeconds)}
              </p>
            </CardContent>
          </Card>
        </div>

        <Link
          href="/stats"
          className="flex items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 text-sm font-medium text-foreground shadow-sm hover:bg-accent transition-colors"
        >
          <BarChart2 className="h-4 w-4 text-primary" />
          공부 통계 보기
        </Link>
      </div>
    </main>
  );
}
