export type PetStatus = 'perdido' | 'encontrado' | 'reencontrado';

export type PetSpecies = 'Cachorro' | 'Gato' | 'Outro';

export type PetSize = 'Pequeno' | 'Médio' | 'Grande' | 'Médio / Grande';

export type AppRoute =
  | 'welcome'
  | 'auth'
  | 'home'
  | 'map'
  | 'register'
  | 'matches'
  | 'details'
  | 'notifications'
  | 'profile';

export interface MapCoordinates {
  x: number; // percentage 0..100 on the stylized interactive map
  y: number; // percentage 0..100
}

export interface PetOccurrence {
  id: string;
  name: string;
  status: PetStatus;
  species: PetSpecies;
  breed: string;
  size: PetSize;
  color: string;
  features: string;
  neighborhood: string;
  address: string;
  distanceMeters: number;
  dateISO: string;
  timeLabel: string;
  description: string;
  imageUrl: string;
  contactName: string;
  contactPhone: string;
  ownerId: string;
  coords: MapCoordinates;
  createdAt: number;
}

export interface SmartMatch {
  id: string;
  lostPetId: string;
  foundPetId: string;
  score: number; // 0..100
  matchingTraits: string[];
  distanceMeters: number;
  timeDiffHours: number;
  dismissed?: boolean;
  confirmed?: boolean;
}

export interface AppNotification {
  id: string;
  type: 'match' | 'nearby' | 'message' | 'system';
  title: string;
  body: string;
  timeLabel: string;
  unread: boolean;
  targetRoute?: AppRoute;
  targetPetId?: string;
  targetMatchId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  neighborhood: string;
  city: string;
  avatarUrl: string;
  alertRadiusKm: number;
  pushEnabled: boolean;
  emailAlertsEnabled: boolean;
}

export interface ContactMessage {
  id: string;
  petId: string;
  senderName: string;
  senderPhone: string;
  message: string;
  createdAt: number;
}
