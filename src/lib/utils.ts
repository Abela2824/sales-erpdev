import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: "text-emerald-600 bg-emerald-50 border-emerald-200",
    inactive: "text-slate-600 bg-slate-50 border-slate-200",
    pending: "text-amber-600 bg-amber-50 border-amber-200",
    approved: "text-emerald-600 bg-emerald-50 border-emerald-200",
    rejected: "text-red-600 bg-red-50 border-red-200",
    draft: "text-slate-500 bg-slate-50 border-slate-200",
    completed: "text-emerald-600 bg-emerald-50 border-emerald-200",
    "in-progress": "text-blue-600 bg-blue-50 border-blue-200",
    shipped: "text-indigo-600 bg-indigo-50 border-indigo-200",
    delivered: "text-emerald-600 bg-emerald-50 border-emerald-200",
    cancelled: "text-red-600 bg-red-50 border-red-200",
    paid: "text-emerald-600 bg-emerald-50 border-emerald-200",
    overdue: "text-red-600 bg-red-50 border-red-200",
    low: "text-amber-600 bg-amber-50 border-amber-200",
    out: "text-red-600 bg-red-50 border-red-200",
    available: "text-emerald-600 bg-emerald-50 border-emerald-200",
  };
  return colors[status.toLowerCase()] || "text-slate-600 bg-slate-50 border-slate-200";
}

export function slugify(str: string): string {
  return str.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
