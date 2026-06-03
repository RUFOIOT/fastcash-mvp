"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useFastCashStore } from "@/lib/store";

const NAV = [
  { href: "/dashboard", icon: "📊", label: "Dashboard" },
  { href: "/transacciones", icon: "💸", label: "Transacciones" },
  { href: "/tareas", icon: "✅", label: "Tareas" },
  { href: "/insights", icon: "🧠", label: "Insights IA" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const user = useFastCashStore((s) => s.user);

  return (
    <aside className="w-64 min-h-screen bg-[#0d1424] border-r border-gray-800 flex flex-col sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center font-bold text-white">FC</div>
          <div>
            <div className="font-bold text-white gradient-text">FastCash</div>
            <div className="text-xs text-gray-500">MVP v1.0</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              pathname === item.href
                ? "bg-gradient-to-r from-cyan-500/20 to-violet-600/20 text-white border border-cyan-500/30"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
            {pathname === item.href && <span className="ml-auto w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>}
          </Link>
        ))}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-sm font-bold text-white">
            {user?.name?.[0] ?? "U"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-white truncate">{user?.name ?? "Usuario"}</div>
            <div className="text-xs text-gray-500 truncate">{user?.email ?? ""}</div>
          </div>
          <Link href="/" className="text-gray-500 hover:text-gray-300 transition text-xs">←</Link>
        </div>
      </div>
    </aside>
  );
}
