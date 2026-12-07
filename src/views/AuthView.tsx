import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, MapPin, User } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

interface AuthViewProps {
  initialEmail?: string;
  onBack: () => void;
  onAuthenticate: (payload: { name: string; email: string; neighborhood: string }) => void;
  onShowToast: (message: string, tone?: 'success' | 'info') => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  initialEmail = 'camila.souza@email.com',
  onBack,
  onAuthenticate,
  onShowToast,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('Camila Souza');
  const [email, setEmail] = useState(initialEmail);
  const [neighborhood, setNeighborhood] = useState('Vila Mariana');
  const [password, setPassword] = useState('petmatch123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Informe um endereço de e-mail válido.');
      return;
    }
    if (password.length < 4) {
      setErrorMsg('A senha deve ter pelo menos 4 caracteres.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setErrorMsg('Informe seu nome completo para criar a conta.');
      return;
    }
    setErrorMsg('');
    onAuthenticate({
      name: mode === 'signup' ? name.trim() : 'Camila Souza',
      email: email.trim(),
      neighborhood: neighborhood.trim() || 'Vila Mariana',
    });
  };

  return (
    <div className="min-h-screen w-full bg-surface flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        {/* Desktop Context Panel */}
        <div className="hidden md:flex md:col-span-5 rounded-2xl bg-gradient-to-b from-lavanda-suave/50 to-primary-container/70 p-8 flex-col justify-between border border-outline-variant/40">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-lavanda-suave to-primary p-2 flex items-center justify-center shadow-sm">
              <BrandLogo variant="inverted" className="w-full h-full" />
            </div>
            <span className="font-headline text-xl text-on-surface">PetMatch</span>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-display text-3xl text-on-surface text-balance">
              Cada detalhe ajuda um pet a voltar para casa.
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed text-pretty">
              Publique alertas geolocalizados, acompanhe avistamentos próximos e receba sugestões
              automáticas de correspondência visual.
            </p>
          </div>

          <p className="text-xs text-on-surface-variant">
            Comunidade ativa em São Paulo e região
          </p>
        </div>

        {/* Auth Card */}
        <div className="md:col-span-7 rounded-2xl bg-surface-container-lowest p-6 sm:p-10 shadow-sm border border-outline-variant/40 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={onBack}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Voltar</span>
              </button>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    mode === 'login'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Entrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMsg('');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    mode === 'signup'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Criar conta
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <h1 className="font-display text-2xl sm:text-3xl text-on-surface text-balance">
                {mode === 'login' ? 'Bem-vindo ao PetMatch' : 'Crie sua conta no PetMatch'}
              </h1>
              <p className="text-sm text-on-surface-variant">
                Estamos aqui para ajudar você a encontrar quem ama.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === 'signup' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-on-surface">Nome completo</span>
                  <div className="relative flex items-center">
                    <User
                      className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome"
                      className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-on-surface">Bairro principal</span>
                  <div className="relative flex items-center">
                    <MapPin
                      className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Ex.: Vila Mariana"
                      className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </div>
                </label>
              </div>
            ) : null}

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">E-mail</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camila.souza@email.com"
                  inputMode="email"
                  className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">Senha</span>
              <div className="relative flex items-center">
                <Lock
                  className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-10 pr-12 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute right-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-on-surface-variant hover:text-on-surface rounded-md"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            {errorMsg ? (
              <p role="alert" className="text-xs font-medium text-error">
                {errorMsg}
              </p>
            ) : null}

            {mode === 'login' ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onShowToast(
                      `Enviamos instruções de redefinição para ${email || 'seu e-mail'}.`,
                      'info',
                    )
                  }
                  className="text-sm font-semibold text-primary hover:underline min-h-[36px]"
                >
                  Esqueci minha senha
                </button>
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full min-h-[48px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3.5 text-sm font-semibold shadow-sm transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              {mode === 'login' ? 'Entrar' : 'Criar minha conta'}
            </button>
          </form>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-outline-variant/60" />
            <span className="text-xs text-on-surface-variant">ou</span>
            <div className="h-px flex-1 bg-outline-variant/60" />
          </div>

          <button
            type="button"
            onClick={() =>
              onAuthenticate({
                name: 'Camila Souza',
                email: 'camila.souza@email.com',
                neighborhood: 'Vila Mariana',
              })
            }
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant px-6 py-3 text-sm font-semibold transition-colors duration-150 hover:bg-surface-container"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Continuar com Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};
