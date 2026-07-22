import React, { useEffect, useRef } from 'react';
import { IconX } from '@tabler/icons-react';

interface ConfirmModalProps {
  show: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  show,
  title,
  message,
  confirmText = 'Ya',
  cancelText = 'Batal',
  variant = 'primary',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (show) {
      confirmRef.current?.focus();
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onCancel();
      };
      document.addEventListener('keydown', handleEsc);
      return () => document.removeEventListener('keydown', handleEsc);
    }
  }, [show, onCancel]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onCancel} />
      
      {/* Content */}
      <div
        className="relative w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl z-10 flex flex-col p-6 animate-in fade-in zoom-in-95 duration-200 text-slate-800"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <h4 className="font-display font-extrabold text-slate-900 text-base" id="confirm-modal-title">
            {title}
          </h4>
          <button
            type="button"
            className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            onClick={onCancel}
            aria-label="Tutup"
          >
            <IconX size={16} />
          </button>
        </div>

        <div className="text-sm text-slate-500 font-medium leading-relaxed mb-6">
          {message}
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="px-4 py-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-500 hover:text-slate-850 rounded-lg transition-colors cursor-pointer"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={`px-4.5 py-2.5 rounded-lg text-xs font-bold text-white shadow-md transition-all active:scale-[0.98] cursor-pointer ${
              variant === 'danger'
                ? 'bg-red-600 hover:bg-red-750'
                : 'bg-ts-primary hover:bg-ts-primary-hover'
            }`}
            onClick={onConfirm}
            ref={confirmRef}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
