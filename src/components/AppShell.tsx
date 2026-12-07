import React from 'react';
import { Bell, Home, Map, PlusCircle, User } from 'lucide-react';
import { AppRoute } from '../types/pet';

interface AppShellProps {
  currentRoute: AppRoute;
  unreadCount: number;
  onNavigate: (route: AppRoute) => void;
  onOpenRegisterLost: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentRoute,
  unreadCount,
  onNavigate,
  onOpenRegisterLost,
  children,
}) => {
  const navItems: { route: AppRoute; label: string }[] = [
    { route: 'home', label: 'Início' },
    { route: 'map', label: 'Mapa' },
    { route: 'matches', label: 'Correspondências' },
    { route: 'notifications', label: unreadCount > 0 ? `Notificações (${unreadCount})` : 'Notificações' },
    { route: 'profile', label: 'Perfil' },
  ];

  const mobileTabs: {
    route: AppRoute;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { route: 'home', label: 'Início', icon: Home },
    { route: 'map', label: 'Mapa', icon: Map },
    { route: 'register', label: 'Cadastrar', icon: PlusCircle },
    { route: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* Desktop Top Bar (3-zone contract: Brand — Nav Links — Primary Action) */}
      <header className="hidden md:block sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-xl tracking-tight text-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1"
          >
            PetMatch
          </button>

          <nav aria-label="Navegação principal" className="flex items-center gap-6">
            {navItems.map((item) => {
              const isActive =
                currentRoute === item.route ||
                (currentRoute === 'details' && item.route === 'home');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-t-sm ${
                    isActive
                      ? 'text-primary border-primary font-semibold'
                      : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-outline-variant'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenRegisterLost}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Publicar alerta
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Header */}
      <header className="md:hidden sticky top-0 z-30 h-14 bg-surface/95 backdrop-blur-md border-b border-outline-variant/40 px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg text-primary whitespace-nowrap shrink-0 min-h-[44px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1"
        >
          PetMatch
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onNavigate('matches')}
            className={`min-h-[44px] px-3 text-xs font-semibold whitespace-nowrap shrink-0 rounded-lg transition-colors ${
              currentRoute === 'matches'
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            PetMatch IA
          </button>

          <button
            type="button"
            onClick={() => onNavigate('notifications')}
            aria-label={`Notificações${unreadCount > 0 ? `, ${unreadCount} não lidas` : ''}`}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Bell className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            {unreadCount > 0 ? (
              <span className="ml-0.5 text-[11px] font-mono font-semibold text-primary tabular-nums">
                {unreadCount}
              </span>
            ) : null}
          </button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 md:pb-12">
        {children}
      </main>

      {/* Desktop Quiet Footer */}
      <footer className="hidden md:block border-t border-outline-variant/40 bg-surface-container-lowest/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between text-xs text-on-surface-variant">
          <span>PetMatch — Conectando animais aos seus lares</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="hover:text-primary transition-colors"
            >
              Mapa da comunidade
            </button>
            <button
              type="button"
              onClick={() => onNavigate('matches')}
              className="hover:text-primary transition-colors"
            >
              Correspondência inteligente
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="hover:text-primary transition-colors"
            >
              Configurações de conta
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (4 destinations, 64px height) */}
      <nav
        aria-label="Navegação inferior"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/60 px-2"
      >
        <ul className="grid grid-cols-4 h-full items-center">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              currentRoute === tab.route ||
              (tab.route === 'home' && currentRoute === 'details');
            return (
              <li key={tab.route} className="h-full">
                <button
                  type="button"
                  onClick={() => onNavigate(tab.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <Icon
                    className="w-5 h-5"
                    strokeWidth={isActive ? 2.4 : 1.9}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] leading-tight whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};
