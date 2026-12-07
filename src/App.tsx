import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { Toast, ToastMessage } from './components/Toast';
import {
  INITIAL_FAVORITE_IDS,
  INITIAL_MATCHES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PETS,
  INITIAL_USER,
  PHOTO_ASSETS,
} from './data/initialData';
import {
  AppNotification,
  AppRoute,
  PetOccurrence,
  SmartMatch,
  UserProfile,
} from './types/pet';
import { computeMatchesForPet } from './utils/matching';
import { AuthView } from './views/AuthView';
import { HomeView } from './views/HomeView';
import { MapView } from './views/MapView';
import { NotificationsView } from './views/NotificationsView';
import { PetDetailsView } from './views/PetDetailsView';
import { ProfileView } from './views/ProfileView';
import { RegisterPetView } from './views/RegisterPetView';
import { SmartMatchView } from './views/SmartMatchView';
import { WelcomeView } from './views/WelcomeView';

const STORAGE_KEY = 'petmatch_state_v2';

interface PersistedState {
  route: AppRoute;
  isAuthenticated: boolean;
  user: UserProfile;
  pets: PetOccurrence[];
  matches: SmartMatch[];
  notifications: AppNotification[];
  favoriteIds: string[];
}

function migratePetImage(pet: PetOccurrence): PetOccurrence {
  if (!pet.imageUrl || pet.imageUrl.includes('lh3.googleusercontent.com')) {
    const presetById: Record<string, string> = {
      'pet-thor': PHOTO_ASSETS.thor,
      'pet-golden-found': PHOTO_ASSETS.goldenFound,
      'pet-luna': PHOTO_ASSETS.luna,
      'pet-bob': PHOTO_ASSETS.bob,
      'pet-mingau': PHOTO_ASSETS.mingau,
    };
    const fallbackBySpecies =
      pet.species === 'Gato' ? PHOTO_ASSETS.luna : PHOTO_ASSETS.thor;
    return {
      ...pet,
      imageUrl: presetById[pet.id] || fallbackBySpecies,
    };
  }
  return pet;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('petmatch_state_v1');
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const migratedUser = parsed.user
        ? {
            ...parsed.user,
            avatarUrl:
              !parsed.user.avatarUrl ||
              parsed.user.avatarUrl.includes('lh3.googleusercontent.com')
                ? PHOTO_ASSETS.camila
                : parsed.user.avatarUrl,
          }
        : INITIAL_USER;
      return {
        route: parsed.route || 'welcome',
        isAuthenticated: Boolean(parsed.isAuthenticated),
        user: migratedUser,
        pets:
          Array.isArray(parsed.pets) && parsed.pets.length > 0
            ? parsed.pets.map(migratePetImage)
            : INITIAL_PETS,
        matches:
          Array.isArray(parsed.matches) ? parsed.matches : INITIAL_MATCHES,
        notifications:
          Array.isArray(parsed.notifications)
            ? parsed.notifications
            : INITIAL_NOTIFICATIONS,
        favoriteIds:
          Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds : INITIAL_FAVORITE_IDS,
      };
    }
  } catch {
    // Ignore malformed storage and fall back to seed data
  }

  return {
    route: 'welcome',
    isAuthenticated: false,
    user: INITIAL_USER,
    pets: INITIAL_PETS,
    matches: INITIAL_MATCHES,
    notifications: INITIAL_NOTIFICATIONS,
    favoriteIds: INITIAL_FAVORITE_IDS,
  };
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadInitialState());
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [previousRoute, setPreviousRoute] = useState<AppRoute>('home');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(initial.isAuthenticated);
  const [user, setUser] = useState<UserProfile>(initial.user);
  const [pets, setPets] = useState<PetOccurrence[]>(initial.pets);
  const [matches, setMatches] = useState<SmartMatch[]>(initial.matches);
  const [notifications, setNotifications] = useState<AppNotification[]>(initial.notifications);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(initial.favoriteIds);
  const [selectedPetId, setSelectedPetId] = useState<string | null>(initial.pets[0]?.id || null);
  const [mapSelectedPetId, setMapSelectedPetId] = useState<string | null>(null);
  const [registerMode, setRegisterMode] = useState<'perdido' | 'encontrado'>('perdido');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        route,
        isAuthenticated,
        user,
        pets,
        matches,
        notifications,
        favoriteIds,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors (e.g. large uploaded images)
    }
  }, [route, isAuthenticated, user, pets, matches, notifications, favoriteIds]);

  const showToast = (text: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 4000);
  };

  const navigate = (nextRoute: AppRoute) => {
    setPreviousRoute(route);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPetDetails = (petId: string) => {
    setSelectedPetId(petId);
    navigate('details');
  };

  const handleOpenRegister = (mode: 'perdido' | 'encontrado') => {
    setRegisterMode(mode);
    navigate('register');
  };

  const handleToggleFavorite = (petId: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(petId);
      const next = exists ? prev.filter((id) => id !== petId) : [...prev, petId];
      showToast(
        exists ? 'Removido dos seus favoritos.' : 'Adicionado aos seus favoritos.',
        'info',
      );
      return next;
    });
  };

  const handleAuthenticate = (payload: {
    name: string;
    email: string;
    neighborhood: string;
  }) => {
    setUser((prev) => ({
      ...prev,
      name: payload.name,
      email: payload.email,
      neighborhood: payload.neighborhood,
    }));
    setIsAuthenticated(true);
    navigate('home');
    showToast(`Bem-vindo(a), ${payload.name.split(' ')[0]}!`);
  };

  const handleSubmitPet = (
    petData: Omit<PetOccurrence, 'id' | 'distanceMeters' | 'ownerId' | 'createdAt'>,
  ) => {
    const newPet: PetOccurrence = {
      ...petData,
      id: `pet-${Date.now()}`,
      distanceMeters: Math.round(
        Math.max(
          200,
          Math.hypot(petData.coords.x - 50, petData.coords.y - 48) * 32,
        ),
      ),
      ownerId: user.id,
      createdAt: Date.now(),
    };

    const nextPets = [newPet, ...pets];
    setPets(nextPets);

    const newMatches = computeMatchesForPet(newPet, nextPets, matches);
    if (newMatches.length > 0) {
      setMatches((prev) => [...newMatches, ...prev]);
    }

    const createdNotifications: AppNotification[] = [
      {
        id: `notif-${Date.now()}`,
        type: 'system',
        title: `Alerta de ${newPet.name} publicado`,
        body: `Sua ocorrência em ${newPet.neighborhood} já está visível no mapa da comunidade.`,
        timeLabel: 'Agora mesmo',
        unread: true,
        targetRoute: 'details',
        targetPetId: newPet.id,
      },
    ];

    if (newMatches.length > 0) {
      createdNotifications.unshift({
        id: `notif-match-${Date.now()}`,
        type: 'match',
        title: `Possível correspondência (${newMatches[0].score}%)`,
        body: `Encontramos um registro compatível com ${newPet.name} na sua região.`,
        timeLabel: 'Agora mesmo',
        unread: true,
        targetRoute: 'matches',
        targetMatchId: newMatches[0].id,
      });
    }

    setNotifications((prev) => [...createdNotifications, ...prev]);
    setSelectedPetId(newPet.id);

    if (newPet.status === 'encontrado' && newMatches.length > 0) {
      navigate('matches');
      showToast('Registro publicado e correspondência encontrada pelo PetMatch IA!');
    } else {
      navigate('details');
      showToast('Ocorrência publicada com sucesso no mapa!');
    }
  };

  const handleConfirmMatch = (matchId: string) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, confirmed: true } : m)),
    );
    showToast('Correspondência confirmada! Entre em contato pelos detalhes do pet.');
  };

  const handleDismissMatch = (matchId: string) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, dismissed: true } : m)),
    );
    showToast('Sugestão removida da lista.', 'info');
  };

  const handleMarkReunited = (petId: string) => {
    setPets((prev) =>
      prev.map((p) => (p.id === petId ? { ...p, status: 'reencontrado' } : p)),
    );
    showToast('Que alegria! Ocorrência marcada como reencontrada.');
  };

  const handleSendMessage = (
    petId: string,
    senderName: string,
    _senderPhone: string,
    message: string,
  ) => {
    const targetPet = pets.find((p) => p.id === petId);
    setNotifications((prev) => [
      {
        id: `notif-msg-${Date.now()}`,
        type: 'message',
        title: `Mensagem enviada sobre ${targetPet?.name || 'pet'}`,
        body: `${senderName}: "${message}"`,
        timeLabel: 'Agora mesmo',
        unread: false,
        targetRoute: 'details',
        targetPetId: petId,
      },
      ...prev,
    ]);
    showToast(`Mensagem enviada para ${targetPet?.contactName || 'o responsável'}.`);
  };

  const handleSharePet = async (pet: PetOccurrence) => {
    const shareText = `PetMatch: ${pet.name} (${pet.status === 'perdido' ? 'Perdido' : 'Encontrado'}) em ${pet.neighborhood}. ${pet.breed}, ${pet.color}.`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${pet.name} — PetMatch`,
          text: shareText,
          url: window.location.href,
        });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      }
      showToast('Resumo da ocorrência copiado para compartilhar!');
    } catch {
      showToast('Resumo pronto para compartilhamento.', 'info');
    }
  };

  const handleSelectNotification = (notif: AppNotification) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n)),
    );
    if (notif.targetPetId) {
      setSelectedPetId(notif.targetPetId);
    }
    if (notif.targetRoute) {
      navigate(notif.targetRoute);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('Todas as notificações marcadas como lidas.', 'info');
  };

  const handleUpdateUser = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
    showToast('Preferências atualizadas com sucesso.');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    navigate('auth');
    showToast('Você saiu da sua conta.', 'info');
  };

  const unreadCount = notifications.filter((n) => n.unread).length;
  const activePet = pets.find((p) => p.id === selectedPetId) || pets[0];

  return (
    <>
      {route === 'welcome' ? (
        <WelcomeView
          onStartAuth={() => navigate('auth')}
          onQuickExplore={() => {
            setIsAuthenticated(true);
            navigate('home');
          }}
        />
      ) : route === 'auth' ? (
        <AuthView
          initialEmail={user.email}
          onBack={() => navigate('welcome')}
          onAuthenticate={handleAuthenticate}
          onShowToast={showToast}
        />
      ) : (
        <AppShell
          currentRoute={route}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onOpenRegisterLost={() => handleOpenRegister('perdido')}
        >
          {route === 'home' ? (
            <HomeView
              user={user}
              pets={pets}
              matches={matches}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onSelectPet={handleOpenPetDetails}
              onOpenRegister={handleOpenRegister}
              onOpenMatches={() => navigate('matches')}
              onOpenMap={() => navigate('map')}
            />
          ) : null}

          {route === 'map' ? (
            <MapView
              pets={pets}
              initialSelectedPetId={mapSelectedPetId}
              onSelectPetDetails={handleOpenPetDetails}
            />
          ) : null}

          {route === 'register' ? (
            <RegisterPetView
              initialMode={registerMode}
              user={user}
              onBack={() => navigate(previousRoute === 'register' ? 'home' : previousRoute)}
              onSubmitPet={handleSubmitPet}
            />
          ) : null}

          {route === 'matches' ? (
            <SmartMatchView
              pets={pets}
              matches={matches}
              onBack={() => navigate('home')}
              onSelectPet={handleOpenPetDetails}
              onConfirmMatch={handleConfirmMatch}
              onDismissMatch={handleDismissMatch}
            />
          ) : null}

          {route === 'details' && activePet ? (
            <PetDetailsView
              pet={activePet}
              user={user}
              isFavorite={favoriteIds.includes(activePet.id)}
              onBack={() =>
                navigate(
                  previousRoute === 'details' || previousRoute === 'register'
                    ? 'home'
                    : previousRoute,
                )
              }
              onToggleFavorite={handleToggleFavorite}
              onViewOnMap={(petId) => {
                setMapSelectedPetId(petId);
                navigate('map');
              }}
              onMarkReunited={handleMarkReunited}
              onSendMessage={handleSendMessage}
              onShare={handleSharePet}
            />
          ) : null}

          {route === 'notifications' ? (
            <NotificationsView
              notifications={notifications}
              onBack={() => navigate('home')}
              onMarkAllRead={handleMarkAllRead}
              onSelectNotification={handleSelectNotification}
            />
          ) : null}

          {route === 'profile' ? (
            <ProfileView
              user={user}
              pets={pets}
              favoriteIds={favoriteIds}
              onSelectPet={handleOpenPetDetails}
              onUpdateUser={handleUpdateUser}
              onOpenRegister={() => handleOpenRegister('perdido')}
              onSignOut={handleSignOut}
            />
          ) : null}
        </AppShell>
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
