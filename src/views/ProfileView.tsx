import React, { useState } from 'react';
import {
  ChevronRight,
  Heart,
  LogOut,
  MapPin,
  Megaphone,
  PawPrint,
  Settings,
  Shield,
} from 'lucide-react';
import { PetImage } from '../components/PetImage';
import { PetOccurrence, UserProfile } from '../types/pet';
import { formatDistance } from '../utils/matching';

interface ProfileViewProps {
  user: UserProfile;
  pets: PetOccurrence[];
  favoriteIds: string[];
  onSelectPet: (petId: string) => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onOpenRegister: () => void;
  onSignOut: () => void;
}

type ProfileSection = 'pets' | 'favorites' | 'settings' | 'privacy';

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  pets,
  favoriteIds,
  onSelectPet,
  onUpdateUser,
  onOpenRegister,
  onSignOut,
}) => {
  const [section, setSection] = useState<ProfileSection>('pets');
  const [editName, setEditName] = useState(user.name);
  const [editNeighborhood, setEditNeighborhood] = useState(user.neighborhood);
  const [editRadius, setEditRadius] = useState(user.alertRadiusKm);

  const myPets = pets.filter((p) => p.ownerId === user.id);
  const favoritePets = pets.filter((p) => favoriteIds.includes(p.id));

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      name: editName.trim() || user.name,
      neighborhood: editNeighborhood.trim() || user.neighborhood,
      alertRadiusKm: editRadius,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl sm:text-3xl text-on-surface">Perfil</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: User Card, Stats & Navigation Menu */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <section className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/40 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-lavanda-suave shrink-0">
              <PetImage
                src={user.avatarUrl}
                alt={user.name}
                species="avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-headline text-xl text-on-surface truncate">{user.name}</h2>
              <p className="text-xs text-on-surface-variant truncate">{user.email}</p>
              <p className="text-xs text-primary font-medium flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {user.neighborhood}, {user.city}
                </span>
              </p>
            </div>
          </section>

          {/* Quick Stats */}
          <section className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => setSection('pets')}
              className="rounded-xl bg-surface-container-lowest p-3.5 text-center border border-outline-variant/40 hover:border-primary/50 transition-colors"
            >
              <span className="font-headline text-xl text-primary tabular-nums block">
                {myPets.length}
              </span>
              <span className="text-xs text-on-surface-variant">Meus pets</span>
            </button>
            <button
              type="button"
              onClick={() => setSection('pets')}
              className="rounded-xl bg-surface-container-lowest p-3.5 text-center border border-outline-variant/40 hover:border-primary/50 transition-colors"
            >
              <span className="font-headline text-xl text-primary tabular-nums block">
                {pets.filter((p) => p.status !== 'reencontrado').length}
              </span>
              <span className="text-xs text-on-surface-variant">Ocorrências</span>
            </button>
            <button
              type="button"
              onClick={() => setSection('favorites')}
              className="rounded-xl bg-surface-container-lowest p-3.5 text-center border border-outline-variant/40 hover:border-primary/50 transition-colors"
            >
              <span className="font-headline text-xl text-primary tabular-nums block">
                {favoritePets.length}
              </span>
              <span className="text-xs text-on-surface-variant">Favoritos</span>
            </button>
          </section>

          {/* Menu List */}
          <nav
            aria-label="Seções da conta"
            className="rounded-2xl bg-surface-container-lowest border border-outline-variant/40 divide-y divide-outline-variant/40 overflow-hidden"
          >
            {(
              [
                {
                  id: 'pets',
                  label: 'Meus animais e ocorrências',
                  Icon: PawPrint,
                  accent: true,
                },
                {
                  id: 'favorites',
                  label: 'Animais favoritos',
                  Icon: Heart,
                  accent: true,
                },
                {
                  id: 'settings',
                  label: 'Configurações de alerta',
                  Icon: Settings,
                  accent: false,
                },
                {
                  id: 'privacy',
                  label: 'Privacidade e segurança',
                  Icon: Shield,
                  accent: false,
                },
              ] as const
            ).map(({ id, label, Icon, accent }) => {
              const active = section === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSection(id)}
                  className={`w-full min-h-[54px] flex items-center justify-between px-4 py-3 text-left transition-colors ${
                    active ? 'bg-primary-container/35' : 'hover:bg-surface'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`w-5 h-5 ${accent ? 'text-primary' : 'text-on-surface-variant'}`}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-on-surface">{label}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-error-container text-on-error-container px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sair da conta</span>
          </button>
        </div>

        {/* Right Column: Active Section Content */}
        <section className="lg:col-span-7 rounded-2xl bg-surface-container-lowest p-5 sm:p-6 border border-outline-variant/40">
          {section === 'pets' ? (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline text-xl text-on-surface">
                    Meus animais cadastrados
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Acompanhe seus alertas publicados na comunidade.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-4 py-2 text-xs font-semibold hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Novo alerta</span>
                </button>
              </div>

              {myPets.length === 0 ? (
                <div className="rounded-xl bg-surface p-8 text-center">
                  <p className="text-sm font-semibold text-on-surface">
                    Você ainda não publicou ocorrências
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Publique um alerta caso tenha perdido ou encontrado um animal.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-outline-variant/40">
                  {myPets.map((pet) => (
                    <button
                      key={pet.id}
                      type="button"
                      onClick={() => onSelectPet(pet.id)}
                      className="py-3.5 flex items-center justify-between gap-4 text-left hover:bg-surface/60 rounded-xl px-2 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-surface-container shrink-0">
                          <PetImage
                            src={pet.imageUrl}
                            alt={pet.name}
                            species={pet.species}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-primary">
                            {pet.status === 'reencontrado'
                              ? 'Reencontrado'
                              : pet.status === 'perdido'
                                ? 'Perdido'
                                : 'Encontrado'}
                          </p>
                          <p className="font-title text-sm font-semibold text-on-surface truncate">
                            {pet.name} · {pet.breed}
                          </p>
                          <p className="text-xs text-on-surface-variant truncate">
                            {pet.address}
                          </p>
                        </div>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-on-surface-variant shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}

          {section === 'favorites' ? (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-headline text-xl text-on-surface">Favoritos salvos</h3>
                <p className="text-xs text-on-surface-variant">
                  Animais que você está acompanhando de perto.
                </p>
              </div>

              {favoritePets.length === 0 ? (
                <div className="rounded-xl bg-surface p-8 text-center">
                  <p className="text-sm font-semibold text-on-surface">
                    Nenhum favorito selecionado
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Toque no coração em qualquer card para acompanhar atualizações.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {favoritePets.map((pet) => (
                    <button
                      key={pet.id}
                      type="button"
                      onClick={() => onSelectPet(pet.id)}
                      className="text-left rounded-xl border border-outline-variant/40 overflow-hidden bg-surface hover:border-primary/50 transition-colors"
                    >
                      <div className="aspect-[4/3] bg-surface-container">
                        <PetImage
                          src={pet.imageUrl}
                          alt={pet.name}
                          species={pet.species}
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-semibold text-primary">
                          {pet.status === 'perdido' ? 'Perdido' : 'Encontrado'} ·{' '}
                          <span className="font-mono tabular-nums">
                            {formatDistance(pet.distanceMeters)}
                          </span>
                        </p>
                        <p className="font-title text-sm font-semibold text-on-surface">
                          {pet.name}
                        </p>
                        <p className="text-xs text-on-surface-variant">{pet.neighborhood}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}

          {section === 'settings' ? (
            <form onSubmit={handleSaveSettings} className="flex flex-col gap-4">
              <div>
                <h3 className="font-headline text-xl text-on-surface">
                  Configurações de alerta
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Personalize seu bairro e o raio das notificações próximas.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-on-surface">Nome</span>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="rounded-lg bg-surface border border-outline-variant px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-on-surface">Bairro</span>
                  <input
                    type="text"
                    value={editNeighborhood}
                    onChange={(e) => setEditNeighborhood(e.target.value)}
                    className="rounded-lg bg-surface border border-outline-variant px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-on-surface tabular-nums">
                  Raio de alertas na região ({editRadius} km)
                </span>
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={editRadius}
                  onChange={(e) => setEditRadius(Number(e.target.value))}
                  className="accent-primary"
                />
              </label>

              <div className="flex flex-col gap-2 pt-1">
                <label className="flex items-center justify-between rounded-xl bg-surface p-3.5 cursor-pointer">
                  <span className="text-sm font-medium text-on-surface">
                    Alertas instantâneos de correspondência IA
                  </span>
                  <input
                    type="checkbox"
                    checked={user.pushEnabled}
                    onChange={(e) => onUpdateUser({ pushEnabled: e.target.checked })}
                    className="w-4 h-4 accent-primary rounded"
                  />
                </label>

                <label className="flex items-center justify-between rounded-xl bg-surface p-3.5 cursor-pointer">
                  <span className="text-sm font-medium text-on-surface">
                    Resumo diário por e-mail
                  </span>
                  <input
                    type="checkbox"
                    checked={user.emailAlertsEnabled}
                    onChange={(e) =>
                      onUpdateUser({ emailAlertsEnabled: e.target.checked })
                    }
                    className="w-4 h-4 accent-primary rounded"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="self-start min-h-[44px] rounded-full bg-primary text-on-primary px-6 py-2.5 text-sm font-semibold hover:opacity-90"
              >
                Salvar preferências
              </button>
            </form>
          ) : null}

          {section === 'privacy' ? (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-headline text-xl text-on-surface">
                  Privacidade e segurança
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Como protegemos seus dados e tornamos os reencontros seguros.
                </p>
              </div>

              <div className="flex flex-col gap-3 text-sm text-on-surface-variant leading-relaxed">
                <div className="rounded-xl bg-surface p-4">
                  <p className="font-semibold text-on-surface">Localização aproximada no mapa</p>
                  <p className="text-xs mt-1">
                    Os marcadores exibem apenas a região aproximada da ocorrência, preservando o
                    endereço exato da sua residência.
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-4">
                  <p className="font-semibold text-on-surface">
                    Confirmação antes do encontro
                  </p>
                  <p className="text-xs mt-1">
                    As correspondências do PetMatch Inteligente são sugestões visuais e sempre
                    exigem validação dos tutores ou responsáveis pelo resgate.
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
};
