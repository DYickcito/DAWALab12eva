import React from 'react';
import { StatusBadge } from '../ui/StatusBadge';
import { ActionButton } from '../ui/ActionButton';
import { Code2, Server, Smartphone, Cpu, Database, Network, Clock } from 'lucide-react';

export interface Course {
  id: number;
  nombre: string;
  categoria: string;
  duracion: number;
  descripcion: string;
  estado: string;
}

interface CourseCardProps {
  course: Course;
  onDetailsClick?: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onDetailsClick }) => {
  // Ilustración dinámica en escala de grises basada en la categoría
  const renderCategoryIllustration = (category: string) => {
    const iconClass = "w-12 h-12 text-zinc-400 dark:text-zinc-600 transition-transform duration-300 group-hover:scale-110";
    
    switch (category.toLowerCase()) {
      case 'frontend':
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <Code2 className={iconClass} />
          </div>
        );
      case 'backend':
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <Server className={iconClass} />
          </div>
        );
      case 'mobile':
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <Smartphone className={iconClass} />
          </div>
        );
      case 'devops':
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <Cpu className={iconClass} />
          </div>
        );
      case 'database':
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <Database className={iconClass} />
          </div>
        );
      case 'ai':
      default:
        return (
          <div className="relative w-full h-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <Network className={iconClass} />
          </div>
        );
    }
  };

  return (
    <div className="group flex flex-col justify-between overflow-hidden bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:shadow-lg dark:hover:shadow-black/50 transition-all duration-355 hover:border-zinc-300 dark:hover:border-zinc-700 h-[380px]">
      <div className="h-32 w-full relative">
        {renderCategoryIllustration(course.categoria)}
        <div className="absolute top-3 right-3">
          <StatusBadge status={course.estado} />
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] tracking-wider uppercase font-semibold text-zinc-400 dark:text-zinc-500">
              {course.categoria}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{course.duracion}h</span>
            </div>
          </div>

          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors duration-200">
            {course.nombre}
          </h3>

          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
            {course.descripcion || 'Sin descripción detallada.'}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-900">
          <ActionButton
            variant="secondary"
            className="w-full text-xs font-semibold py-1.5"
            onClick={() => onDetailsClick?.(course)}
          >
            Ver Detalles
          </ActionButton>
        </div>
      </div>
    </div>
  );
};
