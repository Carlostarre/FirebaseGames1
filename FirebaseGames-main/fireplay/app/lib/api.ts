const RAWG_API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

// Validar que la API key esté presente
if (!RAWG_API_KEY) {
  throw new Error('❌ RAWG_API_KEY no está definida. Verifica tu archivo .env.local');
}

console.log('✅ RAWG_API_KEY cargada:', RAWG_API_KEY);

export interface Game {
  id: number;
  slug: string;
  name: string;
  released: string;
  background_image: string;
  rating: number;
  metacritic: number;
  genres: { id: number; name: string; slug: string }[];
  platforms: { platform: { id: number; name: string; slug: string } }[];
  short_screenshots: { id: number; image: string }[];
}

export interface GameDetails extends Game {
  description_raw: string;
  description: string;
  website: string;
  developers: { id: number; name: string }[];
  publishers: { id: number; name: string }[];
  esrb_rating: { id: number; name: string } | null;
  tags: { id: number; name: string }[];
}

export async function getGames(page = 1, pageSize = 20, search = '') {
  let url = `${BASE_URL}/games?key=${RAWG_API_KEY}&page=${page}&page_size=${pageSize}`;

  if (search) {
    url += `&search=${encodeURIComponent(search)}`;
  }

  console.log('🎮 Fetching games from URL:', url);

  const res = await fetch(url);
  if (!res.ok) {
    const errorText = await res.text();
    console.error('❌ Error al obtener juegos:', res.status, errorText);
    throw new Error('Failed to fetch games');
  }

  const data = await res.json();
  return {
    results: data.results as Game[],
    count: data.count as number,
    next: data.next as string | null,
    previous: data.previous as string | null,
  };
}

export async function getGameBySlug(slug: string) {
  const url = `${BASE_URL}/games/${slug}?key=${RAWG_API_KEY}`;
  console.log('🔎 Fetching game by slug:', url);

  const res = await fetch(url);
  if (!res.ok) {
    const errorText = await res.text();
    console.error('❌ Error al obtener detalles del juego:', res.status, errorText);
    throw new Error('Failed to fetch game details');
  }

  const data = await res.json();
  return data as GameDetails;
}

export async function getGameScreenshots(gameId: number) {
  const url = `${BASE_URL}/games/${gameId}/screenshots?key=${RAWG_API_KEY}`;
  console.log('🖼️ Fetching screenshots from URL:', url);

  const res = await fetch(url);
  if (!res.ok) {
    const errorText = await res.text();
    console.error('❌ Error al obtener capturas:', res.status, errorText);
    throw new Error('Failed to fetch game screenshots');
  }

  const data = await res.json();
  return data.results as { id: number; image: string }[];
}
