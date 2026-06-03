"use client";
import { useFastCashStore } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";

export default function RecentTransactions() {
  const transactions = useFastCashStore((s) => s.transactions);
  const recent = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 6);

  return (
    <div className="glass rounded-2xl p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Últimas Transacciones</h3>
        <Link href="/transacciones" className="text-xs text-cyan-400 hover:text-cyan-300 transition">Ver todas →</Link>
      </div>
      <div className="space-y-3">
        {recent.map((t) => (
          <div key={t.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${t.type === "income" ? "bg-emerald-500/20" : "bg-rose-500/20"}`}>
              {t.type === "income" ? "💚" : "🔴"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{t.description}</div>
              <div className="text-xs text-gray-500">{t.category} · {formatDate(t.date)}</div>
            </div>
            <div className={`text-sm font-bold ${t.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
              {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
