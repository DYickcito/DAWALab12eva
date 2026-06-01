'use client';

import React, { useEffect, useState } from 'react';
import { Course } from '@/components/courses/CourseCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ActionButton } from '@/components/ui/ActionButton';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent
} from '@/components/ui/shadcn';
import { 
  BookOpen, 
  CheckCircle, 
  Activity, 
  Hourglass, 
  ArrowUpRight, 
  Clock, 
  Sparkles,
  Search,
  X,
  Tag
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/courses');
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      }
    } catch (error) {
      console.error('Error fetching courses for dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Calcular métricas
  const totalCourses = courses.length;
  const activeCourses = courses.filter(c => c.estado === 'Activo').length;
  const inProgressCourses = courses.filter(c => c.estado === 'En Progreso').length;
  const finishedCourses = courses.filter(c => c.estado === 'Finalizado').length;

  // Promedio de duración
  const avgDuration = totalCourses > 0 
    ? Math.round(courses.reduce((acc, curr) => acc + curr.duracion, 0) / totalCourses) 
    : 0;

  // Filtrado de cursos por pestaña
  const getCoursesByStatus = (status: 'Activo' | 'En Progreso' | 'Finalizado' | 'Todos') => {
    if (status === 'Todos') return courses;
    return courses.filter(c => c.estado === status);
  };

  // Renderizar tabla de cursos
  const renderCoursesTable = (coursesList: Course[]) => {
    if (coursesList.length === 0) {
      return (
        <div className="text-center py-10 text-zinc-400 dark:text-zinc-550 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
          <p className="text-xs">No hay cursos disponibles para esta selección.</p>
        </div>
      );
    }

    return (
      <div className="overflow-x-auto w-full border border-zinc-200 dark:border-zinc-850 rounded-lg">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider select-none">
              <th className="p-4 w-16">ID</th>
              <th className="p-4">Curso</th>
              <th className="p-4">Categoría</th>
              <th className="p-4 w-28 text-center">Duración</th>
              <th className="p-4 w-32 text-center">Estado</th>
              <th className="p-4 w-24 text-right">Detalles</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-850">
            {coursesList.map((course) => (
              <tr 
                key={course.id} 
                className="bg-white dark:bg-zinc-950 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors"
              >
                <td className="p-4 font-mono font-bold text-zinc-400 dark:text-zinc-500">#{course.id}</td>
                <td className="p-4">
                  <span className="font-bold text-zinc-900 dark:text-zinc-100 block">
                    {course.nombre}
                  </span>
                  <span className="text-[11px] text-zinc-450 dark:text-zinc-400 line-clamp-1 mt-0.5 max-w-sm">
                    {course.descripcion}
                  </span>
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-zinc-100 dark:bg-zinc-900 text-zinc-650 dark:text-zinc-400">
                    {course.categoria}
                  </span>
                </td>
                <td className="p-4 text-center font-semibold text-zinc-600 dark:text-zinc-400">
                  {course.duracion} horas
                </td>
                <td className="p-4 text-center">
                  <StatusBadge status={course.estado} />
                </td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => setSelectedCourse(course)}
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all active:scale-95"
                    title="Ver Detalles del Curso"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn duration-500">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-900 pb-6 transition-colors">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2.5">
            <Sparkles className="w-8 h-8" />
            Panel de Control
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1.5 font-medium">
            Supervisa las métricas operativas y el avance formativo del catálogo.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Link href="/courses">
            <ActionButton 
              variant="secondary" 
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider py-2.5"
            >
              <BookOpen className="w-4 h-4" />
              Ver Catálogo
            </ActionButton>
          </Link>
        </div>
      </div>

      {/* Grid de Métricas (Dashboard Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Cursos */}
        <Card className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div>
              <CardTitle className="text-sm font-extrabold tracking-wide uppercase text-zinc-550 dark:text-zinc-400">Total Cursos</CardTitle>
              <CardDescription className="text-[10px]">Cursos registrados en la base</CardDescription>
            </div>
            <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400">
              <BookOpen className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            {loading ? (
              <div className="h-9 w-16 bg-zinc-100 dark:bg-zinc-900 animate-pulse rounded" />
            ) : (
              <div className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">{totalCourses}</div>
            )}
            <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1 font-semibold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{avgDuration}h duración promedio</span>
            </div>
          </CardContent>
        </Card>

        {/* Activos */}
        <Card className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div>
              <CardTitle className="text-sm font-extrabold tracking-wide uppercase text-zinc-550 dark:text-zinc-400">Cursos Activos</CardTitle>
              <CardDescription className="text-[10px]">Programas listos para cursar</CardDescription>
            </div>
            <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-900 dark:text-zinc-100">
              <Activity className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            {loading ? (
              <div className="h-9 w-16 bg-zinc-100 dark:bg-zinc-900 animate-pulse rounded" />
            ) : (
              <div className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">{activeCourses}</div>
            )}
            <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1 font-semibold">
              {totalCourses > 0 ? Math.round((activeCourses / totalCourses) * 100) : 0}% del total general
            </div>
          </CardContent>
        </Card>

        {/* En Progreso */}
        <Card className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div>
              <CardTitle className="text-sm font-extrabold tracking-wide uppercase text-zinc-550 dark:text-zinc-400">En Progreso</CardTitle>
              <CardDescription className="text-[10px]">Cursos dictándose actualmente</CardDescription>
            </div>
            <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-650 dark:text-zinc-400">
              <Hourglass className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            {loading ? (
              <div className="h-9 w-16 bg-zinc-100 dark:bg-zinc-900 animate-pulse rounded" />
            ) : (
              <div className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">{inProgressCourses}</div>
            )}
            <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1 font-semibold">
              {totalCourses > 0 ? Math.round((inProgressCourses / totalCourses) * 100) : 0}% del total general
            </div>
          </CardContent>
        </Card>

        {/* Finalizados */}
        <Card className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div>
              <CardTitle className="text-sm font-extrabold tracking-wide uppercase text-zinc-550 dark:text-zinc-400">Finalizados</CardTitle>
              <CardDescription className="text-[10px]">Cursos concluidos con éxito</CardDescription>
            </div>
            <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-450 dark:text-zinc-500">
              <CheckCircle className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            {loading ? (
              <div className="h-9 w-16 bg-zinc-100 dark:bg-zinc-900 animate-pulse rounded" />
            ) : (
              <div className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">{finishedCourses}</div>
            )}
            <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1 font-semibold">
              {totalCourses > 0 ? Math.round((finishedCourses / totalCourses) * 100) : 0}% del total general
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Organizadores estilo shadcn/ui */}
      <Card className="border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <CardHeader className="border-b border-zinc-150 dark:border-zinc-900">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>Listado Administrativo</CardTitle>
              <CardDescription>Visualiza, busca y supervisa todos los programas por su estado formativo actual.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {loading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-8 w-64 bg-zinc-100 dark:bg-zinc-900 rounded" />
              <div className="h-32 bg-zinc-100 dark:bg-zinc-900 rounded" />
            </div>
          ) : (
            <Tabs defaultValue="todos" className="w-full">
              <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-900/60 pb-3 mb-4">
                <TabsList>
                  <TabsTrigger value="todos">Todos ({totalCourses})</TabsTrigger>
                  <TabsTrigger value="activos">Activos ({activeCourses})</TabsTrigger>
                  <TabsTrigger value="progreso">En Progreso ({inProgressCourses})</TabsTrigger>
                  <TabsTrigger value="finalizados">Finalizados ({finishedCourses})</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="todos">
                {renderCoursesTable(getCoursesByStatus('Todos'))}
              </TabsContent>
              <TabsContent value="activos">
                {renderCoursesTable(getCoursesByStatus('Activo'))}
              </TabsContent>
              <TabsContent value="progreso">
                {renderCoursesTable(getCoursesByStatus('En Progreso'))}
              </TabsContent>
              <TabsContent value="finalizados">
                {renderCoursesTable(getCoursesByStatus('Finalizado'))}
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>

      {/* Modal: Ver Detalles del Curso */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 dark:bg-black/85 backdrop-blur-sm"
            onClick={() => setSelectedCourse(null)}
          />
          
          {/* Contenedor Modal */}
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden p-6 z-10 animate-scaleUp duration-250 transition-colors">
            <div className="flex items-center justify-between border-b border-zinc-150 dark:border-zinc-900 pb-3 mb-5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] tracking-wider uppercase font-bold text-zinc-400 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 rounded">
                  {selectedCourse.categoria}
                </span>
                <span className="text-zinc-400">•</span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">ID: {selectedCourse.id}</span>
              </div>
              <button 
                onClick={() => setSelectedCourse(null)}
                className="text-zinc-450 hover:text-zinc-950 dark:hover:text-zinc-50 p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 leading-tight">
                {selectedCourse.nombre}
              </h2>

              <div className="flex flex-wrap items-center gap-4 py-2 text-xs">
                <div className="flex items-center gap-1.5 text-zinc-550 dark:text-zinc-400 font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Duración: {selectedCourse.duracion} horas lectivas</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-550 dark:text-zinc-400 font-semibold">
                  <Tag className="w-4 h-4" />
                  <span>Estado:</span>
                  <StatusBadge status={selectedCourse.estado} />
                </div>
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-900/60 p-4 border border-zinc-200/60 dark:border-zinc-800/80 rounded-xl">
                <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-550 uppercase tracking-wider mb-2">
                  Descripción del Programa
                </h3>
                <p className="text-sm text-zinc-700 dark:text-zinc-350 leading-relaxed font-normal">
                  {selectedCourse.descripcion || 'Sin descripción provista.'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-150 dark:border-zinc-900 flex justify-end">
              <ActionButton
                variant="primary"
                onClick={() => setSelectedCourse(null)}
                className="text-xs font-bold uppercase tracking-wider px-6"
              >
                Cerrar Detalles
              </ActionButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
