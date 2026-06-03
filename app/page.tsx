"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const FEATURES = [
  {
    icon: "🧠",
    title: "IA Financiera",
    desc: "Analiza tus patrones de gasto, anticipa problemas y entrega recomendaciones personalizadas basadas en tu perfil único.",
  },
  {
    icon: "⚡",
    title: "Productividad Inteligente",
    desc: "Un sistema que aprende cuándo rindes mejor, prioriza tareas automáticamente y elimina el trabajo repetitivo.",
  },
  {
    icon: "🔒",
    title: "Datos en Blockchain",
    desc: "Tu información vive cifrada con AES-256 en una nube descentralizada. Solo tú tienes la llave. Ni FastCash puede acceder.",
  },
];

const PLANS = [
  {
    name: "Freelancer",
    price: "$9.99",
    period: "/mes",
    color: "from-cyan-500 to-blue-600",
    features: ["Seguimiento de ingresos variables", "Hasta 500 transacciones/mes", "Insights IA básicos", "App móvil incluida", "Soporte por email"],
    cta: "Empezar gratis 14 días",
  },
  {
    name: "Emprendedor",
    price: "$24.99",
    period: "/mes",
    color: "from-violet-500 to-purple-700",
    featured: true,
    features: ["Todo de Freelancer", "Transacciones ilimitadas", "Gestión de proyectos y clientes", "Insights IA avanzados", "Facturación electrónica SRI/DIAN", "Reportes exportables"],
    cta: "Más popular — Probar ahora",
  },
  {
    name: "Empresa",
    price: "$59.99",
    period: "/mes",
    color: "from-amber-500 to-orange-600",
    features: ["Todo de Emprendedor", "Equipo hasta 10 usuarios", "Contratos y firma digital", "API de integración bancaria", "Blockchain privado", "Soporte prioritario 24/7"],
    cta: "Contactar ventas",
  },
];

const STATS = [
  { value: "12,400+", label: "Usuarios activos" },
  { value: "$8.2M", label: "Transacciones procesadas" },
  { value: "94%", label: "Satisfacción de usuarios" },
  { value: "3 países", label: "Ecuador · Colombia · Perú" },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center font-bold text-white text-sm">FC</div>
            <span className="font-bold text-xl gradient-text">FastCash</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Características</a>
            <a href="#planes" className="hover:text-cyan-400 transition-colors">Planes</a>
            <a href="#stats" className="hover:text-cyan-400 transition-colors">Empresa</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white transition px-4 py-2">Entrar</Link>
            <Link href="/dashboard" className="text-sm bg-gradient-to-r from-cyan-500 to-violet-600 text-white px-5 py-2 rounded-xl font-semibold hover:opacity-90 transition glow-primary">
              Probar gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 text-sm text-cyan-400 mb-8">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            Disponible en Ecuador · Colombia · Perú
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Tus finanzas,<br />
            <span className="gradient-text">bajo control total</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            FastCash combina IA financiera, productividad inteligente y privacidad en blockchain. 
            Diseñado para freelancers y emprendedores de Latinoamérica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-2xl font-bold text-lg hover:opacity-90 transition glow-primary">
              Empezar gratis — Sin tarjeta
            </Link>
            <a href="#features" className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-semibold text-lg hover:bg-white/10 transition">
              Ver cómo funciona →
            </a>
          </div>
          <p className="text-sm text-gray-500 mt-4">14 días gratis · Cancela cuando quieras · Datos cifrados</p>
        </div>

        {/* Dashboard preview */}
        <div className="max-w-5xl mx-auto mt-16 relative">
          <div className="glass rounded-3xl p-1 border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
            <div className="bg-[#111827] rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-yellow-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
                <div className="flex-1 bg-[#0a0f1e] rounded-lg h-7 px-3 text-xs text-gray-500 flex items-center">app.fastcash.lat/dashboard</div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Balance Total", value: "$3,250.00", color: "text-cyan-400", change: "+12.3%" },
                  { label: "Ingresos (Jun)", value: "$1,500.00", color: "text-emerald-400", change: "+8.1%" },
                  { label: "Gastos (Jun)", value: "$445.00", color: "text-rose-400", change: "-3.2%" },
                ].map((card) => (
                  <div key={card.label} className="bg-[#0a0f1e] rounded-xl p-4 border border-gray-800">
                    <p className="text-xs text-gray-500 mb-1">{card.label}</p>
                    <p className={`text-xl font-bold ${card.color}`}>{card.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{card.change} vs mes anterior</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-1 items-end h-24">
                {[40, 65, 55, 80, 70, 90, 75].map((h, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <div className="rounded-t-lg bg-gradient-to-t from-violet-600 to-cyan-400 opacity-80" style={{ height: `${h}%` }}></div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-2">
                {["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul"].map(m => (
                  <div key={m} className="flex-1 text-center text-xs text-gray-600">{m}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-cyan-500/20 blur-xl rounded-full"></div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" className="py-16 px-6 border-y border-gray-800">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label} className="animate-fade-in">
              <div className="text-3xl font-extrabold gradient-text mb-1">{s.value}</div>
              <div className="text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold mb-4">Un problema. <span className="gradient-text">Tres soluciones.</span></h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">FastCash resuelve los tres dolores que más afectan a freelancers y emprendedores de LatAm.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="glass rounded-2xl p-8 card-hover border border-gray-800">
                <div className="text-5xl mb-5">{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="py-20 px-6 bg-gradient-to-b from-transparent to-[#0d1424]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold mb-4">Planes para <span className="gradient-text">cada etapa</span></h2>
            <p className="text-gray-400 text-lg">Empieza gratis, escala cuando crezcas.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`glass rounded-2xl p-8 border card-hover ${plan.featured ? "border-violet-500 ring-2 ring-violet-500/30 scale-105" : "border-gray-800"} relative`}>
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-500 to-purple-700 text-white text-xs font-bold px-4 py-1 rounded-full">MÁS POPULAR</div>
                )}
                <div className={`text-sm font-semibold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent mb-2`}>{plan.name}</div>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard" className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition ${plan.featured ? "bg-gradient-to-r from-violet-500 to-purple-700 text-white hover:opacity-90" : "bg-white/5 border border-white/10 hover:bg-white/10"}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-3xl p-12 border border-cyan-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-violet-600/5 pointer-events-none"></div>
            <h2 className="text-4xl font-extrabold mb-4 relative z-10">Empieza hoy. <span className="gradient-text">Gratis.</span></h2>
            <p className="text-gray-400 mb-8 relative z-10">Sin tarjeta de crédito. Sin sorpresas. Solo control total de tus finanzas.</p>
            <Link href="/dashboard" className="inline-block px-10 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-2xl font-bold text-lg hover:opacity-90 transition glow-primary relative z-10">
              Crear cuenta gratis →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 border-t border-gray-800 text-center text-sm text-gray-500">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center text-xs font-bold text-white">FC</div>
            <span className="font-semibold text-gray-400">FastCash</span>
          </div>
          <div>© 2026 FastCash. Todos los derechos reservados. Ecuador · Colombia · Perú</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300 transition">Privacidad</a>
            <a href="#" className="hover:text-gray-300 transition">Términos</a>
            <a href="#" className="hover:text-gray-300 transition">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
