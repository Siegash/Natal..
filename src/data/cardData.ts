export interface AnimeArtwork {
  id: string;
  src: string;
  title: string;
  alt: string;
  objectPosition: string;
  canvasFocusY: number; // 0 = top, 0.5 = center, 1 = bottom
  canvasFocusX: number; // 0 = left, 0.5 = center, 1 = right
  slot: 'top-left' | 'top-center' | 'top-right' | 'mid-left' | 'mid-right' | 'bottom-left' | 'bottom-right';
}

export const CHRISTMAS_EVEL_VIDEO_ID = '57n4dZAPxNY';
export const CHRISTMAS_EVEL_START_SECONDS = 148; // 2:28
export const CHRISTMAS_EVEL_YOUTUBE_URL = `https://www.youtube.com/watch?v=${CHRISTMAS_EVEL_VIDEO_ID}&t=${CHRISTMAS_EVEL_START_SECONDS}s`;

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const assetUrl = (path: string) => `${BASE}${path.replace(/^\/+/, '')}`;

export const ENVELOPE_BG_SRC = assetUrl(
  'assets/aistudio/Screenshot_2026-12-23-17-50-57-46_1c337646f29875672b5a61192b9010f9_4b33eb52.jpg'
);

export const CARD_MESSAGE = {
  title: 'FELIZ NATAL E UM PRÓSPERO ANO NOVO!',
  body: 'Se eu te mandei essa mensagem é pq você é especial para mim🎁🎄✨',
  signature: 'Com amor e carinho,Liz💖',
  sender: 'Liz',
  dateLabel: '25 de Dezembro',
  songTitle: 'Christmas EveL',
  songArtist: 'Stray Kids',
} as const;

export const ANIME_ARTWORKS: AnimeArtwork[] = [
  {
    id: 'frieren-trio',
    src: assetUrl('assets/aistudio/61368980ba56232a51b79c24b69139b7_1c23c2b4.jpg'),
    title: 'Frieren, Stark & Fern de Natal',
    alt: 'Frieren, Stark e Fern em trajes natalinos dentro de uma guirlanda',
    objectPosition: '50% 25%',
    canvasFocusX: 0.5,
    canvasFocusY: 0.28,
    slot: 'top-left',
  },
  {
    id: 'columbina-santa',
    src: assetUrl('assets/aistudio/images__3__5e5ad63a.jpeg'),
    title: 'Noite de Natal com Sinos',
    alt: 'Personagem de anime vestindo roupa vermelha de Natal em frente a árvores iluminadas',
    objectPosition: '50% 20%',
    canvasFocusX: 0.5,
    canvasFocusY: 0.22,
    slot: 'top-center',
  },
  {
    id: 'tsubakino-tasuku',
    src: assetUrl('assets/aistudio/images__4__2e0802ca.jpeg'),
    title: 'Tsubakino Tasuku',
    alt: 'Ilustração fofa de Tsubakino Tasuku sorrindo com morangos, laço rosa e detalhes natalinos vermelhos',
    objectPosition: '50% 42%',
    canvasFocusX: 0.5,
    canvasFocusY: 0.42,
    slot: 'top-right',
  },
  {
    id: 'frieren-chibi',
    src: assetUrl('assets/aistudio/images_b76e6541.jpeg'),
    title: 'Frieren Chibi Natalina',
    alt: 'Frieren versão chibi usando gorro de Papai Noel com sorriso tranquilo',
    objectPosition: '50% 30%',
    canvasFocusX: 0.5,
    canvasFocusY: 0.34,
    slot: 'mid-left',
  },
  {
    id: 'star-girl',
    src: assetUrl('assets/aistudio/images__2__b319d6c4.jpeg'),
    title: 'Brilho Estelar',
    alt: 'Garota de anime com cabelos escuros e estrelas cintilantes ao redor',
    objectPosition: '50% 18%',
    canvasFocusX: 0.5,
    canvasFocusY: 0.22,
    slot: 'mid-right',
  },
  {
    id: 'robin-stage',
    src: assetUrl('assets/aistudio/maxresdefault__1__aec5875f.jpg'),
    title: 'Melodia sob o Céu Azul',
    alt: 'Robin segurando microfone sob nuvens brilhantes com passarinhos musicais',
    objectPosition: '45% 28%',
    canvasFocusX: 0.45,
    canvasFocusY: 0.25,
    slot: 'bottom-left',
  },
  {
    id: 'card-queen',
    src: assetUrl('assets/aistudio/maxresdefault_b41514d1.jpg'),
    title: 'Rainha das Cartas',
    alt: 'Personagem de anime de cabelos prateados segurando uma carta vermelha com corações',
    objectPosition: '50% 24%',
    canvasFocusX: 0.5,
    canvasFocusY: 0.24,
    slot: 'bottom-right',
  },
];

export const ARTWORK_BY_SLOT = ANIME_ARTWORKS.reduce<Record<AnimeArtwork['slot'], AnimeArtwork>>(
  (acc, item) => {
    acc[item.slot] = item;
    return acc;
  },
  {} as Record<AnimeArtwork['slot'], AnimeArtwork>
);
