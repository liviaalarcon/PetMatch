import React from 'react';
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { PetImage } from '../components/PetImage';
import { PHOTO_ASSETS } from '../data/initialData';

interface WelcomeViewProps {
  onStartAuth: () => void;
  onQuickExplore: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  onStartAuth,
  onQuickExplore,
}) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-lavanda-suave via-lavanda-suave/55 to-primary md:bg-none md:bg-surface flex flex-col">
      <div className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 md:py-16 flex flex-col md:grid md:grid-cols-12 md:gap-12 md:items-center justify-between">
        {/* Left / Center Brand Hero */}
        <section className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left gap-6 my-auto md:my-0">
          <div className="w-24 h-24 md:w-20 md:h-20 rounded-2xl bg-surface-container-lowest shadow-lg flex items-center justify-center p-4">
            <BrandLogo className="w-full h-full" />
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-display text-4xl sm:text-5xl text-on-lavanda-suave md:text-on-surface tracking-tight text-balance">
              PetMatch
            </h1>
            <p className="font-title text-lg sm:text-xl text-on-lavanda-suave md:text-on-surface-variant max-w-md text-balance">
              Conectando animais aos seus lares com tecnologia inteligente para reencontros seguros.
            </p>
          </div>

          <div className="hidden md:grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 w-full">
            <div className="rounded-xl bg-surface-container-lowest p-4 border border-outline-variant/40">
              <MapPin className="w-5 h-5 text-primary mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-on-surface">Mapa local</p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Alertas geolocalizados em tempo real por bairro.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-4 border border-outline-variant/40">
              <Sparkles className="w-5 h-5 text-primary mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-on-surface">PetMatch IA</p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Comparação de características entre perdidos e encontrados.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-4 border border-outline-variant/40">
              <ShieldCheck className="w-5 h-5 text-primary mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-on-surface">Contato seguro</p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Comunicação direta e confirmação pelos tutores.
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onStartAuth}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest md:bg-primary text-primary md:text-on-primary border border-outline-variant md:border-transparent px-7 py-3.5 text-sm font-semibold shadow-md transition-transform duration-150 hover:opacity-95 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Começar agora</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onQuickExplore}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center rounded-full bg-surface-container-lowest/20 md:bg-surface-container-lowest text-on-primary md:text-on-surface border border-white/40 md:border-outline-variant px-6 py-3.5 text-sm font-semibold transition-colors duration-150 hover:bg-surface-container-lowest/30 md:hover:bg-surface-container whitespace-nowrap shrink-0"
            >
              Explorar ocorrências
            </button>
          </div>
        </section>

        {/* Desktop Visual Showcase Panel */}
        <section className="hidden md:flex md:col-span-6 flex-col gap-4">
          <div className="rounded-2xl bg-gradient-to-br from-lavanda-suave/50 via-primary-container/60 to-tertiary-container p-6 border border-outline-variant/40">
            <div className="grid grid-cols-2 gap-4 items-stretch">
              <div className="rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <PetImage
                    src={PHOTO_ASSETS.thor}
                    alt="Thor, Golden Retriever"
                    species="Cachorro"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-xs font-semibold text-primary">Perdido · 450 m</p>
                  <p className="font-title text-sm font-semibold text-on-surface mt-0.5">
                    Thor · Vila Mariana
                  </p>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <PetImage
                    src={PHOTO_ASSETS.luna}
                    alt="Luna, Gata Siamês"
                    species="Gato"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-xs font-semibold text-on-tertiary-container">
                    Encontrado · 780 m
                  </p>
                  <p className="font-title text-sm font-semibold text-on-surface mt-0.5">
                    Luna · Paraíso
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-surface-container-lowest p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-on-surface-variant">PetMatch Inteligente</p>
                <p className="text-sm font-semibold text-on-surface">
                  Correspondência automática entre alertas próximos
                </p>
              </div>
              <span className="font-mono text-sm font-semibold text-primary tabular-nums whitespace-nowrap">
                94% compatível
              </span>
            </div>
          </div>
        </section>

        {/* Mobile Bottom Caption */}
        <footer className="md:hidden text-center pt-4">
          <p className="text-xs text-on-primary">
            Tecnologia inteligente para reencontros seguros
          </p>
        </footer>
      </div>
    </div>
  );
};
