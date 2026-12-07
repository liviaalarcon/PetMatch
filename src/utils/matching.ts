import { PetOccurrence, SmartMatch } from '../types/pet';

const normalizeTokens = (value: string): string[] =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2);

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters} m`;
  }
  const km = (meters / 1000).toFixed(1).replace('.', ',');
  return `${km} km`;
}

export function formatDateBR(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function computeMatchesForPet(
  newPet: PetOccurrence,
  allPets: PetOccurrence[],
  existingMatches: SmartMatch[],
): SmartMatch[] {
  if (newPet.status === 'reencontrado') return [];

  const targetStatus = newPet.status === 'perdido' ? 'encontrado' : 'perdido';
  const candidates = allPets.filter(
    (other) => other.id !== newPet.id && other.status === targetStatus,
  );

  const newTokens = new Set([
    ...normalizeTokens(newPet.color),
    ...normalizeTokens(newPet.breed),
    ...normalizeTokens(newPet.features),
  ]);

  const generated: SmartMatch[] = [];

  for (const candidate of candidates) {
    let score = 38;
    const traits: string[] = [];

    if (candidate.species === newPet.species) {
      score += 24;
      traits.push(`Mesma espécie (${newPet.species})`);
    } else {
      continue;
    }

    if (
      candidate.size === newPet.size ||
      (candidate.size.includes('Médio') && newPet.size.includes('Médio'))
    ) {
      score += 12;
      traits.push(`Porte ${newPet.size.toLowerCase()}`);
    }

    const candTokens = normalizeTokens(
      `${candidate.color} ${candidate.breed} ${candidate.features}`,
    );
    const shared = candTokens.filter((t) => newTokens.has(t));
    if (shared.length > 0) {
      score += Math.min(20, shared.length * 7);
      traits.push(`Pelagem/traços compatíveis`);
    }

    const approxDist = Math.max(
      250,
      Math.round(
        Math.hypot(newPet.coords.x - candidate.coords.x, newPet.coords.y - candidate.coords.y) * 28,
      ),
    );
    if (approxDist <= 1200) {
      score += 8;
      traits.push(`Mesmo perímetro (${formatDistance(approxDist)})`);
    }

    const cappedScore = Math.min(98, score);
    if (cappedScore < 65) continue;

    const lostId = newPet.status === 'perdido' ? newPet.id : candidate.id;
    const foundId = newPet.status === 'encontrado' ? newPet.id : candidate.id;

    const alreadyExists = existingMatches.some(
      (m) => m.lostPetId === lostId && m.foundPetId === foundId,
    );
    if (alreadyExists) continue;

    generated.push({
      id: `match-${lostId}-${foundId}`,
      lostPetId: lostId,
      foundPetId: foundId,
      score: cappedScore,
      matchingTraits: traits.slice(0, 3),
      distanceMeters: approxDist,
      timeDiffHours: Math.max(
        1,
        Math.round(Math.abs(newPet.createdAt - candidate.createdAt) / (1000 * 60 * 60)),
      ),
    });
  }

  return generated;
}
