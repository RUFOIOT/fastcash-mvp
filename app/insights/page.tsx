"use client";
import AppLayout from "@/components/layout/AppLayout";
import { useFastCashStore } from "@/lib/store";
import { getInsights, getCategoryData, formatCurrency, getMonthlyData } from "@/lib/utils";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const INSIGHT_STYLES = {
  warning: { bg: "bg-amber-500/10 border-amber-500/30", icon: "⚠️", text: "text-amber-300" },
  success: { bg: "bg-emerald-500/10 border-emerald-500/30", icon: "✅", text: "text-emerald-300" },
  info: { bg: "bg-cyan-500/10 border-cyan-500/30", icon: "💡", text: "text-cyan-300" },
  tip: { bg: "bg-violet-500/10 border-violet-500/30", icon: "🎯", text: "text-violet-300" },
};

export default function InsightsPage() {
  const transactions = useFastCashStore((s) => s.transactions);
  const tasks = useFastCashStore((s) => s.tasks);

  const insights = getInsights(transactions);
  const categoryData = getCategoryData(transactions);
  const monthlyData = getMonthlyData(transactions);
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? ((balance / income) * 100) : 0;
  const tasksCompleted = tasks.filter(t => t.status === "completada").length;
  const taskTotal = tasks.length;
  const productivity = taskTotal > 0 ? Math.round((tasksCompleted / taskTotal) * 100) : 0;

  // Radar data for financial health score
  const radarData = [
    { metric: "Ahorro", value: Math.min(savingsRate, 100) },
    { metric: "Ingresos", value: Math.min((income / 5000) * 100, 100) },
    { metric: "Control\nGastos", value: Math.max(100 - (expense / income) * 100, 0) },
    { metric: "Productiv.", value: productivity },
    { metric: "Diversif.", value: Math.min(transactions.filter(t => t.type === "income").length * 20, 100) },
  ];

  const healthScore = Math.round(radarData.reduce((s, d) => s + d.value, 0) / radarData.length);

  // Area chart — balance trend
  const areaData = monthlyData.map((m) => ({
    mes: m.month,
    balance: m.income - m.expense,
    ingresos: m.income,
  }));

  return (
    <AppLayout>
      <div className="p-8 space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-extrabold text-white">🧠 Insights IA</h1>
          <p className="text-gray-400 text-sm mt-1">Análisis inteligente de tu salud financiera</p>
        </div>

        {/* Health Score */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-6 border border-gray-800 text-center">
            <div className="text-sm text-gray-400 mb-3 uppercase tracking-wider font-semibold">Score Financiero</div>
            <div className={`text-6xl font-extrabold mb-2 ${healthScore >= 70 ? "text-emerald-400" : healthScore >= 40 ? "text-amber-400" : "text-rose-400"}`}>
              {healthScore}
            </div>
            <div className="text-xs text-gray-500 mb-3">de 100</div>
            <div className={`text-sm font-medium ${healthScore >= 70 ? "text-emerald-400" : healthScore >= 40 ? "text-amber-400" : "text-rose-400"}`}>
              {healthScore >= 70 ? "🟢 Excelente" : healthScore >= 40 ? "🟡 Mejorable" : "🔴 Crítico"}
            </div>
          </div>

          <div className="glass rounded-2xl p-6 border border-gray-800 text-center">
            <div className="text-sm text-gray-400 mb-3 uppercase tracking-wider font-semibold">Proyección Anual</div>
            <div className="text-3xl font-extrabold text-cyan-400 mb-1">{formatCurrency(balance * 12)}</div>
            <div className="text-xs text-gray-500">Ahorro potencial</div>
            <div className="mt-3 text-sm text-gray-400">
              Tasa de ahorro: <span className={savingsRate >= 20 ? "text-emerald-400" : "text-amber-400"}>{savingsRate.toFixed(1)}%</span>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 border border-gray-800 text-center">
            <div className="text-sm text-gray-400 mb-3 uppercase tracking-wider font-semibold">Productividad</div>
            <div className={`text-6xl font-extrabold mb-2 ${productivity >= 70 ? "text-emerald-400" : "text-amber-400"}`}>{productivity}%</div>
            <div className="text-xs text-gray-500">Tareas completadas</div>
            <div className="mt-3 text-sm text-gray-500">{tasksCompleted} de {taskTotal} tareas</div>
          </div>
        </div>

        {/* Insights */}
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Recomendaciones Personalizadas</h2>
          <div className="space-y-3">
            {insights.map((insight, i) => {
              const style = INSIGHT_STYLES[insight.type as keyof typeof INSIGHT_STYLES];
              return (
                <div key={i} className={`flex items-start gap-4 p-5 rounded-2xl border ${style.bg}`}>
                  <span className="text-2xl flex-shrink-0">{style.icon}</span>
                  <p className={`text-sm leading-relaxed ${style.text}`}>{insight.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Area Chart */}
          <div className="glass rounded-2xl p-6 border border-gray-800">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">Tendencia de Balance</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="mes" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#111827", border: "1px solid #1f2937", borderRadius: "12px", color: "#fff" }}
                  formatter={(v) => [formatCurrency(Number(v ?? 0)), "Balance"]}
                />
                <Area type="monotone" dataKey="balance" stroke="#00d4ff" fill="url(#balanceGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart */}
          <div className="glass rounded-2xl p-6 border border-gray-800">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">Salud Financiera 360°</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1f2937" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                <Radar name="Score" dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Categories */}
        {categoryData.length > 0 && (
          <div className="glass rounded-2xl p-6 border border-gray-800">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">Top Categorías de Gasto</h3>
            <div className="space-y-3">
              {categoryData.slice(0, 5).map((cat, i) => {
                const pct = expense > 0 ? (cat.value / expense) * 100 : 0;
                return (
                  <div key={cat.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-300">{cat.name}</span>
                      <span className="text-gray-400">{formatCurrency(cat.value)} · {pct.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-600"
                        style={{ width: `${pct}%`, transition: "width 0.8s ease" }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
