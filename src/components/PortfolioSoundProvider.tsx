import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import useSound from "use-sound";
import { PortfolioSoundContext, soundSprite, type SoundCue } from "@/lib/portfolioSounds";
import { getSoundEnabled, setSoundEnabled, soundPreferenceEvent } from "@/lib/soundPreference";

const hoverSelector = "[data-sound-hover]";

function soundTarget(target: EventTarget | null, selector: string) {
  return target instanceof Element ? target.closest<HTMLElement>(selector) : null;
}

export default function PortfolioSoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(getSoundEnabled);
  const [play, { sound, stop }] = useSound("/sounds/portfolio-sfx.wav", {
    sprite: soundSprite,
    soundEnabled: enabled,
    volume: 0.75,
  });
  const playback = useRef({ play, sound, stop });
  const hasInteracted = useRef(false);
  const nextActionEnd = useRef(0);
  const nextTypeAt = useRef(0);
  const nextHoverAt = useRef(0);

  useLayoutEffect(() => {
    playback.current = { play, sound, stop };
  }, [play, sound, stop]);

  const playCue = useCallback((cue: SoundCue) => {
    const current = playback.current;
    if (!getSoundEnabled() || !hasInteracted.current || document.hidden ||
        (navigator.userActivation && !navigator.userActivation.hasBeenActive) ||
        document.documentElement.hasAttribute("data-portfolio-intro") ||
        current.sound?.state() !== "loaded") return;

    const now = performance.now();
    if (cue === "hover" || cue === "dither" || cue === "type") {
      if (now < nextActionEnd.current) return;
      if (cue === "hover" && now < nextHoverAt.current) return;
      if (cue === "type" && now < nextTypeAt.current) return;
      if (cue !== "type") {
        nextHoverAt.current = now + 135;
        nextTypeAt.current = now + soundSprite[cue][1];
      }
    } else {
      current.stop();
      nextActionEnd.current = now + Math.max(160, soundSprite[cue][1]);
    }
    current.play({ id: cue });
  }, []);

  useEffect(() => {
    let hoverTimer: number | undefined;

    const stopPlayback = () => {
      window.clearTimeout(hoverTimer);
      playback.current.stop();
    };

    const onPreferenceChange = () => {
      const next = getSoundEnabled();
      if (!next) stopPlayback();
      setEnabled(next);
    };

    const onInteraction = (event: Event) => {
      if (event.isTrusted) hasInteracted.current = true;
    };

    const onClick = (event: MouseEvent) => {
      onInteraction(event);
      if (!event.isTrusted) return;
      const target = soundTarget(event.target, "[data-sound]");
      if (!target || target.matches(":disabled, [aria-disabled=true]")) return;
      const cue = target.dataset.sound;
      if (cue === "click" || cue === "softClick" || cue === "download") playCue(cue);
    };

    const onPointerOver = (event: PointerEvent) => {
      if (!event.isTrusted || event.pointerType === "touch" || event.buttons || !getSoundEnabled()) return;
      const target = soundTarget(event.target, hoverSelector);
      if (!target || target.matches(":disabled, [aria-disabled=true]") ||
          target === soundTarget(event.relatedTarget, hoverSelector)) return;

      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => {
        if (target.isConnected && target.matches(":hover")) playCue("hover");
      }, 55);
    };

    window.addEventListener(soundPreferenceEvent, onPreferenceChange);
    document.addEventListener("pointerdown", onInteraction, true);
    document.addEventListener("keydown", onInteraction, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    return () => {
      window.removeEventListener(soundPreferenceEvent, onPreferenceChange);
      document.removeEventListener("pointerdown", onInteraction, true);
      document.removeEventListener("keydown", onInteraction, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onPointerOver);
      stopPlayback();
    };
  }, [playCue]);

  return (
    <PortfolioSoundContext.Provider value={{ enabled, setEnabled: setSoundEnabled, playCue }}>
      {children}
    </PortfolioSoundContext.Provider>
  );
}
