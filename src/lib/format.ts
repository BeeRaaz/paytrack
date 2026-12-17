import type { Plan } from "@/lib/types";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const moneyRounded = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** 49 -> "$49.00" */
export function formatMoney(amount: number): string {
  return money.format(amount);
}

/** 49.4 -> "$49" */
export function formatMoneyRounded(amount: number): string {
  return moneyRounded.format(amount);
}

/** "2026-12-16" -> "Dec 16, 2026". Built from the parts, never via Date, so time zones cannot shift the day. */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.slice(0, 10).split("-").map(Number);
  const name = MONTHS[month - 1];
  if (!year || !name || !day) return iso;
  return `${name} ${day}, ${year}`;
}

/** "monthly" -> "/mo" */
export function intervalLabel(interval: Plan["interval"]): string {
  return interval === "yearly" ? "/yr" : "/mo";
}
