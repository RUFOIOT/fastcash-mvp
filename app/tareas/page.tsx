"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useFastCashStore, TaskPriority, TaskStatus } from "@/lib/store";
import { formatDate } from "@/lib/utils";

const PRIORITY_CONFIG: Record<TaskPriority, { label: string; color: string; bg: string }> = {
  alta: { label: "Alta", color: "text-rose-400", bg: "bg-rose-500/20 border-rose-500/40" },
  media: { label: "Media", color: "text-amber-400", bg: "bg-amber-500/20 border-amber-500/40" },
  baja: { label: "Baja", color: "text-emerald-400", bg: "bg-emerald-500/20 border-emerald-500/40" },
};

const STATUS_CONFIG: Record<TaskStatus, { label: string; icon: string }> = {
  pendiente: { label: "Pendiente", icon: "⏳" },
  en_progreso: { label: "En progreso", icon: "🔄" },
  completada: { label: "Completada", icon: "✅" },
};

export default function TareasPage() {
  const tasks = useFastCashStore((s) => s.tasks);
  const addTask = useFastCashStore((s) => s.addTask);
  const updateTaskStatus = useFastCashStore((s) => s.updateTaskStatus);
  const deleteTask = useFastCashStore((s) => s.deleteTask);

  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | TaskStatus>("all");
  const [form, setForm] = useState({
    title: "", description: "",
    priority: "media" as TaskPriority,
    status: "pendiente" as TaskStatus,
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
  });

  const filtered = [...tasks]
    .filter((t) => filterStatus === "all" || t.status === filterStatus)
    .sort((a, b) => {
      const priorityOrder = { alta: 0, media: 1, baja: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

  const counts = {
    all: tasks.length,
    pendiente: tasks.filter(t => t.status === "pendiente").length,
    en_progreso: tasks.filter(t => t.status === "en_progreso").length,
    completada: tasks.filter(t => t.status === "completada").length,
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title) return;
    addTask(form);
    setShowModal(false);
    setForm({ title: "", description: "", priority: "media", status: "pendiente", dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0] });
  }

  return (
    <AppLayout>
      <div className="p-8 space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-white">✅ Gestión de Tareas</h1>
            <p className="text-gray-400 text-sm mt-1">Prioriza tu trabajo, ejecuta con foco</p>
          </div>
          <button onClick={() => setShowModal(true)} className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-violet-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition">
            + Nueva Tarea
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {(["all", "pendiente", "en_progreso", "completada"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`glass rounded-2xl p-5 border text-left transition card-hover ${filterStatus === status ? "border-cyan-500/40 bg-cyan-500/5" : "border-gray-800"}`}
            >
              <div className="text-2xl font-extrabold text-white mb-1">{counts[status]}</div>
              <div className="text-xs text-gray-400">{status === "all" ? "Total" : STATUS_CONFIG[status as TaskStatus].label}</div>
            </button>
          ))}
        </div>

        {/* Tasks */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center text-gray-500 border border-gray-800">
              <div className="text-4xl mb-3">✅</div>
              <p>No hay tareas en esta categoría.</p>
            </div>
          ) : (
            filtered.map((task) => (
              <div key={task.id} className={`glass rounded-2xl p-5 border border-gray-800 card-hover group ${task.status === "completada" ? "opacity-60" : ""}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <h3 className={`font-semibold text-white ${task.status === "completada" ? "line-through text-gray-500" : ""}`}>{task.title}</h3>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${PRIORITY_CONFIG[task.priority].bg} ${PRIORITY_CONFIG[task.priority].color}`}>
                        {PRIORITY_CONFIG[task.priority].label}
                      </span>
                      <span className="text-xs text-gray-500">{STATUS_CONFIG[task.status].icon} {STATUS_CONFIG[task.status].label}</span>
                    </div>
                    {task.description && <p className="text-sm text-gray-400 mb-2">{task.description}</p>}
                    <p className="text-xs text-gray-600">📅 Vence: {formatDate(task.dueDate)}</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <select
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                      className="bg-[#0a0f1e] border border-gray-700 rounded-lg px-2 py-1.5 text-xs text-gray-300 outline-none focus:border-cyan-500 transition"
                    >
                      <option value="pendiente">⏳ Pendiente</option>
                      <option value="en_progreso">🔄 En progreso</option>
                      <option value="completada">✅ Completada</option>
                    </select>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 transition text-gray-600 hover:text-rose-400 text-lg"
                    >✕</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass w-full max-w-md rounded-2xl p-8 border border-gray-700 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Nueva Tarea</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-white text-2xl transition">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1.5">Título de la tarea *</label>
                <input
                  type="text" required
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition"
                  placeholder="ej: Enviar propuesta a cliente"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1.5">Descripción (opcional)</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition resize-none"
                  rows={3}
                  placeholder="Detalles de la tarea..."
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-400 block mb-1.5">Prioridad</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as TaskPriority }))}
                    className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition"
                  >
                    <option value="alta">🔴 Alta</option>
                    <option value="media">🟡 Media</option>
                    <option value="baja">🟢 Baja</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1.5">Fecha límite</label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))}
                    className="w-full bg-[#0a0f1e] border border-gray-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition"
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold rounded-xl hover:opacity-90 transition mt-2">
                Crear Tarea
              </button>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
