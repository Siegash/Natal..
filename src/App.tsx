import { useRef, useState } from 'react';
import { Download, Loader2, Mail, Snowflake } from 'lucide-react';
import { ANIME_ARTWORKS, CARD_MESSAGE, ENVELOPE_BG_SRC, type AnimeArtwork } from './data/cardData';
import { ArtworkLightbox } from './components/ArtworkLightbox';
import { CollageCard } from './components/CollageCard';
import { EnvelopeCard } from './components/EnvelopeCard';
import { MusicPlayer, type MusicPlayerHandle } from './components/MusicPlayer';
import { SnowCanvas } from './components/SnowCanvas';
import { AnimeStar, SkySparkles, WinterStringLights } from './components/WinterDecor';
import { exportUnifiedCollagePng } from './utils/exportCollage';

export default function App() {
  const playerRef = useRef<MusicPlayerHandle | null>(null);

  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [selectedArtwork, setSelectedArtwork] = useState<AnimeArtwork | null>(null);
  const [exportStatus, setExportStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const handleOpenCard = () => {
    if (isOpening || isOpen) return;

    // Trigger Stray Kids "Christmas EveL" immediately inside the user click gesture
    playerRef.current?.playFromGesture();
    setBurstKey((prev) => prev + 1);
    setIsOpening(true);

    window.setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 680);
  };

  const handleCloseCard = () => {
    setIsOpen(false);
    setIsOpening(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPoster = async () => {
    if (exportStatus === 'loading') return;
    setExportStatus('loading');
    try {
      await exportUnifiedCollagePng();
      setExportStatus('done');
      window.setTimeout(() => setExportStatus('idle'), 2600);
    } catch {
      setExportStatus('error');
      window.setTimeout(() => setExportStatus('idle'), 3200);
    }
  };

  return (
    <div className="winter-sky-bg relative min-h-screen w-full overflow-x-clip text-[#fbf5ea]">
      <div aria-hidden="true" className="halftone-overlay pointer-events-none fixed inset-0 z-0" />
      {!isOpen && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src={ENVELOPE_BG_SRC}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.04] object-cover object-[50%_26%] opacity-52 blur-[2px] saturate-[0.82] contrast-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1318]/78 via-[#5d152a]/38 to-[#0e261f]/88 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1116]/68 via-[#1b0e18]/22 to-[#0b1116]/82" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(228,182,96,0.14)_0%,rgba(181,31,48,0.12)_38%,rgba(10,16,20,0.78)_92%)]" />
        </div>
      )}
      <SkySparkles />
      <WinterStringLights />
      <SnowCanvas enabled={snowEnabled} burstKey={burstKey} />

      <main className="relative z-20 min-h-screen w-full">
        {!isOpen ? (
          <EnvelopeCard opening={isOpening} onOpen={handleOpenCard} />
        ) : (
          <section
            aria-label="Cartão de Natal aberto"
            className="mx-auto flex w-full max-w-[1140px] flex-col items-center px-4 pt-18 pb-28 sm:px-6 sm:pt-20 sm:pb-24"
          >
            {/* Compact header intro */}
            <header className="mb-6 flex w-full max-w-[1060px] flex-col items-center gap-3 text-center sm:mb-7 sm:flex-row sm:items-end sm:justify-between sm:text-left">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#f5d896]">
                  <AnimeStar className="h-3.5 w-3.5" />
                  <span>Cartão de Natal · De {CARD_MESSAGE.sender}</span>
                </p>
                <h1
                  className="font-display mt-1 text-xl font-extrabold tracking-wide uppercase text-[#fbf5ea] sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  {CARD_MESSAGE.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSnowEnabled((prev) => !prev)}
                  className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                    snowEnabled
                      ? 'border-[#e4b660]/45 bg-[#10191e]/75 text-[#f5d896] hover:bg-[#192830]'
                      : 'border-[#fbf5ea]/20 bg-[#10191e]/55 text-[#fbf5ea]/75 hover:text-[#fbf5ea]'
                  }`}
                >
                  <Snowflake className="h-3.5 w-3.5 shrink-0" />
                  <span>{snowEnabled ? 'Neve ligada' : 'Neve desligada'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCloseCard}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-[#fbf5ea]/20 bg-[#10191e]/70 px-3.5 py-2 text-xs font-medium text-[#fbf5ea] transition-colors hover:border-[#e4b660]/50 hover:bg-[#192830]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>Fechar carta</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPoster}
                  disabled={exportStatus === 'loading'}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-[#e4b660]/60 bg-[#b51f30] px-4 py-2 text-xs font-semibold text-[#fbf5ea] shadow-[0_8px_22px_rgba(181,31,48,0.34)] transition-colors hover:bg-[#d43243] disabled:opacity-75"
                >
                  {exportStatus === 'loading' ? (
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {exportStatus === 'loading'
                      ? 'Gerando imagem...'
                      : exportStatus === 'done'
                        ? 'Imagem salva'
                        : exportStatus === 'error'
                          ? 'Tentar novamente'
                          : 'Baixar imagem única'}
                  </span>
                </button>
              </div>
            </header>

            {/* Unified 7-image Collage Card with exact message centered */}
            <CollageCard onSelectArtwork={setSelectedArtwork} />

            {/* Quiet footer cue */}
            <footer className="mt-6 flex flex-col items-center gap-1 text-center text-xs text-[#fbf5ea]/65 sm:flex-row sm:gap-2">
              <span>Clique em qualquer foto para ampliar</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span>
                Música: {CARD_MESSAGE.songTitle} ({CARD_MESSAGE.songArtist})
              </span>
            </footer>
          </section>
        )}
      </main>

      {/* Stray Kids "Christmas EveL" Music Player (always mounted for gesture autoplay) */}
      <MusicPlayer ref={playerRef} visible={isOpen} />

      {/* Fullscreen Lightbox for any of the 7 images */}
      <ArtworkLightbox
        artwork={selectedArtwork}
        artworks={ANIME_ARTWORKS}
        onClose={() => setSelectedArtwork(null)}
        onSelect={setSelectedArtwork}
      />
    </div>
  );
}
