import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages looping wedding background audio from an MP3 file (e.g. `/audio/shehnai.mp3`).
 */
export function useWeddingAudio(src: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  const ensureAudio = useCallback(() => {
    if (!audioElRef.current) {
      const el = new Audio(src);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.55;
      el.addEventListener('ended', () => {
        // Extra safety in case a browser ignores loop on certain streams
        el.currentTime = 0;
        void el.play().catch(() => {});
      });
      el.addEventListener('error', () => {
        setIsPlaying(false);
      });
      audioElRef.current = el;
    }
    return audioElRef.current;
  }, [src]);

  const play = useCallback(async () => {
    try {
      const el = ensureAudio();
      await el.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [ensureAudio]);

  const pause = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      void play();
    }
  }, [isPlaying, pause, play]);

  useEffect(() => {
    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
    };
  }, []);

  return { isPlaying, play, pause, toggle };
}
