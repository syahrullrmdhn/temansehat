import React from 'react';
import { IconPill } from '@tabler/icons-react';
import StatusBadge from './StatusBadge';
import type { TodaySchedule } from '../../types';

interface MedicationCardProps {
  item: TodaySchedule;
  onConfirm: (item: TodaySchedule) => void;
  onSkip?: (item: TodaySchedule) => void;
  elderly?: boolean;
}

export default function MedicationCard({ item, onConfirm, onSkip, elderly }: MedicationCardProps) {
  const borderClass =
    item.status === 'taken'
      ? 'border-green-200 bg-green-50/50'
      : item.status === 'due'
      ? 'border-yellow-200 bg-yellow-50/50'
      : item.status === 'missed'
      ? 'border-red-200 bg-red-50/50'
      : 'border-ts-primary/20 bg-ts-primary/5';

  if (elderly) {
    // Elderly layout: High accessibility, huge click targets, premium card look
    return (
      <div
        className="bg-white border-2 border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between"
        role="article"
        aria-label={`${item.medicationName}, ${item.dosage}, pukul ${item.timeOfDay}`}
      >
        <div className="flex align-start gap-4 mb-4">
          <div
            className="flex items-center justify-center w-14 h-14 rounded-xl bg-ts-primary-light text-ts-primary border border-ts-primary/10 flex-shrink-0"
            aria-hidden="true"
          >
            <IconPill size={28} stroke={2.5} />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="font-display font-black text-slate-900 text-xl leading-tight">
              {item.medicationName}
            </h3>
            <p className="text-slate-500 font-bold text-base leading-none">
              Dosis: {item.dosage}
            </p>
            <div className="font-display font-black text-lg text-ts-primary pt-0.5">
              Jam Minum: {item.timeOfDay}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <StatusBadge status={item.status} size="lg" />
        </div>

        {(item.status === 'due' || item.status === 'upcoming') && (
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              className="h-[56px] text-lg font-bold tracking-wider rounded-lg bg-ts-primary hover:bg-ts-primary-hover text-white flex-1 active:scale-[0.98] transition-all shadow-md outline-none focus:ring-4 focus:ring-ts-primary/30 cursor-pointer"
              onClick={() => onConfirm(item)}
              aria-label={`Konfirmasi ${item.medicationName} sudah diminum`}
            >
              SUDAH MINUM
            </button>
            {onSkip && (
              <button
                className="h-[56px] text-lg font-bold tracking-wider rounded-lg border-2 border-slate-200 text-slate-500 hover:border-slate-350 hover:text-slate-700 active:scale-[0.98] transition-all px-6 outline-none focus:ring-4 focus:ring-slate-100 cursor-pointer"
                onClick={() => onSkip(item)}
                aria-label={`Lewati ${item.medicationName}`}
              >
                Lewati
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // Caregiver Layout: Sleek, modern list item card matching intentui
  return (
    <div
      className={`rounded-2xl border p-4.5 transition-all duration-300 hover:scale-[1.005] hover:shadow-md ${borderClass}`}
      role="article"
      aria-label={`${item.medicationName}, ${item.dosage}, ${item.timeOfDay}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-400 flex-shrink-0"
            aria-hidden="true"
          >
            <IconPill size={18} />
          </div>
          <div>
            <h4 className="font-display font-extrabold text-slate-900 text-sm leading-tight">{item.medicationName}</h4>
            <p className="text-slate-450 text-xs font-bold mt-0.5">{item.dosage}</p>
          </div>
        </div>
        <div className="font-display font-extrabold text-xs text-ts-primary bg-slate-50 px-2.5 py-1 border border-slate-200 rounded-lg">
          {item.timeOfDay}
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4.5 pt-3 border-t border-slate-100">
        <StatusBadge status={item.status} size="sm" />
        
        {(item.status === 'due' || item.status === 'upcoming') && (
          <div className="flex gap-2">
            <button
              className="px-3 py-1.5 text-xs font-bold text-white bg-ts-primary hover:bg-ts-primary-hover rounded-lg transition-colors focus:ring-1 focus:ring-ts-primary cursor-pointer"
              onClick={() => onConfirm(item)}
              aria-label={`Konfirmasi ${item.medicationName}`}
            >
              Konfirmasi
            </button>
            {onSkip && (
              <button
                className="px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors focus:ring-1 focus:ring-slate-350 cursor-pointer"
                onClick={() => onSkip(item)}
                aria-label={`Lewati ${item.medicationName}`}
              >
                Lewati
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
