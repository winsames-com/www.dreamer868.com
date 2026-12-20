// 標題改版的暫緩名單（2026-12-20）。名單與規則見 src/data/title-holdouts.json 的 _readme。
// 用法：pickTitle(路徑, 新標題, 舊標題)。路徑在名單內且建置日（台北）<= until 時回舊標題，到期隔天的建置自動換新。
import data from '../data/title-holdouts.json' with { type: 'json' };

const UNTIL = new Map<string, string>(
  (data as { holdouts: { path: string; until: string }[] }).holdouts.map((h) => [h.path, h.until]),
);

const buildDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date());

export function titleHeld(path: string, todayIso: string = buildDay): boolean {
  const until = UNTIL.get(path);
  return until != null && todayIso <= until;
}

export function pickTitle(path: string, next: string, old: string): string {
  return titleHeld(path) ? old : next;
}
