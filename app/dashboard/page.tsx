"use client";
import AppLayout from "@/components/layout/AppLayout";
import SummaryCards from "@/components/dashboard/SummaryCards";
import SpendingChart from "@/components/dashboard/SpendingChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import { useFastCashStore } from "@/lib/store";
import Link from "next/link";

export default function DashboardPage() {
  const user = useFastCashStore((s) => s.user);
  const tasks = useFastCashStore((s) => s.tasks);
  const pendingTasks = tasks.filter((t) => t.status !== "completada");
  const highPriority = pendingTasks.filter((t) => t.priority === "alta");

  return (
    <AppLayout>
      <div className="p-8 space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              Hola, <span className="gradient-text">{user?.name ?? "Usuario"} 👋</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">Aquí está tu resumen financiero</p>
          </div>
          <div className="flex gap-3">
            <Link href="/transacciones" className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition">
              + Nueva transacción
            </Link>
          </div>
        </div>

        {/* Alert if high priority tasks */}
        {highPriority.length > 0 && (
          <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-sm">
            <span className="text-xl">⚠️</span>
            <span className="text-amber-300">Tienes <strong>{highPriority.length}</strong> tarea{highPriority.length > 1 ? "s" : ""} de alta prioridad pendiente{highPriority.length > 1 ? "s" : ""}.</span>
            <Link href="/tareas" className="ml-auto text-amber-400 hover:text-amber-300 transition font-medium">Ver tareas →</Link>
          </div>
        )}

        {/* Summary Cards */}
        <SummaryCards />

        {/* Charts */}
        <SpendingChart />

        {/* Recent Transactions */}
        <RecentTransactions />
      </div>
    </AppLayout>
  );
}
