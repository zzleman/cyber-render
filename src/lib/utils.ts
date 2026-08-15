import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(
  minutes: number,
  labels: { days: string; hours: string; minutes: string },
) {
  if (!Number.isFinite(minutes) || minutes <= 0) return `0 ${labels.minutes}`;
  if (minutes < 1) return `< 1 ${labels.minutes}`;

  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const mins = Math.round(minutes % 60);

  const parts: string[] = [];
  if (days) parts.push(`${days} ${labels.days}`);
  if (hours) parts.push(`${hours} ${labels.hours}`);
  if (mins && !days) parts.push(`${mins} ${labels.minutes}`);

  return parts.join(" ") || `${Math.round(minutes)} ${labels.minutes}`;
}
