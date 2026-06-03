"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useFastCashStore, TransactionType, TransactionCategory } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";

const CATEGORIES: TransactionCategory[] = ["Trabajo", "Alimentación", "Transporte", "Entretenimiento", "Salud", "Educación", "Servicios", "Otros"];

const CATEGORY_ICONS: Record<TransactionCategory, string> = {
  Trabajo: "💼", Alimentación: "🍽️", Transporte: "🚗", Entretenimiento: "🎬",
  Salud: "🏥", Educación: "📚", Servicios: "⚡", Otros: "📦",
};

export default function TransaccionesPage() {
  const transactions = useFastCashStore((s) => s.transactions);
  const addTransaction = useFastCashStore((s) => s.addTransaction);
  const deleteTransaction = useFastCashStore((s) => s.deleteTransaction);

  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");
  const [form, setForm] = useState({
    type: "income" as TransactionType,
    amount: "",
    description: "",
    category: "Trabajo" as TransactionCategory,
    date: new Date().toISOString().split("T")[0],
  });

  const filtered = [...transactions]
    .filter((t) => filter === "all" || t.type === filter)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.amount || !form.description) return;
    addTransaction({
      type: form.type,
      amount: parseFloat(form.amount),
      description: form.description,
      category: form.category,
      date: form.date,
    });
    setShowModal(false);
    setForm({ type: "income", amount: "", description: "", category: "Trabajo", date: new Date().toISOString().split("T")[0] });
  }

  return (
    <AppLayout>
      <div className="p-8 space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-white">💸 Transacciones</h1>
            <p className="text-gray-400 text-sm mt-1">Registra y controla todos tus movimientos</p>
          </div>
          <button onClick={() => setShowModal(true)} className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-violet-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition">
            + Nueva Transacción
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-5 border border-gray-800 text-center">
            <p className="text-xs text-gray-500 mb-1">Balance</p>
            <p className={`text-xl font-extrabold ${totalIncome - totalExpense >= 0 ? "text-cyan-400" : "text-rose-400"}`}>{formatCurrency(totalIncome - totalExpense)}</p>
          </div>
          <div className="glass rounded-2xl p-5 border border-gray-800 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Ingresos</p>
            <p className="text-xl font-extrabold text-emerald-400">{formatCurrency(totalIncome)}</p>
          </div>
          <div className="glass rounded-2xl p-5 border border-gray-800 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Gastos</p>
            <p className="text-xl font-extrabold text-rose-400">{formatCurrency(totalExpense)}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {(["all", "income", "expense"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${filter === f ? "bg-gradient-to-r from-cyan-500/30 to-violet-600/30 text-white border border-cyan-500/40" : "bg-white/5 text-gray-400 hover:text-white border border-transparent"}`}
            >
              {f === "all" ? "Todas" : f === "income" ? "Ingresos" : "Gastos"}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-500 self-center">{filtered.length} transacciones</span>
        </div>

        {/* Transaction List */}
        <div className="glass rounded-2xl border border-gray-800 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <div className="text-4xl mb-3">💸</div>
              <p>No hay transacciones. Agrega tu primera.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-800">
              {filtered.map((t) => (
                <div key={t.id} className="flex items-center gap-4 p-4 hover:bg-white/5 transition group">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${t.type === "income" ? "bg-emerald-500/10" : "bg-rose-500/10"}`}>
                    {CATEGORY_ICONS[t.category as TransactionCategory] ?? "📦"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white">{t.description}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t.category} · {formatDate(t.date)}</div>
                  </div>
                  <div className={`text-sm font-bold ${t.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </div>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="opacity-0 group-hover:opacity-100 transition text-gray-600 hover:text-rose-400 text-lg ml-2"
                  >✕</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass w-full max-w-md rounded-2xl p-8 border border-gray-700 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Nueva Transacción</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-white text-2xl transition">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2">
                {(["income", "expense"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, type }))}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${form.type === type
                      ? type === "income" ? "bg-emerald-500/30 text-emerald-400 border border-emerald-500/40" : "bg-rose-500/30 text-rose-400 border border-rose-500/40"
                      : "bg-white/5 text-gray-400 border border-transparent"}`}
                  >
                    {type === "income" ? "📈 Ingreso" : "📉 Gasto"}
                  </button>
                ))}
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1.5">Monto (USD)</label>
                <input
                  type="number" step="0.01" min="0" required
                  value={form.amount}
                  onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                  className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1.5">Descripción</label>
                <input
                  type="text" required
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition"
                  placeholder="ej: Proyecto diseño web"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-400 block mb-1.5">Categoría</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as TransactionCategory }))}
                    className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition"
                  >
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1.5">Fecha</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition"
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold rounded-xl hover:opacity-90 transition mt-2">
                Registrar Transacción
              </button>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
