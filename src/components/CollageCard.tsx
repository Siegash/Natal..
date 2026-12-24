import { useState } from 'react';
import { ARTWORK_BY_SLOT, CARD_MESSAGE, type AnimeArtwork } from '../data/cardData';
import { AnimeStar, HollySprig } from './WinterDecor';

interface CollageCardProps {
  onSelectArtwork: (artwork: AnimeArtwork) => void;
}

interface TileProps {
  artwork: AnimeArtwork;
  className?: string;
  onSelect: (artwork: AnimeArtwork) => void;
}

function ArtworkTile({ artwork, className = '', onSelect }: TileProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(artwork)}
      aria-label={`Ampliar imagem: ${artwork.title}`}
      className={`collage-tile group relative block h-full w-full cursor-pointer overflow-hidden rounded-[12px] border border-[#e4b660]/45 bg-[#1b272a] text-left shadow-[0_6px_18px_rgba(0,0,0,0.32)] focus-visible:ring-2 focus-visible:ring-[#e4b660] ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#233236] to-[#152023] p-4 text-center">
          <AnimeStar className="h-6 w-6 text-[#e4b660]/80" />
          <span className="mt-2 text-xs font-medium text-[#fbf5ea]/80">{artwork.title}</span>
        </div>
      ) : (
        <img
          src={artwork.src}
          alt={artwork.alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setFailed(true)}
          style={{ objectPosition: artwork.objectPosition }}
          className="h-full w-full object-cover"
        />
      )}

      {/* Subtle gold inner rim gleam on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px] ring-1 ring-inset ring-white/15 transition-opacity duration-200 group-hover:ring-[#f5d896]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 pt-8 pb-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >
        <p className="truncate text-xs font-medium text-[#fbf5ea]">{artwork.title}</p>
      </div>
    </button>
  );
}

function CenterMessagePanel() {
  return (
    <div className="paper-texture relative flex h-full w-full flex-col items-center justify-center rounded-[14px] border-2 border-[#e4b660] px-5 py-7 text-center shadow-[0_12px_32px_rgba(0,0,0,0.42)] sm:px-7 sm:py-8">
      {/* Delicate inner crimson hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[9px] border border-[#b51f30]/38"
      />

      {/* Corner anime star sparkles */}
      <AnimeStar className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 text-[#b51f30]/70" />
      <AnimeStar className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 text-[#b51f30]/70" />
      <AnimeStar className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 text-[#9c7228]/75" />
      <AnimeStar className="pointer-events-none absolute right-3.5 bottom-3.5 h-3.5 w-3.5 text-[#9c7228]/75" />

      <HollySprig className="relative z-10 h-9 w-16 sm:h-10 sm:w-18" />

      <h2
        className="font-display relative z-10 mt-2.5 text-xl leading-tight font-extrabold tracking-wide uppercase text-[#7f1220] sm:text-[22px] lg:text-[25px]"
        style={{ textWrap: 'balance' }}
      >
        {CARD_MESSAGE.title}
      </h2>

      <div aria-hidden="true" className="relative z-10 my-3.5 flex items-center gap-2.5">
        <span className="h-px w-8 bg-[#b51f30]/40" />
        <AnimeStar className="h-3.5 w-3.5 text-[#c79333]" />
        <span className="h-px w-8 bg-[#b51f30]/40" />
      </div>

      <p className="relative z-10 max-w-[30ch] text-[15px] leading-relaxed font-medium text-[#3b2322] sm:text-base">
        {CARD_MESSAGE.body}
      </p>

      <p className="font-display relative z-10 mt-4 text-lg font-semibold text-[#b51f30] italic sm:text-xl">
        {CARD_MESSAGE.signature}
      </p>
    </div>
  );
}

export function CollageCard({ onSelectArtwork }: CollageCardProps) {
  const topLeft = ARTWORK_BY_SLOT['top-left'];
  const topCenter = ARTWORK_BY_SLOT['top-center'];
  const topRight = ARTWORK_BY_SLOT['top-right'];
  const midLeft = ARTWORK_BY_SLOT['mid-left'];
  const midRight = ARTWORK_BY_SLOT['mid-right'];
  const bottomLeft = ARTWORK_BY_SLOT['bottom-left'];
  const bottomRight = ARTWORK_BY_SLOT['bottom-right'];

  return (
    <article
      aria-label="Cartão colagem de Natal unindo as 7 imagens com a mensagem central"
      className="animate-card-reveal relative mx-auto w-full max-w-[1060px] rounded-[24px] border border-[#e4b660]/55 bg-gradient-to-b from-[#6e1220] via-[#1a332b] to-[#5a0f1a] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:p-5"
    >
      {/* Inner gilded mat container so all 7 images clearly read as ONE single unified artwork */}
      <div className="relative rounded-[18px] border border-[#f5d896]/45 bg-[#10181d]/92 p-3 sm:p-4">
        {/* Subtle festive top masthead inside the unified poster */}
        <div className="mb-3 flex items-center justify-between gap-3 px-1 text-[#f5d896]">
          <div className="flex items-center gap-2">
            <AnimeStar className="h-3.5 w-3.5 text-[#f5d896]" />
            <span className="font-display text-sm font-semibold tracking-wide italic sm:text-base">
              Edição Especial de Natal
            </span>
          </div>
          <span className="text-xs font-medium text-[#fbf5ea]/75">
            {CARD_MESSAGE.dateLabel} · Com carinho, {CARD_MESSAGE.sender}
          </span>
        </div>

        {/* Desktop & Tablet Unified 7-Image Collage around the CENTER Message */}
        <div className="hidden flex-col gap-3 sm:flex">
          {/* Top Row: 3 complementary portraits/square */}
          <div className="grid grid-cols-3 gap-3">
            <div className="aspect-[4/4.3]">
              <ArtworkTile artwork={topLeft} onSelect={onSelectArtwork} />
            </div>
            <div className="aspect-[4/4.3]">
              <ArtworkTile artwork={topCenter} onSelect={onSelectArtwork} />
            </div>
            <div className="aspect-[4/4.3]">
              <ArtworkTile artwork={topRight} onSelect={onSelectArtwork} />
            </div>
          </div>

          {/* Middle Row: Square Artwork | CENTER MESSAGE | Square Artwork */}
          <div className="grid grid-cols-[1fr_1.32fr_1fr] items-stretch gap-3">
            <div className="min-h-[250px] lg:min-h-[300px]">
              <ArtworkTile artwork={midLeft} onSelect={onSelectArtwork} />
            </div>
            <div className="min-h-[250px] lg:min-h-[300px]">
              <CenterMessagePanel />
            </div>
            <div className="min-h-[250px] lg:min-h-[300px]">
              <ArtworkTile artwork={midRight} onSelect={onSelectArtwork} />
            </div>
          </div>

          {/* Bottom Row: 2 cinematic 16:9 widescreens */}
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[16/9]">
              <ArtworkTile artwork={bottomLeft} onSelect={onSelectArtwork} />
            </div>
            <div className="aspect-[16/9]">
              <ArtworkTile artwork={bottomRight} onSelect={onSelectArtwork} />
            </div>
          </div>
        </div>

        {/* Mobile Unified Layout: 4 artworks above | Message IN THE MIDDLE | 3 artworks below */}
        <div className="flex flex-col gap-2.5 sm:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="aspect-[3/4]">
              <ArtworkTile artwork={topLeft} onSelect={onSelectArtwork} />
            </div>
            <div className="aspect-[3/4]">
              <ArtworkTile artwork={topRight} onSelect={onSelectArtwork} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="aspect-square">
              <ArtworkTile artwork={topCenter} onSelect={onSelectArtwork} />
            </div>
            <div className="aspect-square">
              <ArtworkTile artwork={midLeft} onSelect={onSelectArtwork} />
            </div>
          </div>

          {/* Message Smack in the Middle */}
          <CenterMessagePanel />

          <div className="grid grid-cols-2 gap-2.5">
            <div className="aspect-square">
              <ArtworkTile artwork={midRight} onSelect={onSelectArtwork} />
            </div>
            <div className="aspect-square">
              <ArtworkTile artwork={bottomLeft} onSelect={onSelectArtwork} />
            </div>
          </div>
          <div className="aspect-[16/9]">
            <ArtworkTile artwork={bottomRight} onSelect={onSelectArtwork} />
          </div>
        </div>
      </div>
    </article>
  );
}
