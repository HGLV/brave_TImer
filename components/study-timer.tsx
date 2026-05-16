"use client";

import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTimer } from "@/hooks/use-timer";

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

function formatElapsed(seconds: number): { h: string; m: string; s: string } {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return { h: padTwo(h), m: padTwo(m), s: padTwo(s) };
}

interface StudyTimerProps {
  onSessionSaved?: () => void;
  onElapsedChange?: (elapsed: number) => void;
}

export function StudyTimer({ onSessionSaved, onElapsedChange }: StudyTimerProps) {
  const { state, elapsed, start, pause, reset } = useTimer();

  useEffect(() => {
    onElapsedChange?.(elapsed);
  }, [elapsed, onElapsedChange]);

  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const time = formatElapsed(elapsed);

  const isRunning = state === "running";
  const isIdle = state === "idle";

  function handleReset() {
    if (elapsed === 0) return;
    setShowResetConfirm(true);
  }

  function confirmReset() {
    reset();
    setShowResetConfirm(false);
    onSessionSaved?.();
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative">
        <div
          className={`
            relative flex items-center justify-center
            w-72 h-72 rounded-full
            transition-all duration-500
            ${isRunning
              ? "bg-gradient-to-br from-primary/10 via-primary/5 to-transparent shadow-[0_0_60px_rgba(99,102,241,0.25)] ring-4 ring-primary/30"
              : isIdle
              ? "bg-gradient-to-br from-slate-50 to-slate-100 ring-4 ring-border"
              : "bg-gradient-to-br from-amber-50 to-orange-50 ring-4 ring-amber-200"
            }
          `}
        >
          {isRunning && (
            <div className="absolute inset-0 rounded-full animate-ping opacity-10 bg-primary" />
          )}
          <div className="text-center z-10">
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-6xl font-bold tracking-tight text-foreground tabular-nums">
                {time.h}
              </span>
              <span className="text-2xl font-light text-muted-foreground">:</span>
              <span className="font-mono text-6xl font-bold tracking-tight text-foreground tabular-nums">
                {time.m}
              </span>
              <span className="text-2xl font-light text-muted-foreground">:</span>
              <span className="font-mono text-6xl font-bold tracking-tight text-foreground tabular-nums">
                {time.s}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-muted-foreground tracking-widest uppercase">
              {isRunning ? "공부 중" : isIdle ? "대기 중" : "일시정지"}
            </p>
          </div>
        </div>
      </div>

      {showResetConfirm ? (
        <div className="flex flex-col items-center gap-3 animate-in fade-in-0">
          <p className="text-sm text-muted-foreground">
            현재 기록을 저장하고 초기화할까요?
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowResetConfirm(false)}>
              취소
            </Button>
            <Button variant="destructive" onClick={confirmReset}>
              저장 후 초기화
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12 rounded-full"
            onClick={handleReset}
            disabled={elapsed === 0}
            aria-label="초기화"
          >
            <RotateCcw className="h-5 w-5" />
          </Button>

          <Button
            size="lg"
            className={`
              h-16 w-16 rounded-full text-lg shadow-lg transition-all
              ${isRunning ? "bg-amber-500 hover:bg-amber-600" : "bg-primary hover:bg-primary/90"}
            `}
            onClick={isRunning ? pause : start}
            aria-label={isRunning ? "일시정지" : "시작"}
          >
            {isRunning ? (
              <Pause className="h-7 w-7" />
            ) : (
              <Play className="h-7 w-7 ml-0.5" />
            )}
          </Button>

          <div className="h-12 w-12" />
        </div>
      )}
    </div>
  );
}
