import React from 'react';

type CourseStatus = 'Activo' | 'En Progreso' | 'Finalizado';

interface StatusBadgeProps {
  status: CourseStatus | string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const normalizedStatus = status as CourseStatus;

  const config = {
    'Activo': {
      styles: 'bg-zinc-100 text-zinc-900 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700',
      dotColor: 'bg-zinc-900 dark:bg-zinc-100 animate-pulse',
      label: 'Activo'
    },
    'En Progreso': {
      styles: 'bg-zinc-50 text-zinc-700 border-zinc-300 border-dashed dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800',
      dotColor: 'bg-zinc-400 dark:bg-zinc-500',
      label: 'En Progreso'
    },
    'Finalizado': {
      styles: 'bg-zinc-100/50 text-zinc-400 border-zinc-200/60 dark:bg-zinc-900/40 dark:text-zinc-500 dark:border-zinc-800/50',
      dotColor: 'bg-zinc-300 dark:bg-zinc-700',
      label: 'Finalizado'
    }
  };

  const current = config[normalizedStatus] || {
    styles: 'bg-zinc-100 text-zinc-800 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800',
    dotColor: 'bg-zinc-400',
    label: status
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border select-none transition-colors ${current.styles} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${current.dotColor}`} />
      {current.label}
    </span>
  );
};
