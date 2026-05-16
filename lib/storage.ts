export interface StudySession {
  date: string;
  duration: number;
}

export interface Settings {
  dailyGoalSeconds: number;
}

const SESSIONS_KEY = "yeolpumta_sessions";
const SETTINGS_KEY = "yeolpumta_settings";

export function getToday(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function getSessions(): StudySession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSession(duration: number): void {
  if (duration <= 0) return;
  const sessions = getSessions();
  sessions.push({ date: getToday(), duration });
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
}

export function getSettings(): Settings {
  if (typeof window === "undefined") return { dailyGoalSeconds: 36000 };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : { dailyGoalSeconds: 36000 };
  } catch {
    return { dailyGoalSeconds: 36000 };
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function getTodayTotal(): number {
  const sessions = getSessions();
  const today = getToday();
  return sessions
    .filter((s) => s.date === today)
    .reduce((acc, s) => acc + s.duration, 0);
}

export function getDailyTotals(days: number): { date: string; total: number }[] {
  const sessions = getSessions();
  const result: { date: string; total: number }[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const total = sessions
      .filter((s) => s.date === dateStr)
      .reduce((acc, s) => acc + s.duration, 0);
    result.push({ date: dateStr, total });
  }
  return result;
}

export function getWeeklyTotals(weeks: number): { week: string; total: number }[] {
  const sessions = getSessions();
  const result: { week: string; total: number }[] = [];

  for (let w = weeks - 1; w >= 0; w--) {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay() - w * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    const startStr = `${weekStart.getFullYear()}-${String(weekStart.getMonth() + 1).padStart(2, "0")}-${String(weekStart.getDate()).padStart(2, "0")}`;
    const endStr = `${weekEnd.getFullYear()}-${String(weekEnd.getMonth() + 1).padStart(2, "0")}-${String(weekEnd.getDate()).padStart(2, "0")}`;

    const total = sessions
      .filter((s) => s.date >= startStr && s.date <= endStr)
      .reduce((acc, s) => acc + s.duration, 0);

    const label = `${weekStart.getMonth() + 1}/${weekStart.getDate()}`;
    result.push({ week: label, total });
  }
  return result;
}

export function getMonthlyTotals(months: number): { month: string; total: number }[] {
  const sessions = getSessions();
  const result: { month: string; total: number }[] = [];

  for (let m = months - 1; m >= 0; m--) {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - m);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const monthStr = `${yyyy}-${mm}`;
    const total = sessions
      .filter((s) => s.date.startsWith(monthStr))
      .reduce((acc, s) => acc + s.duration, 0);
    const label = `${d.getMonth() + 1}월`;
    result.push({ month: label, total });
  }
  return result;
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}시간 ${String(m).padStart(2, "0")}분 ${String(s).padStart(2, "0")}초`;
  if (m > 0) return `${m}분 ${String(s).padStart(2, "0")}초`;
  return `${s}초`;
}

export function formatHours(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0 && m > 0) return `${h}시간 ${m}분`;
  if (h > 0) return `${h}시간`;
  return `${m}분`;
}
