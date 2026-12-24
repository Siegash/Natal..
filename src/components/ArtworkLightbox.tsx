import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { AnimeArtwork } from '../data/cardData';

interface ArtworkLightboxProps {
  artwork: AnimeArtwork | null;
  artworks: AnimeArtwork[];
  onClose: () => void;
  onSelect: (artwork: AnimeArtwork) => void;
}

export function ArtworkLightbox({
  artwork,
  artworks,
  onClose,
  onSelect,
}: ArtworkLightboxProps) {
  useEffect(() => {
    if (!artwork) return;

    const currentIndex = artworks.findIndex((item) => item.id === artwork.id);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && artworks.length > 1) {
        onSelect(artworks[(currentIndex + 1) % artworks.length]);
      } else if (event.key === 'ArrowLeft' && artworks.length > 1) {
        onSelect(artworks[(currentIndex - 1 + artworks.length) % artworks.length]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [artwork, artworks, onClose, onSelect]);

  if (!artwork) return null;

  const currentIndex = artworks.findIndex((item) => item.id === artwork.id);

  const handlePrev = () => {
    onSelect(artworks[(currentIndex - 1 + artworks.length) % artworks.length]);
  };

  const handleNext = () => {
    onSelect(artworks[(currentIndex + 1) % artworks.length]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center gap-3"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="absolute -top-2 -right-2 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e4b660]/50 bg-[#10191e] text-[#fbf5ea] transition-colors hover:bg-[#b51f30]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#e4b660]/40 bg-[#0d1519] shadow-2xl">
          <img
            src={artwork.src}
            alt={artwork.alt}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] w-auto max-w-full object-contain"
          />

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Imagem anterior"
            className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#fbf5ea]/25 bg-black/60 text-[#fbf5ea] transition-colors hover:bg-[#b51f30]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Próxima imagem"
            className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#fbf5ea]/25 bg-black/60 text-[#fbf5ea] transition-colors hover:bg-[#b51f30]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex w-full items-center justify-between gap-4 px-1 text-sm text-[#fbf5ea]/85">
          <p className="font-display truncate font-semibold text-[#f5d896]">{artwork.title}</p>
          <span className="shrink-0 tabular-nums text-xs text-[#fbf5ea]/65">
            {currentIndex + 1} / {artworks.length}
          </span>
        </div>
      </div>
    </div>
  );
}
