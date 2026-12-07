import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCheck,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AppNotification } from '../types/pet';

interface NotificationsViewProps {
  notifications: AppNotification[];
  onBack: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (notification: AppNotification) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onBack,
  onMarkAllRead,
  onSelectNotification,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter((n) => n.unread).length;
  const visible =
    filter === 'unread' ? notifications.filter((n) => n.unread) : notifications;

  const getIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'match':
        return {
          Icon: Sparkles,
          boxClass: 'bg-tertiary-container text-on-tertiary-container',
        };
      case 'nearby':
        return {
          Icon: MapPin,
          boxClass: 'bg-primary-container text-primary',
        };
      case 'message':
        return {
          Icon: MessageCircle,
          boxClass: 'bg-lavanda-suave/45 text-on-surface',
        };
      case 'system':
      default:
        return {
          Icon: ShieldCheck,
          boxClass: 'bg-success-container text-on-success-container',
        };
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Voltar"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant/60 hover:bg-surface-container transition-colors"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl text-on-surface">
              Notificações
            </h1>
            <p className="text-xs text-on-surface-variant tabular-nums">
              {unreadCount > 0
                ? `${unreadCount} ${unreadCount === 1 ? 'não lida' : 'não lidas'}`
                : 'Todas as notificações lidas'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                filter === 'all'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Todas
            </button>
            <button
              type="button"
              onClick={() => setFilter('unread')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                filter === 'unread'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Não lidas ({unreadCount})
            </button>
          </div>

          {unreadCount > 0 ? (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
            >
              <CheckCheck className="w-4 h-4" aria-hidden="true" />
              <span>Marcar lidas</span>
            </button>
          ) : null}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl bg-surface-container-lowest p-10 text-center border border-outline-variant/40">
          <p className="font-title text-base font-semibold text-on-surface">
            Nenhuma notificação por aqui
          </p>
          <p className="text-sm text-on-surface-variant mt-1">
            Você está em dia com todos os alertas da sua região.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((notif) => {
            const { Icon, boxClass } = getIcon(notif.type);
            return (
              <button
                key={notif.id}
                type="button"
                onClick={() => onSelectNotification(notif)}
                className={`w-full text-left rounded-2xl p-4 border transition-colors flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  notif.unread
                    ? 'bg-surface-container-lowest border-azul-lavanda/70 shadow-sm hover:bg-surface'
                    : 'bg-surface-container-lowest/75 border-outline-variant/40 hover:bg-surface-container-lowest'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${boxClass}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-sm font-semibold text-on-surface">
                      {notif.title}
                    </span>
                    <span className="font-mono text-xs text-on-surface-variant shrink-0 tabular-nums">
                      {notif.timeLabel}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant text-pretty">{notif.body}</p>
                  {notif.unread ? (
                    <span className="text-xs font-semibold text-primary pt-0.5">
                      Nova atualização
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
