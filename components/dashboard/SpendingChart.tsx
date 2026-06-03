"use client";
import { useFastCashStore } from "@/lib/store";
import { getMonthlyData, getCategoryData, formatCurrency } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

const COLORS = ["#00d4ff", "#7c3aed", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#8b5cf6"];

export default function SpendingChart() {
  const transactions = useFastCashStore((s) => s.transactions);
  const monthly = getMonthlyData(transactions);
  const categoryData = getCategoryData(transactions);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* Bar Chart */}
      <div className="glass rounded-2xl p-6 border border-gray-800">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">Ingresos vs Gastos (últimos 6 meses)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthly} barSize={14}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
            <Tooltip
              contentStyle={{ backgroundColor: "#111827", border: "1px solid #1f2937", borderRadius: "12px", color: "#fff" }}
              formatter={(value) => [formatCurrency(Number(value ?? 0)), ""]}
            />
            <Bar dataKey="income" name="Ingresos" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Gastos" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2 justify-center">
          <span className="text-xs text-gray-500 flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded-sm inline-block"></span>Ingresos</span>
          <span className="text-xs text-gray-500 flex items-center gap-1"><span className="w-3 h-3 bg-rose-500 rounded-sm inline-block"></span>Gastos</span>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="glass rounded-2xl p-6 border border-gray-800">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">Distribución de Gastos</h3>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {categoryData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#111827", border: "1px solid #1f2937", borderRadius: "12px", color: "#fff" }}
                formatter={(value) => [formatCurrency(Number(value ?? 0)), ""]}
              />
              <Legend formatter={(value) => <span style={{ color: "#9ca3af", fontSize: "12px" }}>{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-48 flex items-center justify-center text-gray-500 text-sm">Sin datos de gastos aún</div>
        )}
      </div>
    </div>
  );
}
