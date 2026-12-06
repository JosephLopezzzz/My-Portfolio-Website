import { Volume2, VolumeX } from "lucide-react";
import { usePortfolioSound } from "@/lib/portfolioSounds";

export default function PortfolioSoundToggle() {
  const { enabled, setEnabled } = usePortfolioSound();
  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      aria-label="Portfolio sound"
      aria-pressed={enabled}
      title={enabled ? "Mute portfolio sound" : "Enable portfolio sound"}
      onClick={(event) => {
        if (event.nativeEvent.isTrusted) setEnabled(!enabled);
      }}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  );
}
