"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { saveSession } from "@/lib/storage";

export type TimerState = "idle" | "running" | "paused";

export interface UseTimerReturn {
  state: TimerState;
  elapsed: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
}

export function useTimer(): UseTimerReturn {
  const [state, setState] = useState<TimerState>("idle");
  const [elapsed, setElapsed] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);

  useEffect(() => {
    elapsedRef.current = elapsed;
  }, [elapsed]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    startTimeRef.current = Date.now();
    setState("running");
  }, []);

  const pause = useCallback(() => {
    clearTimer();
    accumulatedRef.current = elapsedRef.current;
    setState("paused");
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    const current = elapsedRef.current;
    if (current > 0) {
      saveSession(current);
    }
    accumulatedRef.current = 0;
    setElapsed(0);
    setState("idle");
  }, [clearTimer]);

  useEffect(() => {
    if (state === "running") {
      intervalRef.current = setInterval(() => {
        const delta = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setElapsed(accumulatedRef.current + delta);
      }, 500);
    }
    return clearTimer;
  }, [state, clearTimer]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      const current = elapsedRef.current;
      if (current > 0) {
        saveSession(current);
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  return { state, elapsed, start, pause, reset };
}
