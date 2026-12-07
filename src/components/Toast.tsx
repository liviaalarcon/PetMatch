import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const isSuccess = toast.tone !== 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-50 rounded-xl bg-on-surface text-surface-container-lowest px-4 py-3 shadow-lg flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {isSuccess ? (
          <CheckCircle2 className="w-5 h-5 text-success-container shrink-0" aria-hidden="true" />
        ) : (
          <Info className="w-5 h-5 text-azul-lavanda shrink-0" aria-hidden="true" />
        )}
        <p className="text-sm font-medium text-pretty">{toast.text}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Fechar aviso"
        className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors shrink-0"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
};
