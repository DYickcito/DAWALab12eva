'use client';

import React, { useEffect, useState } from 'react';
import { Course, CourseCard } from '@/components/courses/CourseCard';
import { ActionButton } from '@/components/ui/ActionButton';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { 
  Search, 
  Plus, 
  X, 
  Clock, 
  Tag, 
  BookOpen, 
  Sparkles,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  
  // Modal states
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  // Form states
  const [formId, setFormId] = useState('');
  const [formNombre, setFormNombre] = useState('');
  const [formCategoria, setFormCategoria] = useState('Frontend');
  const [formDuracion, setFormDuracion] = useState('');
  const [formDescripcion, setFormDescripcion] = useState('');
  const [formEstado, setFormEstado] = useState('Activo');
  
  // Form status states
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/courses');
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
        // Sugerir ID incremental para el formulario
        if (data.length > 0) {
          const maxId = Math.max(...data.map((c: Course) => c.id));
          setFormId(String(maxId + 1));
        } else {
          setFormId('1');
        }
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Update incremental ID when courses change or modal opens
  useEffect(() => {
    if (courses.length > 0) {
      const maxId = Math.max(...courses.map((c: Course) => c.id));
      setFormId(String(maxId + 1));
    } else {
      setFormId('1');
    }
  }, [courses, isRegModalOpen]);

  // Handle new course registration
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoadingSubmit(true);

    const idNum = Number(formId);
    const duracionNum = Number(formDuracion);

    // Validaciones del lado del cliente
    if (isNaN(idNum) || idNum <= 0) {
      setErrorMsg('El ID debe ser un número entero positivo.');
      setLoadingSubmit(false);
      return;
    }
    if (courses.some(c => c.id === idNum)) {
      setErrorMsg(`El ID ${idNum} ya está registrado.`);
      setLoadingSubmit(false);
      return;
    }
    if (formNombre.trim().length < 3) {
      setErrorMsg('El nombre debe tener al menos 3 caracteres.');
      setLoadingSubmit(false);
      return;
    }
    if (isNaN(duracionNum) || duracionNum <= 0) {
      setErrorMsg('La duración debe ser un número mayor a 0 horas.');
      setLoadingSubmit(false);
      return;
    }

    try {
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: idNum,
          nombre: formNombre,
          categoria: formCategoria,
          duracion: duracionNum,
          descripcion: formDescripcion,
          estado: formEstado
        })
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMsg('¡Curso registrado exitosamente!');
        // Limpiar formulario parcial
        setFormNombre('');
        setFormDuracion('');
        setFormDescripcion('');
        setFormEstado('Activo');
        
        // Recargar cursos
        await fetchCourses();
        
        // Cerrar modal tras un segundo
        setTimeout(() => {
          setIsRegModalOpen(false);
          setSuccessMsg('');
        }, 1200);
      } else {
        setErrorMsg(result.error || 'Error al registrar el curso.');
      }
    } catch (error) {
      setErrorMsg('Error de red al intentar registrar el curso.');
    } finally {
      setLoadingSubmit(false);
    }
  };

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.descripcion?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || course.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Todas', 'Frontend', 'Backend', 'Mobile', 'DevOps', 'Database', 'AI'];

  return (
    <div className="space-y-8 animate-fadeIn duration-500">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-900 pb-6 transition-colors">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2.5">
            <BookOpen className="w-8 h-8" />
            Catálogo de Cursos
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1.5 font-medium">
            Explora e interactúa con nuestra oferta tecnológica de alta demanda.
          </p>
        </div>
        <ActionButton 
          variant="primary" 
          onClick={() => setIsRegModalOpen(true)}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider py-2.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Registrar Curso
        </ActionButton>
      </div>

      {/* Barra de Filtros y Búsqueda */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar por nombre o descripción..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500 transition-all shadow-sm"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold select-none border transition-all ${
                selectedCategory === cat
                  ? 'bg-zinc-900 text-zinc-50 border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
                  : 'bg-white dark:bg-zinc-950 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Responsivo de Cursos */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-[380px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl" />
          ))}
        </div>
      ) : filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onDetailsClick={(c) => setSelectedCourse(c)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950/20">
          <AlertCircle className="w-10 h-10 mx-auto text-zinc-450 dark:text-zinc-650" />
          <h3 className="mt-4 text-base font-bold text-zinc-800 dark:text-zinc-200">No se encontraron cursos</h3>
          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
            No hay registros que coincidan con la búsqueda o la categoría seleccionada. Intente modificando los filtros o agregue un nuevo curso.
          </p>
        </div>
      )}

      {/* Modal: Registrar Curso */}
      {isRegModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 dark:bg-black/85 backdrop-blur-sm"
            onClick={() => !loadingSubmit && setIsRegModalOpen(false)}
          />
          
          {/* Contenedor Modal */}
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden p-6 z-10 animate-scaleUp duration-250 transition-colors">
            <div className="flex items-center justify-between border-b border-zinc-150 dark:border-zinc-900 pb-3 mb-5">
              <h2 className="text-lg font-extrabold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-zinc-500" />
                Nuevo Curso
              </h2>
              <button 
                onClick={() => !loadingSubmit && setIsRegModalOpen(false)}
                className="text-zinc-450 hover:text-zinc-950 dark:hover:text-zinc-50 p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-all"
                disabled={loadingSubmit}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* ID del Curso */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-450 mb-1.5">
                  ID del Curso (Manual / Auto)
                </label>
                <input
                  type="number"
                  required
                  placeholder="Ej: 7"
                  value={formId}
                  onChange={(e) => setFormId(e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500 font-semibold"
                  disabled={loadingSubmit}
                />
              </div>

              {/* Nombre */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-450 mb-1.5">
                  Nombre del Curso
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Next.js Avanzado"
                  value={formNombre}
                  onChange={(e) => setFormNombre(e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500"
                  disabled={loadingSubmit}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Categoría */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-450 mb-1.5">
                    Categoría
                  </label>
                  <select
                    value={formCategoria}
                    onChange={(e) => setFormCategoria(e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                    disabled={loadingSubmit}
                  >
                    {categories.filter(c => c !== 'Todas').map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Duración */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-450 mb-1.5">
                    Duración (Horas)
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="Ej: 40"
                    value={formDuracion}
                    onChange={(e) => setFormDuracion(e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500"
                    disabled={loadingSubmit}
                  />
                </div>
              </div>

              {/* Estado */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-450 mb-1.5">
                  Estado Inicial
                </label>
                <select
                  value={formEstado}
                  onChange={(e) => setFormEstado(e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                  disabled={loadingSubmit}
                >
                  <option value="Activo">Activo</option>
                  <option value="En Progreso">En Progreso</option>
                  <option value="Finalizado">Finalizado</option>
                </select>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-450 mb-1.5">
                  Descripción (Opcional)
                </label>
                <textarea
                  placeholder="Detalles sobre el temario, tecnologías a utilizar..."
                  value={formDescripcion}
                  onChange={(e) => setFormDescripcion(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500 resize-none"
                  disabled={loadingSubmit}
                />
              </div>

              {/* Mensajes de feedback */}
              {errorMsg && (
                <div className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 border border-red-250 dark:border-red-900/50 rounded-lg text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="flex items-start gap-2 p-3 bg-zinc-100 dark:bg-zinc-900/50 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* Botón de Envío */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-900 flex justify-end gap-3">
                <ActionButton
                  type="button"
                  variant="secondary"
                  onClick={() => setIsRegModalOpen(false)}
                  disabled={loadingSubmit}
                  className="text-xs"
                >
                  Cancelar
                </ActionButton>
                <ActionButton
                  type="submit"
                  variant="primary"
                  loading={loadingSubmit}
                  className="text-xs font-bold uppercase tracking-wider px-6"
                >
                  Registrar
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}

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
