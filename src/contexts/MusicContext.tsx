import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

interface MusicContextType {
  isPlaying: boolean;
  volume: number;
  togglePlay: () => void;
  increaseVolume: () => void;
  decreaseVolume: () => void;
  setVolume: (volume: number) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const MusicProvider: React.FC<{ children: React.ReactNode; musicSrc: string }> = ({ children, musicSrc }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.2);

  useEffect(() => {
    const audio = new Audio(musicSrc);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const startMusic = () => {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
      document.removeEventListener('click', startMusic);
    };

    document.addEventListener('click', startMusic);

    return () => {
      audio.pause();
      document.removeEventListener('click', startMusic);
    };
  }, [musicSrc]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const increaseVolume = () => {
    setVolumeState(prev => Math.min(prev + 0.1, 1));
  };

  const decreaseVolume = () => {
    setVolumeState(prev => Math.max(prev - 0.1, 0));
  };

  const setVolume = (newVolume: number) => {
    setVolumeState(Math.max(0, Math.min(1, newVolume)));
  };

  return (
    <MusicContext.Provider value={{ isPlaying, volume, togglePlay, increaseVolume, decreaseVolume, setVolume }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  return context; // Return undefined if not within provider
};