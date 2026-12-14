import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  badge: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  accent?: 'emerald' | 'sky' | 'amber';
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}

const accentStyles: Record<NonNullable<SectionHeaderProps['accent']>, string> = {
  emerald: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-950/40 border-emerald-500/30',
  sky: 'text-sky-700 dark:text-sky-400 bg-sky-500/10 dark:bg-sky-950/40 border-sky-500/30',
  amber: 'text-amber-700 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-950/40 border-amber-500/30',
};

export function SectionHeader({
  badge,
  title,
  description,
  icon,
  accent = 'emerald',
  align = 'left',
  action,
  className,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'mb-8 sm:mb-10',
        isCentered
          ? 'text-center max-w-3xl mx-auto'
          : 'flex flex-col md:flex-row md:items-end justify-between gap-4',
        className
      )}
    >
      <div className={cn(isCentered && 'flex flex-col items-center')}>
        <div
          className={cn(
            'inline-flex items-center space-x-2 text-xs font-mono px-3 py-1 rounded-full border mb-2.5',
            accentStyles[accent]
          )}
        >
          {icon}
          <span>{badge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        {description && (
          <p className={cn('text-slate-600 dark:text-slate-400 text-sm mt-1.5 leading-relaxed', !isCentered && 'max-w-2xl')}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
