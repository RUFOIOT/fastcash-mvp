import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TransactionType = "income" | "expense";
export type TransactionCategory =
  | "Trabajo"
  | "Alimentación"
  | "Transporte"
  | "Entretenimiento"
  | "Salud"
  | "Educación"
  | "Servicios"
  | "Otros";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: TransactionCategory;
  date: string;
  createdAt: string;
}

export type TaskPriority = "alta" | "media" | "baja";
export type TaskStatus = "pendiente" | "en_progreso" | "completada";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  createdAt: string;
}

interface FastCashState {
  user: { name: string; email: string } | null;
  transactions: Transaction[];
  tasks: Task[];
  setUser: (user: { name: string; email: string } | null) => void;
  addTransaction: (t: Omit<Transaction, "id" | "createdAt">) => void;
  deleteTransaction: (id: string) => void;
  addTask: (t: Omit<Task, "id" | "createdAt">) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  deleteTask: (id: string) => void;
}

const DEMO_TRANSACTIONS: Transaction[] = [
  { id: "1", type: "income", amount: 1500, description: "Proyecto web freelance", category: "Trabajo", date: "2026-06-01", createdAt: "2026-06-01" },
  { id: "2", type: "income", amount: 800, description: "Consultoría UX", category: "Trabajo", date: "2026-05-28", createdAt: "2026-05-28" },
  { id: "3", type: "expense", amount: 120, description: "Supermercado La Favorita", category: "Alimentación", date: "2026-06-02", createdAt: "2026-06-02" },
  { id: "4", type: "expense", amount: 45, description: "Uber al aeropuerto", category: "Transporte", date: "2026-05-30", createdAt: "2026-05-30" },
  { id: "5", type: "expense", amount: 80, description: "Netflix + Spotify", category: "Entretenimiento", date: "2026-05-25", createdAt: "2026-05-25" },
  { id: "6", type: "income", amount: 600, description: "Proyecto redes sociales", category: "Trabajo", date: "2026-05-20", createdAt: "2026-05-20" },
  { id: "7", type: "expense", amount: 200, description: "Cita médica + exámenes", category: "Salud", date: "2026-05-18", createdAt: "2026-05-18" },
  { id: "8", type: "expense", amount: 95, description: "Curso React avanzado", category: "Educación", date: "2026-05-15", createdAt: "2026-05-15" },
  { id: "9", type: "income", amount: 350, description: "Proyecto diseño logo", category: "Trabajo", date: "2026-05-10", createdAt: "2026-05-10" },
  { id: "10", type: "expense", amount: 180, description: "Servicios básicos + internet", category: "Servicios", date: "2026-05-05", createdAt: "2026-05-05" },
];

const DEMO_TASKS: Task[] = [
  { id: "1", title: "Entregar propuesta cliente XYZ", description: "Preparar propuesta completa con wireframes y presupuesto", priority: "alta", status: "en_progreso", dueDate: "2026-06-05", createdAt: "2026-06-01" },
  { id: "2", title: "Actualizar portafolio online", description: "Agregar últimos 3 proyectos con casos de estudio", priority: "media", status: "pendiente", dueDate: "2026-06-10", createdAt: "2026-06-01" },
  { id: "3", title: "Factura Empresa ABC", description: "Enviar factura electrónica por proyecto terminado", priority: "alta", status: "completada", dueDate: "2026-06-01", createdAt: "2026-05-30" },
  { id: "4", title: "Reunión semanal de seguimiento", description: "Revisar métricas y definir objetivos próxima semana", priority: "media", status: "pendiente", dueDate: "2026-06-07", createdAt: "2026-06-01" },
  { id: "5", title: "Backup de proyectos", description: "Subir todos los archivos a la nube encriptada", priority: "baja", status: "pendiente", dueDate: "2026-06-15", createdAt: "2026-06-01" },
];

export const useFastCashStore = create<FastCashState>()(
  persist(
    (set) => ({
      user: { name: "Felipe", email: "felipe@fastcash.app" },
      transactions: DEMO_TRANSACTIONS,
      tasks: DEMO_TASKS,
      setUser: (user) => set({ user }),
      addTransaction: (t) =>
        set((state) => ({
          transactions: [
            { ...t, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
            ...state.transactions,
          ],
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),
      addTask: (t) =>
        set((state) => ({
          tasks: [
            { ...t, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
            ...state.tasks,
          ],
        })),
      updateTaskStatus: (id, status) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),
    }),
    { name: "fastcash-storage" }
  )
);
