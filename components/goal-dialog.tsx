"use client";

import { useEffect, useState } from "react";
import { Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getSettings, saveSettings } from "@/lib/storage";

interface GoalDialogProps {
  onGoalChange?: (seconds: number) => void;
}

const PRESET_HOURS = [4, 6, 8, 10, 12, 14, 16];

export function GoalDialog({ onGoalChange }: GoalDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedHours, setSelectedHours] = useState(10);

  useEffect(() => {
    if (open) {
      const settings = getSettings();
      setSelectedHours(Math.round(settings.dailyGoalSeconds / 3600));
    }
  }, [open]);

  function handleSave() {
    const seconds = selectedHours * 3600;
    saveSettings({ dailyGoalSeconds: seconds });
    onGoalChange?.(seconds);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="ghost" size="icon" className="rounded-full" aria-label="목표 설정" />
        }
      >
        <Settings2 className="h-5 w-5" />
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>일일 목표 설정</DialogTitle>
          <DialogDescription>
            오늘 달성하고 싶은 공부 시간 목표를 설정하세요.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <p className="text-sm font-medium text-muted-foreground mb-3">목표 시간</p>
          <div className="grid grid-cols-4 gap-2">
            {PRESET_HOURS.map((h) => (
              <button
                key={h}
                onClick={() => setSelectedHours(h)}
                className={`
                  rounded-xl py-3 text-sm font-semibold transition-all
                  ${
                    selectedHours === h
                      ? "bg-primary text-primary-foreground shadow-md scale-105"
                      : "bg-secondary text-secondary-foreground hover:bg-accent"
                  }
                `}
              >
                {h}시간
              </button>
            ))}
            <button
              onClick={() => setSelectedHours(20)}
              className={`
                rounded-xl py-3 text-sm font-semibold transition-all
                ${
                  selectedHours === 20
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                }
              `}
            >
              20시간
            </button>
          </div>

          <div className="mt-4">
            <label className="text-sm font-medium text-muted-foreground">
              직접 입력 (시간)
            </label>
            <input
              type="number"
              min={1}
              max={24}
              value={selectedHours}
              onChange={(e) => {
                const v = Math.min(24, Math.max(1, Number(e.target.value)));
                setSelectedHours(v);
              }}
              className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <p className="mt-3 text-center text-2xl font-bold text-primary">
            목표: {selectedHours}시간
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            취소
          </Button>
          <Button onClick={handleSave}>저장</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
