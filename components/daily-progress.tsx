"use client";

import { Progress } from "@/components/ui/progress";
import { formatHours } from "@/lib/storage";
import { Trophy } from "lucide-react";

interface DailyProgressProps {
  todayTotal: number;
  goalSeconds: number;
  currentElapsed: number;
}

export function DailyProgress({ todayTotal, goalSeconds, currentElapsed }: DailyProgressProps) {
  const totalWithCurrent = todayTotal + currentElapsed;
  const percentage = goalSeconds > 0
    ? Math.min(100, Math.round((totalWithCurrent / goalSeconds) * 100))
    : 0;
  const achieved = totalWithCurrent >= goalSeconds && goalSeconds > 0;

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground flex items-center gap-1.5">
          {achieved && <Trophy className="h-4 w-4 text-yellow-500" />}
          오늘 누적 공부
        </span>
        <span className="text-muted-foreground">
          <span className={`font-semibold ${achieved ? "text-primary" : "text-foreground"}`}>
            {formatHours(totalWithCurrent)}
          </span>
          {" / "}
          <span>{formatHours(goalSeconds)}</span>
        </span>
      </div>

      <div className="relative">
        <Progress
          value={percentage}
          className="h-3 rounded-full"
        />
        {achieved && (
          <span className="absolute right-0 -top-6 text-xs font-semibold text-yellow-600">
            목표 달성! 🎉
          </span>
        )}
      </div>

      <p className="text-right text-xs text-muted-foreground">
        {percentage}% 달성
      </p>
    </div>
  );
}
