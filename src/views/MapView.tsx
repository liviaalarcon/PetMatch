import React, { useMemo, useState } from 'react';
import { ArrowRight, LocateFixed, MapPin, Search } from 'lucide-react';
import { PetImage } from '../components/PetImage';
import { PetOccurrence } from '../types/pet';
import { formatDistance } from '../utils/matching';

interface MapViewProps {
  pets: PetOccurrence[];
  initialSelectedPetId?: string | null;
  onSelectPetDetails: (petId: string) => void;
}

export const MapView: React.FC<MapViewProps> = ({
  pets,
  initialSelectedPetId,
  onSelectPetDetails,
}) => {
  const [regionQuery, setRegionQuery] = useState('Vila Mariana, São Paulo');
  const [statusFilter, setStatusFilter] = useState<'todos' | 'perdido' | 'encontrado'>('todos');
  const [radiusKm, setRadiusKm] = useState<number>(2);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialSelectedPetId || pets[0]?.id || null,
  );

  const visiblePets = useMemo(() => {
    const q = regionQuery.trim().toLowerCase();
    const isDefaultRegion =
      q === '' || q === 'vila mariana, são paulo' || q === 'vila mariana';
    return pets
      .filter((pet) => {
        if (pet.status === 'reencontrado') return false;
        if (statusFilter !== 'todos' && pet.status !== statusFilter) return false;
        if (pet.distanceMeters > radiusKm * 1000) return false;
        if (isDefaultRegion) return true;
        return (
          pet.neighborhood.toLowerCase().includes(q) ||
          pet.address.toLowerCase().includes(q) ||
          pet.name.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.distanceMeters - b.distanceMeters);
  }, [pets, regionQuery, statusFilter, radiusKm]);

  const activePet =
    visiblePets.find((p) => p.id === selectedId) || visiblePets[0] || null;

  const radiusCircleR = radiusKm === 1 ? 70 : radiusKm === 2 ? 105 : 145;

  return (
    <div className="flex flex-col gap-5">
      {/* Header & Controls */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-2xl sm:text-3xl text-on-surface">
            Mapa de ocorrências
          </h1>
          <p className="text-sm text-on-surface-variant tabular-nums">
            {visiblePets.length}{' '}
            {visiblePets.length === 1 ? 'ocorrência ativa' : 'ocorrências ativas'} · Raio de{' '}
            {radiusKm} km
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <label className="relative flex items-center sm:w-72">
            <Search
              className="w-4 h-4 absolute left-3.5 text-primary pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={regionQuery}
              onChange={(e) => setRegionQuery(e.target.value)}
              placeholder="Buscar por bairro, rua ou pet"
              className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <div className="flex items-center gap-2 overflow-x-auto">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container shrink-0">
              {(
                [
                  { id: 'todos', label: 'Todos' },
                  { id: 'perdido', label: 'Perdidos' },
                  { id: 'encontrado', label: 'Encontrados' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStatusFilter(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === item.id
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container shrink-0">
              {[1, 2, 5].map((km) => (
                <button
                  key={km}
                  type="button"
                  onClick={() => setRadiusKm(km)}
                  className={`px-2.5 py-1.5 font-mono text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    radiusKm === km
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {km} km
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Split Workspace: Interactive Map Canvas + Occurrence List */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Stylized Interactive Map Canvas */}
        <div className="lg:col-span-7 rounded-2xl bg-surface-container-high/50 border border-outline-variant/50 relative overflow-hidden min-h-[380px] sm:min-h-[460px] flex flex-col justify-between">
          <svg
            viewBox="0 0 600 420"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full"
            aria-label="Mapa interativo da região de Vila Mariana com marcadores de ocorrências"
          >
            <rect width="600" height="420" fill="#F2ECF9" />
            {/* Park Blocks */}
            <rect x="34" y="34" width="146" height="92" rx="14" fill="#E3D8F1" />
            <rect x="396" y="210" width="160" height="106" rx="16" fill="#E3D8F1" />
            {/* Urban Blocks */}
            <rect x="206" y="30" width="128" height="72" rx="8" fill="#EAE7EF" />
            <rect x="364" y="28" width="186" height="82" rx="8" fill="#EAE7EF" />
            <rect x="38" y="150" width="136" height="84" rx="8" fill="#EAE7EF" />
            <rect x="204" y="128" width="138" height="96" rx="8" fill="#EAE7EF" />
            <rect x="38" y="256" width="144" height="82" rx="8" fill="#EAE7EF" />
            <rect x="208" y="248" width="130" height="92" rx="8" fill="#EAE7EF" />
            <rect x="368" y="132" width="182" height="58" rx="8" fill="#EAE7EF" />
            {/* Major Avenues */}
            <path d="M0 118L600 104" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" />
            <path d="M188 0L192 420" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" />
            <path d="M0 242L600 220" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
            <path d="M350 0L348 420" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
            <path d="M0 352L600 342" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
            {/* Search Radius Ring */}
            <circle
              cx="300"
              cy="205"
              r={radiusCircleR}
              fill="#C9B5E0"
              fillOpacity="0.18"
              stroke="#8E1EA2"
              strokeOpacity="0.38"
              strokeDasharray="6 6"
              strokeWidth="1.75"
            />
            {/* User Location Dot */}
            <circle cx="300" cy="205" r="11" fill="#FFFFFF" stroke="#8E1EA2" strokeWidth="3" />
            <circle cx="300" cy="205" r="4.5" fill="#8E1EA2" />
          </svg>

          {/* Interactive Pin Markers */}
          <div className="relative flex-1 min-h-[300px]">
            {visiblePets.map((pet) => {
              const isSelected = activePet?.id === pet.id;
              const isLost = pet.status === 'perdido';
              return (
                <button
                  key={pet.id}
                  type="button"
                  onClick={() => setSelectedId(pet.id)}
                  style={{ left: `${pet.coords.x}%`, top: `${pet.coords.y}%` }}
                  aria-label={`${pet.name}, ${isLost ? 'perdido' : 'encontrado'} a ${formatDistance(pet.distanceMeters)}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full ${
                    isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-full p-0.5 shadow-md ring-2 ring-surface-container-lowest ${
                      isLost ? 'bg-primary' : 'bg-azul-lavanda'
                    }`}
                  >
                    <PetImage
                      src={pet.imageUrl}
                      alt={pet.name}
                      species={pet.species}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <span
                    className={`mt-1 px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold shadow-sm whitespace-nowrap ${
                      isLost
                        ? 'bg-primary text-on-primary'
                        : 'bg-azul-lavanda text-on-azul-lavanda'
                    }`}
                  >
                    {pet.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Map Legend + Recenter */}
          <div className="relative z-20 m-3 flex items-center justify-between gap-3">
            <div className="rounded-xl bg-surface-container-lowest/95 backdrop-blur-sm px-3.5 py-2 border border-outline-variant/50 flex items-center gap-4 text-xs text-on-surface">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                Perdidos
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-azul-lavanda" aria-hidden="true" />
                Encontrados
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setRegionQuery('Vila Mariana, São Paulo');
                setRadiusKm(2);
              }}
              aria-label="Centralizar mapa na minha região"
              className="min-h-[40px] px-3 rounded-xl bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant/50 text-xs font-semibold text-on-surface inline-flex items-center gap-1.5 hover:bg-surface-container transition-colors"
            >
              <LocateFixed className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">Minha região</span>
            </button>
          </div>
        </div>

        {/* Right Side: Selected Pet Spotlight + Scrollable Region List */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {activePet ? (
            <div className="rounded-2xl bg-surface-container-lowest p-4 border border-primary/40 shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-container shrink-0">
                  <PetImage
                    src={activePet.imageUrl}
                    alt={activePet.name}
                    species={activePet.species}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <span
                      className={
                        activePet.status === 'perdido'
                          ? 'text-primary'
                          : 'text-on-tertiary-container'
                      }
                    >
                      {activePet.status === 'perdido' ? 'Perdido' : 'Encontrado'}
                    </span>
                    <span className="text-outline" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-on-surface-variant tabular-nums">
                      {formatDistance(activePet.distanceMeters)}
                    </span>
                  </div>
                  <h2 className="font-title text-base font-semibold text-on-surface truncate">
                    {activePet.name} · {activePet.breed}
                  </h2>
                  <p className="text-xs text-on-surface-variant truncate">
                    {activePet.address}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPetDetails(activePet.id)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
              >
                <span>Ver ficha completa</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/40 divide-y divide-outline-variant/40 overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between bg-surface/50">
              <span className="text-sm font-semibold text-on-surface">
                Ocorrências na região
              </span>
              <span className="text-xs text-on-surface-variant tabular-nums">
                {visiblePets.length} listadas
              </span>
            </div>

            {visiblePets.length === 0 ? (
              <div className="p-6 text-center text-sm text-on-surface-variant">
                Nenhuma ocorrência dentro de {radiusKm} km para este filtro.
              </div>
            ) : (
              <div className="max-h-[300px] overflow-y-auto divide-y divide-outline-variant/40">
                {visiblePets.map((pet) => {
                  const isSelected = activePet?.id === pet.id;
                  return (
                    <button
                      key={pet.id}
                      type="button"
                      onClick={() => setSelectedId(pet.id)}
                      className={`w-full p-3.5 text-left flex items-center justify-between gap-3 transition-colors ${
                        isSelected ? 'bg-primary-container/35' : 'hover:bg-surface'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface-container shrink-0">
                          <PetImage
                            src={pet.imageUrl}
                            alt={pet.name}
                            species={pet.species}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-on-surface truncate">
                            {pet.name} · {pet.neighborhood}
                          </p>
                          <p className="text-xs text-on-surface-variant truncate">
                            {pet.status === 'perdido' ? 'Perdido' : 'Encontrado'} · {pet.breed}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-primary font-semibold tabular-nums shrink-0">
                        {formatDistance(pet.distanceMeters)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
