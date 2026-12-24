import { Music, MailOpen } from 'lucide-react';
import { CARD_MESSAGE } from '../data/cardData';
import { AnimeStar, HollySprig } from './WinterDecor';

interface EnvelopeCardProps {
  opening: boolean;
  onOpen: () => void;
}

export function EnvelopeCard({ opening, onOpen }: EnvelopeCardProps) {
  return (
    <section
      aria-label="Cartão de Natal fechado"
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-5 pt-20 pb-14"
    >
      {/* Subtle anime winter title kicker */}
      <div className="mb-7 text-center drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
        <p className="font-display text-lg font-medium tracking-wide text-[#f5d896] italic sm:text-xl">
          Um presente de Natal especial
        </p>
        <h1
          className="font-display mt-2 text-3xl font-bold tracking-tight text-[#fbf5ea] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Você recebeu uma carta de Liz
        </h1>
      </div>

      {/* Interactive 3D Envelope */}
      <div className="envelope-stage relative w-full max-w-[460px] sm:max-w-[490px]">
        {/* Decorative floating corner sparkles */}
        <AnimeStar className="animate-star-twinkle absolute -top-6 -left-5 h-6 w-6 text-[#f5d896]" />
        <AnimeStar
          className="animate-star-twinkle absolute -right-4 -bottom-5 h-5 w-5 text-[#e4b660]"
        />

        <button
          type="button"
          onClick={onOpen}
          disabled={opening}
          aria-label="Abrir cartão de Natal e tocar Christmas EveL do Stray Kids"
          className={`envelope-body group relative block aspect-[16/11] w-full cursor-pointer text-left transition-transform duration-300 ${
            opening
              ? 'scale-[0.98] opacity-90'
              : 'animate-float-gentle hover:-translate-y-1.5 active:scale-[0.99]'
          }`}
        >
          {/* Soft drop shadow underneath */}
          <div
            aria-hidden="true"
            className="absolute inset-x-8 -bottom-5 h-10 rounded-full bg-black/55 blur-2xl"
          />

          {/* Envelope Outer Frame (back wall) */}
          <div className="paper-texture relative h-full w-full overflow-visible rounded-[18px] border border-[#e4b660]/55 shadow-[0_24px_65px_rgba(0,0,0,0.58)]">
            {/* Inner crimson envelope liner */}
            <div
              aria-hidden="true"
              className="absolute inset-1.5 rounded-[13px] bg-gradient-to-b from-[#6e0f1c] via-[#8d1727] to-[#5e0c17]"
            />

            {/* Peeking inner letter card that slides up on open */}
            <div
              aria-hidden="true"
              className={`envelope-letter-peek paper-texture absolute inset-x-7 top-6 bottom-6 z-10 flex flex-col items-center justify-start rounded-xl border border-[#e4b660]/60 px-6 pt-6 text-center shadow-lg ${
                opening ? 'is-open' : ''
              }`}
            >
              <HollySprig className="h-7 w-12" />
              <p className="font-display mt-2 text-xs font-extrabold tracking-wide uppercase text-[#7f1220] sm:text-sm">
                {CARD_MESSAGE.title}
              </p>
              <p className="mt-1.5 max-w-[26ch] text-xs leading-relaxed text-[#654742] sm:text-sm">
                Com amor e carinho, {CARD_MESSAGE.sender}
              </p>
            </div>

            {/* Bottom-left / Bottom-right folded envelope pockets (using SVG for crisp geometric folds) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 540 370"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-[18px]"
            >
              <defs>
                <linearGradient id="envLeftGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fbf5ea" />
                  <stop offset="100%" stopColor="#ede0c8" />
                </linearGradient>
                <linearGradient id="envRightGrad" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f9f1e2" />
                  <stop offset="100%" stopColor="#e8d8bb" />
                </linearGradient>
                <linearGradient id="envBottomGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#f4ead7" />
                  <stop offset="100%" stopColor="#fffaf0" />
                </linearGradient>
              </defs>
              {/* Left wing */}
              <polygon points="0,0 278,195 0,370" fill="url(#envLeftGrad)" />
              <line x1="0" y1="0" x2="270" y2="190" stroke="rgba(156,114,40,0.22)" strokeWidth="1.2" />
              {/* Right wing */}
              <polygon points="540,0 262,195 540,370" fill="url(#envRightGrad)" />
              <line x1="540" y1="0" x2="270" y2="190" stroke="rgba(156,114,40,0.22)" strokeWidth="1.2" />
              {/* Bottom triangle pocket */}
              <polygon points="0,370 270,175 540,370" fill="url(#envBottomGrad)" />
              <polyline
                points="0,370 270,175 540,370"
                fill="none"
                stroke="rgba(156,114,40,0.34)"
                strokeWidth="1.4"
              />
              {/* Fine festive border trim along bottom */}
              <rect
                x="12"
                y="12"
                width="516"
                height="346"
                rx="12"
                fill="none"
                stroke="rgba(181,31,48,0.16)"
                strokeWidth="1"
              />
            </svg>

            {/* Decorative Postal Stamp & Address on Front */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 z-30 flex flex-col items-center justify-center rounded-md border border-dashed border-[#b51f30]/55 bg-[#fbf5ea]/90 px-2.5 py-2 shadow-sm sm:top-5 sm:right-5"
            >
              <AnimeStar className="h-4 w-4 text-[#b51f30]" />
              <span className="mt-1 text-[10px] font-bold tracking-wider text-[#7f1220]">
                25 DEZ
              </span>
            </div>

            {/* Subtle top-left holly mark */}
            <div aria-hidden="true" className="pointer-events-none absolute top-3.5 left-4 z-30">
              <HollySprig className="h-8 w-13 opacity-90 sm:h-9 sm:w-15" />
            </div>

            {/* Front lower address calligraphy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex flex-col items-center text-center sm:bottom-7"
            >
              <p className="font-display text-lg font-semibold text-[#7f1220] sm:text-[22px]">
                Para você, com carinho
              </p>
              <p className="mt-0.5 text-xs font-medium tracking-wide text-[#654742]">
                De {CARD_MESSAGE.sender} · {CARD_MESSAGE.dateLabel}
              </p>
            </div>

            {/* Top Triangular Flap that rotates open in 3D */}
            <div
              aria-hidden="true"
              className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[56%] ${
                opening ? 'is-open' : ''
              }`}
            >
              <svg
                viewBox="0 0 540 208"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_10px_14px_rgba(42,24,24,0.22)]"
              >
                <defs>
                  <linearGradient id="envTopFlap" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#fdf8ef" />
                    <stop offset="100%" stopColor="#efe2c9" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 540,0 270,206"
                  fill="url(#envTopFlap)"
                  stroke="rgba(156,114,40,0.45)"
                  strokeWidth="1.5"
                />
                {/* Subtle gold foil chevron inset */}
                <polyline
                  points="32,10 270,188 508,10"
                  fill="none"
                  stroke="rgba(181,31,48,0.28)"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* 3D Crimson Wax Seal centered over flap tip */}
            <div
              aria-hidden="true"
              className={`absolute top-[52%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                opening
                  ? 'scale-75 opacity-0'
                  : 'group-hover:scale-108 group-hover:shadow-[0_0_28px_rgba(228,182,96,0.55)]'
              }`}
            >
              <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 border-[#e4b660]/75 bg-[radial-gradient(circle_at_32%_28%,#df3b4c_0%,#b51f30_48%,#6d0f1b_100%)] shadow-[0_10px_24px_rgba(0,0,0,0.45),inset_0_2px_6px_rgba(255,214,218,0.4)] sm:h-[82px] sm:w-[82px]">
                <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full border border-[#f5d896]/55 sm:h-[62px] sm:w-[62px]">
                  <AnimeStar className="h-7 w-7 text-[#f5d896] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] sm:h-8 sm:w-8" />
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Crisp single-line prompt directly beneath the envelope */}
      <div className="mt-9 flex flex-col items-center gap-2.5 text-center">
        <button
          type="button"
          onClick={onOpen}
          disabled={opening}
          className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-xl border border-[#e4b660]/60 bg-[#b51f30] px-6 py-3 text-sm font-semibold text-[#fbf5ea] shadow-[0_10px_26px_rgba(181,31,48,0.38)] transition-colors hover:bg-[#d43243] disabled:opacity-70"
        >
          <MailOpen className="h-4 w-4 shrink-0" />
          <span>{opening ? 'Abrindo carta...' : 'Clique na carta para abrir'}</span>
        </button>

        <p className="inline-flex items-center gap-1.5 text-xs text-[#fbf5ea]/85 drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]">
          <Music className="h-3.5 w-3.5 text-[#e4b660]" />
          <span>
            Ao abrir, toca <strong className="font-semibold text-[#f5d896]">{CARD_MESSAGE.songTitle}</strong> · {CARD_MESSAGE.songArtist}
          </span>
        </p>
      </div>
    </section>
  );
}
