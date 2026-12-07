import React from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  Info,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { PetImage } from '../components/PetImage';
import { PetOccurrence, SmartMatch } from '../types/pet';
import { formatDateBR, formatDistance } from '../utils/matching';

interface SmartMatchViewProps {
  pets: PetOccurrence[];
  matches: SmartMatch[];
  onBack: () => void;
  onSelectPet: (petId: string) => void;
  onConfirmMatch: (matchId: string) => void;
  onDismissMatch: (matchId: string) => void;
}

export const SmartMatchView: React.FC<SmartMatchViewProps> = ({
  pets,
  matches,
  onBack,
  onSelectPet,
  onConfirmMatch,
  onDismissMatch,
}) => {
  const activeMatches = matches
    .filter((m) => !m.dismissed)
    .sort((a, b) => b.score - a.score);

  return (
    <div className="flex flex-col gap-6">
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
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PetMatch Inteligente</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl text-on-surface text-balance">
              Encontramos possíveis correspondências
            </h1>
          </div>
        </div>
      </div>

      <p className="text-sm text-on-surface-variant max-w-2xl">
        Nossa análise comparou pelagem, espécie, porte e proximidade geográfica entre alertas de
        animais perdidos e encontrados.
      </p>

      {/* Required Disclaimer Alert */}
      <div
        role="alert"
        className="rounded-xl bg-tertiary-container text-on-tertiary-container p-4 border border-azul-lavanda/60 flex items-start gap-3"
      >
        <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-sm font-medium text-pretty">
          A semelhança é uma sugestão e precisa ser confirmada pelos responsáveis.
        </p>
      </div>

      {activeMatches.length === 0 ? (
        <div className="rounded-2xl bg-surface-container-lowest p-10 text-center border border-outline-variant/40 flex flex-col items-center gap-3">
          <Sparkles className="w-8 h-8 text-primary/70" aria-hidden="true" />
          <p className="font-title text-base font-semibold text-on-surface">
            Nenhuma correspondência pendente no momento
          </p>
          <p className="text-sm text-on-surface-variant max-w-md">
            Sempre que um novo animal perdido ou encontrado for cadastrado na região, compararemos
            automaticamente os registros.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {activeMatches.map((match) => {
            const lostPet = pets.find((p) => p.id === match.lostPetId);
            const foundPet = pets.find((p) => p.id === match.foundPetId);
            if (!lostPet || !foundPet) return null;

            return (
              <article
                key={match.id}
                className="rounded-2xl bg-surface-container-lowest p-5 border border-azul-lavanda/60 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-4">
                  {/* Score Row */}
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-on-surface-variant">
                        Índice de compatibilidade
                      </span>
                      <p className="font-headline text-xl text-primary tabular-nums">
                        {match.score}% semelhante
                      </p>
                    </div>
                    <div
                      className="w-28 h-2.5 rounded-full bg-surface-container overflow-hidden"
                      role="progressbar"
                      aria-valuenow={match.score}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        style={{ width: `${match.score}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-azul-lavanda to-primary"
                      />
                    </div>
                  </div>

                  {/* Side-by-Side Comparison Photos */}
                  <div className="grid grid-cols-2 gap-3 relative">
                    <button
                      type="button"
                      onClick={() => onSelectPet(lostPet.id)}
                      className="text-left flex flex-col gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                    >
                      <div className="rounded-xl overflow-hidden aspect-[4/3] bg-surface-container">
                        <PetImage
                          src={lostPet.imageUrl}
                          alt={`${lostPet.name} cadastrado como perdido`}
                          species={lostPet.species}
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-primary">Perdido</p>
                        <p className="font-title text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                          {lostPet.name}
                        </p>
                        <p className="text-xs text-on-surface-variant">
                          {lostPet.neighborhood} · {formatDateBR(lostPet.dateISO)}
                        </p>
                      </div>
                    </button>

                    <div
                      className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-surface-container-lowest border-2 border-azul-lavanda shadow-md flex items-center justify-center text-primary pointer-events-none"
                      aria-hidden="true"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPet(foundPet.id)}
                      className="text-left flex flex-col gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                    >
                      <div className="rounded-xl overflow-hidden aspect-[4/3] bg-surface-container">
                        <PetImage
                          src={foundPet.imageUrl}
                          alt={`${foundPet.name} encontrado`}
                          species={foundPet.species}
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-on-tertiary-container">
                          Encontrado
                        </p>
                        <p className="font-title text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                          {foundPet.name}
                        </p>
                        <p className="text-xs text-on-surface-variant">
                          {foundPet.neighborhood} · {formatDistance(foundPet.distanceMeters)}
                        </p>
                      </div>
                    </button>
                  </div>

                  {/* Highlighted Matching Traits (Unboxed clean list) */}
                  <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant/40">
                    <span className="text-xs font-semibold text-on-surface">
                      Características semelhantes destacadas
                    </span>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-on-tertiary-container">
                      {match.matchingTraits.map((trait) => (
                        <li key={trait} className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                          <span>{trait}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Metrics */}
                  <div className="rounded-xl bg-surface p-3.5 flex flex-col gap-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-on-surface-variant inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                        Distância entre registros
                      </span>
                      <span className="font-mono font-medium text-on-surface tabular-nums">
                        {formatDistance(match.distanceMeters)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-on-surface-variant">Diferença de horário</span>
                      <span className="font-mono font-medium text-on-surface tabular-nums">
                        {match.timeDiffHours} horas
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectPet(foundPet.id)}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                  >
                    Ver correspondência
                  </button>

                  {match.confirmed ? (
                    <span className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-success-container text-on-success-container px-4 py-2.5 text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Confirmada
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onConfirmMatch(match.id)}
                      className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-primary-container text-on-primary-container px-4 py-2.5 text-xs font-semibold hover:opacity-90"
                    >
                      É o mesmo pet
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onDismissMatch(match.id)}
                    aria-label="Descartar sugestão"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container px-3"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
