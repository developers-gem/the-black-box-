"use client";

import { createContext, useContext, useState } from "react";

type Track = {
  title: string;
  artist: string;
  src: string;
  image: string;
};

type PlayerContextType = {
  current: Track | null;
  isPlaying: boolean;
  play: (track: Track, list?: Track[], index?: number) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  closePlayer: () => void;
};

const PlayerContext = createContext<PlayerContextType | null>(null);

export const PlayerProvider = ({ children }: any) => {
  const [current, setCurrent] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const [index, setIndex] = useState(0);

  const play = (track: Track, list?: Track[], i?: number) => {
    // Same track → toggle
    if (current?.src === track.src) {
      setIsPlaying((prev) => !prev);
      return;
    }

    // New track
    setCurrent(track);
    setIsPlaying(true);

    if (list) {
      setPlaylist(list);
      setIndex(i ?? 0);
    }
  };

  const toggle = () => {
    setIsPlaying((prev) => !prev);
  };

  const next = () => {
    if (playlist.length === 0) return;

    const newIndex = (index + 1) % playlist.length;
    setIndex(newIndex);
    setCurrent(playlist[newIndex]);
    setIsPlaying(true);
  };

  const prev = () => {
    if (playlist.length === 0) return;

    const newIndex = (index - 1 + playlist.length) % playlist.length;
    setIndex(newIndex);
    setCurrent(playlist[newIndex]);
    setIsPlaying(true);
  };

  const closePlayer = () => {
    setCurrent(null);
    setIsPlaying(false);
  };

  return (
    <PlayerContext.Provider
      value={{
        current,
        isPlaying,
        play,
        toggle,
        next,
        prev,
        closePlayer,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const ctx = useContext(PlayerContext);

  if (!ctx) {
    throw new Error("Player not found");
  }

  return ctx;
};