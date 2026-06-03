"use client";
import { useFastCashStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

export default function SummaryCards() {
  const transactions = useFastCashStore((s) => s.transactions);

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(0) : 0;

  const cards = [
    { label: "Balance Total", value: formatCurrency(balance), sub: `Tasa de ahorro: ${savingsRate}%`, color: "from-cyan-500 to-blue-600", icon: "💰", textColor: "text-cyan-400" },
    { label: "Ingresos", value: formatCurrency(totalIncome), sub: `${transactions.filter(t => t.type === "income").length} transacciones`, color: "from-emerald-500 to-teal-600", icon: "📈", textColor: "text-emerald-400" },
    { label: "Gastos", value: formatCurrency(totalExpense), sub: `${transactions.filter(t => t.type === "expense").length} transacciones`, color: "from-rose-500 to-red-600", icon: "📉", textColor: "text-rose-400" },
    { label: "Tasa de Ahorro", value: `${savingsRate}%`, sub: balance >= 0 ? "¡Estás ahorrando!" : "Revisar gastos", color: "from-violet-500 to-purple-700", icon: "🎯", textColor: "text-violet-400" },
  ];

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className="glass rounded-2xl p-6 border border-gray-800 card-hover">
          <div className="flex items-start justify-between mb-4">
            <div className={`text-xs font-semibold text-gray-400 uppercase tracking-wider`}>{card.label}</div>
            <span className="text-2xl">{card.icon}</span>
          </div>
          <div className={`text-2xl font-extrabold ${card.textColor} mb-1`}>{card.value}</div>
          <div className="text-xs text-gray-500">{card.sub}</div>
        </div>
      ))}
    </div>
  );
}
