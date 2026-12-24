import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  Disc3,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Video,
  VideoOff,
} from 'lucide-react';
import {
  CARD_MESSAGE,
  CHRISTMAS_EVEL_START_SECONDS,
  CHRISTMAS_EVEL_VIDEO_ID,
  CHRISTMAS_EVEL_YOUTUBE_URL,
} from '../data/cardData';

export interface MusicPlayerHandle {
  playFromGesture: () => void;
  pause: () => void;
}

interface MusicPlayerProps {
  visible: boolean;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (vol: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existing = document.querySelector('script[data-yt-iframe-api="true"]');
    const previousReady = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      if (window.YT) resolve(window.YT);
    };

    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.dataset.ytIframeApi = 'true';
      script.onerror = () => reject(new Error('Não foi possível carregar o player do YouTube.'));
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ visible }, ref) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayer | null>(null);
    const pendingPlayRef = useRef(false);

    const [ready, setReady] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState(75);
    const [showVideo, setShowVideo] = useState(false);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
      let cancelled = false;

      loadYouTubeApi()
        .then((YT) => {
          if (cancelled || !mountRef.current) return;

          const player = new YT.Player(mountRef.current, {
            width: '100%',
            height: '100%',
            videoId: CHRISTMAS_EVEL_VIDEO_ID,
            playerVars: {
              autoplay: 0,
              start: CHRISTMAS_EVEL_START_SECONDS,
              controls: 1,
              loop: 0,
              playlist: CHRISTMAS_EVEL_VIDEO_ID,
              modestbranding: 1,
              rel: 0,
              playsinline: 1,
              origin: window.location.origin,
            },
            events: {
              onReady: (event) => {
                if (cancelled) return;
                playerRef.current = event.target;
                event.target.setVolume(75);
                setReady(true);

                if (pendingPlayRef.current) {
                  pendingPlayRef.current = false;
                  event.target.unMute();
                  event.target.setVolume(75);
                  event.target.seekTo(CHRISTMAS_EVEL_START_SECONDS, true);
                  event.target.playVideo();
                }
              },
              onStateChange: (event) => {
                if (cancelled) return;
                if (event.data === YT.PlayerState.PLAYING) {
                  setIsPlaying(true);
                  setLoadError(false);
                } else if (event.data === YT.PlayerState.PAUSED) {
                  setIsPlaying(false);
                } else if (event.data === YT.PlayerState.ENDED) {
                  playerRef.current?.seekTo(CHRISTMAS_EVEL_START_SECONDS, true);
                  playerRef.current?.playVideo();
                }
              },
              onError: () => {
                if (cancelled) return;
                setLoadError(true);
                setIsPlaying(false);
              },
            },
          });

          playerRef.current = player;
        })
        .catch(() => {
          if (!cancelled) setLoadError(true);
        });

      return () => {
        cancelled = true;
        try {
          playerRef.current?.destroy();
        } catch {
          // Ignore teardown errors from third-party iframe
        }
        playerRef.current = null;
      };
    }, []);

    const playFromGesture = useCallback(() => {
      const player = playerRef.current;
      if (player && typeof player.playVideo === 'function') {
        try {
          player.unMute();
          player.setVolume(volume);
          player.seekTo(CHRISTMAS_EVEL_START_SECONDS, true);
          player.playVideo();
          setIsMuted(false);
          setIsPlaying(true);
        } catch {
          pendingPlayRef.current = true;
        }
      } else {
        pendingPlayRef.current = true;
      }
    }, [volume]);

    const pause = useCallback(() => {
      const player = playerRef.current;
      if (player && typeof player.pauseVideo === 'function') {
        try {
          player.pauseVideo();
          setIsPlaying(false);
        } catch {
          // Ignore pause error before player init
        }
      }
    }, []);

    useImperativeHandle(ref, () => ({ playFromGesture, pause }), [playFromGesture, pause]);

    const togglePlay = () => {
      if (!playerRef.current || !ready) {
        pendingPlayRef.current = true;
        return;
      }
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.unMute();
        setIsMuted(false);
        playerRef.current.playVideo();
      }
    };

    const toggleMute = () => {
      if (!playerRef.current || !ready) return;
      if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    };

    const handleVolumeChange = (next: number) => {
      setVolume(next);
      if (!playerRef.current || !ready) return;
      playerRef.current.setVolume(next);
      if (next === 0) {
        playerRef.current.mute();
        setIsMuted(true);
      } else if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      }
    };

    const handleRestart = () => {
      if (!playerRef.current || !ready) return;
      playerRef.current.seekTo(CHRISTMAS_EVEL_START_SECONDS, true);
      playerRef.current.unMute();
      setIsMuted(false);
      playerRef.current.playVideo();
    };

    return (
      <>
        {/* Keep YouTube iframe mounted in DOM at all times so click-gesture autoplay works smoothly */}
        <div
          className={
            visible && showVideo
              ? 'fixed right-4 bottom-20 z-40 w-[260px] aspect-video overflow-hidden rounded-xl border border-[#e4b660]/40 bg-[#0d1519] shadow-2xl sm:right-6 sm:bottom-24 sm:w-[300px]'
              : 'pointer-events-none fixed right-0 bottom-0 z-0 h-px w-px overflow-hidden opacity-0'
          }
          aria-hidden={!visible || !showVideo}
        >
          <div ref={mountRef} className="h-full w-full" />
        </div>

        {/* Sleek floating playback dock visible after the card is opened */}
        {visible && (
          <aside
            aria-label="Controle de música"
            className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-[#e4b660]/30 bg-[#10191e]/92 px-3.5 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.48)] backdrop-blur-md sm:inset-x-auto sm:right-6 sm:bottom-5 sm:mx-0 sm:max-w-none"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e4b660]/45 bg-[#7f1220] text-[#f5d896] ${
                  isPlaying ? 'animate-spin-slow' : ''
                }`}
              >
                <Disc3 className="h-5 w-5" />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-semibold text-[#fbf5ea]">
                  {CARD_MESSAGE.songTitle}
                </p>
                <p className="truncate text-xs text-[#e4b660]/85">
                  {loadError ? 'Áudio bloqueado no navegador' : CARD_MESSAGE.songArtist}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b51f30] text-[#fbf5ea] transition-colors hover:bg-[#d43243] cursor-pointer"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label="Reiniciar música"
                title="Reiniciar música"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#fbf5ea]/80 transition-colors hover:bg-[#fbf5ea]/10 hover:text-[#fbf5ea] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <div className="hidden items-center gap-2 pl-1 sm:flex">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-[#fbf5ea]/80 transition-colors hover:bg-[#fbf5ea]/10 hover:text-[#fbf5ea] cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  aria-label="Volume"
                  className="gold-slider w-16"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowVideo((prev) => !prev)}
                aria-label={showVideo ? 'Ocultar vídeo' : 'Mostrar vídeo'}
                title={showVideo ? 'Ocultar vídeo' : 'Mostrar vídeo'}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                  showVideo
                    ? 'bg-[#e4b660]/20 text-[#f5d896]'
                    : 'text-[#fbf5ea]/80 hover:bg-[#fbf5ea]/10 hover:text-[#fbf5ea]'
                }`}
              >
                {showVideo ? <VideoOff className="h-4 w-4" /> : <Video className="h-4 w-4" />}
              </button>

              <a
                href={CHRISTMAS_EVEL_YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir Christmas EveL no YouTube"
                title="Abrir no YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#fbf5ea]/70 transition-colors hover:bg-[#fbf5ea]/10 hover:text-[#f5d896]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </aside>
        )}
      </>
    );
  }
);
