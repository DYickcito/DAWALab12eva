import React from 'react';
import Link from 'next/link';
import { ActionButton } from '@/components/ui/ActionButton';
import { 
  BookOpen, 
  Sparkles, 
  Terminal, 
  Activity, 
  ArrowRight, 
  Code
} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center max-w-3xl mx-auto py-12 px-4 sm:px-6 animate-fadeIn duration-500">
      {/* Insignia */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 select-none shadow-sm mb-6">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Next.js 15 & Tailwind v4</span>
      </div>

      {/* Titular Principal */}
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
        Simplifica la gestión de tus <span className="underline decoration-zinc-350 dark:decoration-zinc-700 underline-offset-4 decoration-2">cursos tecnológicos</span>
      </h1>
      
      <p className="mt-6 text-base text-zinc-500 dark:text-zinc-450 leading-relaxed font-normal max-w-2xl">
        Una solución premium diseñada en escala de grises que utiliza componentes web modulares, dashboard de supervisión con shadcn/ui y endpoints de API listos para producción.
      </p>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
        <Link href="/courses" className="w-full sm:w-auto">
          <ActionButton 
            variant="primary" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider py-3 px-8 shadow-sm"
          >
            Explorar Catálogo
            <ArrowRight className="w-4 h-4" />
          </ActionButton>
        </Link>
        <Link href="/dashboard" className="w-full sm:w-auto">
          <ActionButton 
            variant="secondary" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider py-3 px-8"
          >
            Ir al Dashboard
          </ActionButton>
        </Link>
      </div>

      {/* Características del Sistema */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-zinc-200 dark:border-zinc-900 w-full text-left">
        <div className="space-y-2.5">
          <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-800 dark:text-zinc-100">
            <BookOpen className="w-4.5 h-4.5" />
          </div>
          <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Catálogo de Cursos</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Navega mediante una interfaz ultra-responsiva de tipo Grid que se adapta fluidamente a cualquier pantalla móvil.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-800 dark:text-zinc-100">
            <Activity className="w-4.5 h-4.5" />
          </div>
          <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Dashboard shadcn/ui</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Supervisa métricas consolidadas en tiempo real: cursos activos, en progreso y finalizados con tabs de filtrado avanzado.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-800 dark:text-zinc-100">
            <Terminal className="w-4.5 h-4.5" />
          </div>
          <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">API Routes Robustas</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Consumo mediante métodos GET y POST con validación rigurosa de tipos, manejo de errores y almacenamiento simulado en JSON.
          </p>
        </div>
      </div>
    </div>
  );
}
