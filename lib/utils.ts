import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Transaction } from "./store";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "USD") {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string) {
  return new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateStr));
}

export function getMonthlyData(transactions: Transaction[]) {
  const months: Record<string, { income: number; expense: number; month: string }> = {};
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  transactions.forEach((t) => {
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    if (!months[key]) {
      months[key] = { income: 0, expense: 0, month: monthNames[date.getMonth()] };
    }
    if (t.type === "income") months[key].income += t.amount;
    else months[key].expense += t.amount;
  });

  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([, v]) => v);
}

export function getCategoryData(transactions: Transaction[]) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const categories: Record<string, number> = {};
  expenses.forEach((t) => {
    categories[t.category] = (categories[t.category] || 0) + t.amount;
  });
  return Object.entries(categories)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getInsights(transactions: Transaction[]) {
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : "0";
  const topCategory = getCategoryData(transactions)[0];

  const insights = [];

  if (parseFloat(savingsRate) < 20) {
    insights.push({ type: "warning", text: `Tu tasa de ahorro es ${savingsRate}%. Lo ideal es superar el 20%. Considera reducir gastos en ${topCategory?.name || "gastos variables"}.` });
  } else {
    insights.push({ type: "success", text: `¡Excelente! Tu tasa de ahorro es ${savingsRate}%. Estás construyendo un fondo sólido.` });
  }

  if (topCategory && topCategory.value > income * 0.3) {
    insights.push({ type: "warning", text: `${topCategory.name} representa más del 30% de tus ingresos. Revisa si hay forma de optimizar.` });
  }

  const workIncome = transactions.filter((t) => t.type === "income" && t.category === "Trabajo").reduce((s, t) => s + t.amount, 0);
  if (workIncome > 0) {
    insights.push({ type: "info", text: `Tienes ${transactions.filter(t => t.type === "income").length} fuentes de ingreso activas este periodo. Diversificar reduce el riesgo financiero.` });
  }

  insights.push({ type: "tip", text: `Si mantienes este ritmo, proyectamos un ahorro anual de ${formatCurrency(balance * 12)}. ¡Considera invertirlo!` });

  return insights;
}
