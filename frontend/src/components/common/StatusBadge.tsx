import React from 'react';
import {
  IconCircleCheck,
  IconPlayerSkipForward,
  IconAlertTriangle,
  IconClock,
  IconClockExclamation,
} from '@tabler/icons-react';

interface StatusBadgeProps {
  status: 'taken' | 'skipped' | 'missed' | 'upcoming' | 'due';
  size?: 'sm' | 'md' | 'lg';
}

const statusConfig = {
  taken: {
    classes: 'bg-green-50 text-green-700 border border-green-200',
    label: 'Sudah Diminum',
    Icon: IconCircleCheck,
  },
  skipped: {
    classes: 'bg-slate-50 text-slate-600 border border-slate-200',
    label: 'Dilewati',
    Icon: IconPlayerSkipForward,
  },
  missed: {
    classes: 'bg-red-50 text-red-700 border border-red-200',
    label: 'Terlewat',
    Icon: IconAlertTriangle,
  },
  upcoming: {
    classes: 'bg-ts-primary/5 text-ts-primary border border-ts-primary/15',
    label: 'Akan Datang',
    Icon: IconClock,
  },
  due: {
    classes: 'bg-yellow-55 text-yellow-800 border border-yellow-200',
    label: 'Segera Diminum',
    Icon: IconClockExclamation,
  },
};

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status];
  const iconSize = size === 'lg' ? 20 : size === 'sm' ? 14 : 16;

  const sizeClasses = 
    size === 'sm' 
      ? 'px-2 py-0.5 text-[10px] gap-1 rounded-md' 
      : size === 'lg' 
      ? 'px-3.5 py-1.5 text-sm gap-2 rounded-xl' 
      : 'px-2.5 py-1 text-xs gap-1.5 rounded-lg';

  return (
    <span
      className={`inline-flex items-center font-display font-semibold select-none border ${sizeClasses} ${config.classes}`}
      role="status"
      aria-label={config.label}
    >
      <config.Icon size={iconSize} stroke={2.5} aria-hidden="true" className="flex-shrink-0" />
      <span>{config.label}</span>
    </span>
  );
}
