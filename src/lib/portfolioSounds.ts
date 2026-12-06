import { createContext, useContext } from "react";

export const soundSprite = {
  click: [0, 64],
  softClick: [76, 56],
  hover: [144, 40],
  open: [196, 110],
  close: [318, 104],
  select: [434, 77],
  download: [523, 153],
  copy: [688, 148],
  light: [848, 109],
  dark: [969, 109],
  type: [1090, 29],
  dither: [1131, 134],
} satisfies Record<string, [number, number]>;

export type SoundCue = keyof typeof soundSprite;

export const PortfolioSoundContext = createContext<{
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  playCue: (cue: SoundCue) => void;
} | null>(null);

export function usePortfolioSound() {
  const context = useContext(PortfolioSoundContext);
  if (!context) throw new Error("PortfolioSoundProvider is missing");
  return context;
}
