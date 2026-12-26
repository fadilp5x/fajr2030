import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface BackgroundMusicProps {
  playTrigger: number;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (v: number) => void;
  isMuted: () => boolean;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    config: {
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
      };
    }
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YOUTUBE_VIDEO_ID = 'UnXZFFza_VA';

export function BackgroundMusic({ playTrigger }: BackgroundMusicProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const userMutedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const attemptPlay = useCallback((unmute = true) => {
    const player = playerRef.current;
    if (!player || !readyRef.current || userMutedRef.current) return;
    try {
      player.setVolume(60);
      if (unmute) {
        player.unMute();
      }
      player.playVideo();
    } catch {
      // Browser may still restrict playback until direct user gesture
    }
  }, []);

  // Load YouTube IFrame API once and spin up hidden looping audio player
  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !hostRef.current || !window.YT?.Player || playerRef.current) return;

      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          modestbranding: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            readyRef.current = true;
            try {
              event.target.setVolume(60);
              event.target.playVideo();
            } catch {
              // Autoplay blocked until first interaction
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (event.data === 1) {
              setIsPlaying(!event.target.isMuted());
            } else if (event.data === 2 || event.data === 0) {
              if (event.data === 0 && !userMutedRef.current) {
                event.target.playVideo();
              } else {
                setIsPlaying(false);
              }
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevReady) prevReady();
        initPlayer();
      };
      if (!existing) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      readyRef.current = false;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Safe cleanup
        }
        playerRef.current = null;
      }
    };
  }, []);

  // Unlock & start playback reliably on first curtain tap / gesture
  useEffect(() => {
    if (playTrigger > 0) {
      userMutedRef.current = false;
      attemptPlay(true);
    }
  }, [playTrigger, attemptPlay]);

  useEffect(() => {
    const unlock = () => {
      if (!userMutedRef.current && !isPlaying) {
        attemptPlay(true);
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [isPlaying, attemptPlay]);

  const handleToggleSound = () => {
    const player = playerRef.current;
    if (isPlaying) {
      userMutedRef.current = true;
      setIsPlaying(false);
      if (player && readyRef.current) {
        try {
          player.mute();
          player.pauseVideo();
        } catch {
          // ignore
        }
      }
    } else {
      userMutedRef.current = false;
      setIsPlaying(true);
      if (player && readyRef.current) {
        try {
          player.setVolume(60);
          player.unMute();
          player.playVideo();
        } catch {
          // ignore
        }
      }
    }
  };

  return (
    <>
      {/* Hidden YouTube audio host (off-screen, zero layout impact) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-px w-px overflow-hidden opacity-0"
      >
        <div ref={hostRef} />
      </div>

      {/* Compact Floating Speaker On/Off Toggle in bottom-right corner */}
      <button
        type="button"
        onClick={handleToggleSound}
        data-testid="music-toggle-btn"
        aria-label={isPlaying ? 'സൗണ്ട് ഓഫ് ആക്കുക (Mute music)' : 'സൗണ്ട് ഓൺ ആക്കുക (Play music)'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Mute Background Music' : 'Play Background Music'}
        className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[120] flex h-11 w-11 items-center justify-center rounded-full border-2 shadow-[0_10px_28px_rgba(10,26,63,0.3)] backdrop-blur-md transition-all cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD400] ${
          isPlaying
            ? 'border-[#FFD400] bg-[#0047CC] text-[#FFD400] hover:bg-[#003B95]'
            : 'border-white/30 bg-[#0A1A3F]/90 text-white/85 hover:border-[#FFD400] hover:text-[#FFD400]'
        }`}
      >
        {isPlaying ? (
          <>
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full border border-[#FFD400]/45"
            />
            <Volume2 className="relative h-5 w-5" aria-hidden="true" />
          </>
        ) : (
          <VolumeX className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
