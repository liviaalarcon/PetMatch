import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Heart,
  MapPin,
  PawPrint,
  Search,
  Sparkles,
} from 'lucide-react';
import { PetImage } from '../components/PetImage';
import { PetOccurrence, SmartMatch, UserProfile } from '../types/pet';
import { formatDistance } from '../utils/matching';

interface HomeViewProps {
  user: UserProfile;
  pets: PetOccurrence[];
  matches: SmartMatch[];
  favoriteIds: string[];
  onToggleFavorite: (petId: string) => void;
  onSelectPet: (petId: string) => void;
  onOpenRegister: (mode: 'perdido' | 'encontrado') => void;
  onOpenMatches: () => void;
  onOpenMap: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  pets,
  matches,
  favoriteIds,
  onToggleFavorite,
  onSelectPet,
  onOpenRegister,
  onOpenMatches,
  onOpenMap,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | 'perdido' | 'encontrado'>('todos');
  const [speciesFilter, setSpeciesFilter] = useState<'todas' | 'Cachorro' | 'Gato'>('todas');

  const activeMatches = useMemo(
    () => matches.filter((m) => !m.dismissed).sort((a, b) => b.score - a.score),
    [matches],
  );

  const featuredMatch = activeMatches[0];
  const featuredLost = featuredMatch
    ? pets.find((p) => p.id === featuredMatch.lostPetId)
    : undefined;
  const featuredFound = featuredMatch
    ? pets.find((p) => p.id === featuredMatch.foundPetId)
    : undefined;

  const filteredPets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pets
      .filter((pet) => {
        if (pet.status === 'reencontrado') return false;
        if (statusFilter !== 'todos' && pet.status !== statusFilter) return false;
        if (speciesFilter !== 'todas' && pet.species !== speciesFilter) return false;
        if (!q) return true;
        return (
          pet.name.toLowerCase().includes(q) ||
          pet.breed.toLowerCase().includes(q) ||
          pet.color.toLowerCase().includes(q) ||
          pet.neighborhood.toLowerCase().includes(q) ||
          pet.species.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.distanceMeters - b.distanceMeters);
  }, [pets, searchQuery, statusFilter, speciesFilter]);

  const firstName = user.name.split(' ')[0] || 'Olá';

  return (
    <div className="flex flex-col gap-7">
      {/* Hero Greeting + Search + Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-5 rounded-2xl bg-surface-container-lowest p-5 sm:p-6 border border-outline-variant/40">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>
                {user.neighborhood}, {user.city} · Raio de {user.alertRadiusKm} km
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl text-on-surface text-balance">
              Olá, {firstName}! Vamos ajudar um pet hoje?
            </h1>
          </div>

          <label className="relative flex items-center">
            <Search
              className="w-5 h-5 absolute left-4 text-primary pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Procure por nome, raça, cor ou bairro"
              className="w-full rounded-full bg-surface border border-outline-variant/70 pl-11 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/80 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>
        </div>

        {/* Two Primary Action Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 items-stretch">
          <button
            type="button"
            onClick={() => onOpenRegister('perdido')}
            className="h-full text-left rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/50 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="w-11 h-11 rounded-xl bg-primary text-on-primary flex items-center justify-center relative shrink-0">
              <Search className="w-5 h-5" aria-hidden="true" />
              <PawPrint
                className="w-3.5 h-3.5 absolute -bottom-1 -right-1 bg-surface-container-lowest text-primary rounded-full p-0.5"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-semibold text-on-surface">
                Perdi um animal
              </h2>
              <p className="text-xs text-on-surface-variant">Publicar alerta na região</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenRegister('encontrado')}
            className="h-full text-left rounded-2xl bg-lavanda-suave/35 p-5 border border-lavanda-suave flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="w-11 h-11 rounded-xl bg-surface-container-lowest text-primary flex items-center justify-center relative shrink-0">
              <Heart className="w-5 h-5" aria-hidden="true" />
              <PawPrint
                className="w-3.5 h-3.5 absolute -bottom-1 -right-1 bg-primary text-on-primary rounded-full p-0.5"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-semibold text-on-surface">
                Encontrei um animal
              </h2>
              <p className="text-xs text-on-surface-variant">Ajudar no retorno ao lar</p>
            </div>
          </button>
        </div>
      </section>

      {/* Possíveis Correspondências (PetMatch Inteligente Highlight) */}
      {featuredMatch && featuredLost && featuredFound ? (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-xl text-on-surface">
              Possíveis correspondências
            </h2>
            <button
              type="button"
              onClick={onOpenMatches}
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Ver todas ({activeMatches.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenMatches}
            className="w-full text-left rounded-2xl bg-gradient-to-br from-primary-container/65 via-surface-container-lowest to-tertiary-container/60 p-5 border border-azul-lavanda/60 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3 shrink-0">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-surface-container-lowest bg-surface-container">
                    <PetImage
                      src={featuredLost.imageUrl}
                      alt={featuredLost.name}
                      species={featuredLost.species}
                    />
                  </div>
                  <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-surface-container-lowest bg-surface-container">
                    <PetImage
                      src={featuredFound.imageUrl}
                      alt={featuredFound.name}
                      species={featuredFound.species}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-on-tertiary-container">
                    <Sparkles className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>PetMatch Inteligente</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-primary tabular-nums">
                      {featuredMatch.score}% compatível
                    </span>
                  </div>
                  <h3 className="font-title text-base font-semibold text-on-surface">
                    {featuredLost.name} ↔ {featuredFound.name} ({featuredFound.neighborhood})
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    {featuredMatch.matchingTraits.join(' · ')}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-on-primary px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-center">
                <span>Comparar fotos</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        </section>
      ) : null}

      {/* Animais Próximos de Você */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-xl text-on-surface">
              Animais próximos de você
            </h2>
            <button
              type="button"
              onClick={onOpenMap}
              className="md:hidden text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Ver mapa
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Status segmented filter */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container">
              {(
                [
                  { id: 'todos', label: 'Todos' },
                  { id: 'perdido', label: 'Perdidos' },
                  { id: 'encontrado', label: 'Encontrados' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === tab.id
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Species segmented filter */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container">
              {(
                [
                  { id: 'todas', label: 'Espécies' },
                  { id: 'Cachorro', label: 'Cachorros' },
                  { id: 'Gato', label: 'Gatos' },
                ] as const
              ).map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setSpeciesFilter(sp.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    speciesFilter === sp.id
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenMap}
              className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0 ml-1"
            >
              <span>Ver no mapa</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {filteredPets.length === 0 ? (
          <div className="rounded-2xl bg-surface-container-lowest p-10 text-center border border-outline-variant/40 flex flex-col items-center gap-3">
            <PawPrint className="w-8 h-8 text-primary/70" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="font-title text-base font-semibold text-on-surface">
                Nenhum registro encontrado
              </p>
              <p className="text-sm text-on-surface-variant">
                Tente limpar os filtros ou buscar por outro bairro.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('todos');
                setSpeciesFilter('todas');
              }}
              className="rounded-full bg-primary-container text-on-primary-container px-5 py-2 text-xs font-semibold hover:opacity-90"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
            {filteredPets.map((pet) => {
              const isFav = favoriteIds.includes(pet.id);
              const isLost = pet.status === 'perdido';
              return (
                <article
                  key={pet.id}
                  className="h-full rounded-2xl bg-surface-container-lowest border border-outline-variant/40 overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectPet(pet.id)}
                      className="w-full h-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`Ver detalhes de ${pet.name}`}
                    >
                      <PetImage
                        src={pet.imageUrl}
                        alt={`${pet.name}, ${pet.breed}`}
                        species={pet.species}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(pet.id)}
                      aria-label={
                        isFav
                          ? `Remover ${pet.name} dos favoritos`
                          : `Favoritar ${pet.name}`
                      }
                      aria-pressed={isFav}
                      className="absolute top-2 right-2 w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center text-primary shadow-sm transition-transform active:scale-95"
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-primary text-primary' : 'text-on-surface-variant'}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPet(pet.id)}
                    className="flex-1 p-3.5 text-left flex flex-col justify-between gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        <span className={isLost ? 'text-primary' : 'text-on-tertiary-container'}>
                          {isLost ? 'Perdido' : 'Encontrado'}
                        </span>
                        <span className="text-outline" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-on-surface-variant truncate">
                          {pet.species}
                        </span>
                      </div>
                      <h3 className="font-title text-base font-semibold text-on-surface truncate">
                        {pet.name}
                      </h3>
                      <p className="text-xs text-on-surface-variant truncate">
                        {pet.breed}
                      </p>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-xs text-on-surface-variant border-t border-outline-variant/30">
                      <span className="truncate">{pet.neighborhood}</span>
                      <span className="font-mono tabular-nums shrink-0 ml-2">
                        {formatDistance(pet.distanceMeters)}
                      </span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
