const holdMs = 1750;

function playPixelTone(audio: AudioContext, frequency: number) {
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.frequency.setValueAtTime(frequency * 1.25, now + 0.035);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.045, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);

  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.11);
}

export function preparePortfolioIntro() {
  const root = document.documentElement;
  const intro = document.getElementById("portfolio-intro");
  const button = intro?.querySelector<HTMLButtonElement>(".portfolio-intro-sound");
  const mark = intro?.querySelector(".portfolio-intro-mark");
  if (!root.hasAttribute("data-portfolio-intro") || !intro || !button || !mark) return;

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let audio: AudioContext | undefined;
  let replaying = false;

  const cleanup = () => {
    listeners.abort();
    if (audio && audio.state !== "closed") void audio.close().catch(() => {});
  };

  const onIntroEnd = (event: AnimationEvent) => {
    if (event.type === "animationend" && event.elapsedTime === 0) return;
    if (event.target === intro && event.animationName === "intro-fade") cleanup();
  };
  intro.addEventListener("animationend", onIntroEnd, options);
  intro.addEventListener("animationcancel", onIntroEnd, options);

  intro.addEventListener("animationstart", (event) => {
    if (event.target === intro && event.animationName === "intro-fade") button.hidden = true;
    if (!replaying || audio?.state !== "running" || document.hidden || event.animationName !== "intro-letter") return;
    if (!(event.target instanceof HTMLElement)) return;

    const frequency = Number(event.target.dataset.tone);
    if (frequency > 0) playPixelTone(audio, frequency);
  }, options);

  button.addEventListener("click", async (event) => {
    if (!event.isTrusted) return;
    button.disabled = true;
    try {
      audio = new AudioContext();
      await audio.resume();
      if (listeners.signal.aborted || audio.state !== "running") return;

      intro.style.setProperty("--intro-hold", `${holdMs}ms`);
      const [fade] = intro.getAnimations();
      if (!fade) return;
      fade.currentTime = 0;
      fade.play();

      replaying = true;
      mark.replaceWith(mark.cloneNode(true));
    } catch {
      // Audio can be unavailable even after a click.
    } finally {
      button.hidden = true;
    }
  }, options);

  const frame = requestAnimationFrame(() => {
    const style = getComputedStyle(intro);
    if (style.display === "none") {
      delete root.dataset.portfolioIntro;
      cleanup();
      return;
    }
    if (style.opacity !== "1") return;

    const elapsed = intro.getAnimations()[0]?.currentTime;
    const remaining = Math.max(0, holdMs - (typeof elapsed === "number" ? elapsed : 0));
    intro.style.setProperty("--intro-hold", `${remaining}ms`);
    intro.setAttribute("data-ready", "");
    button.hidden = typeof AudioContext !== "function";
  });

  return () => {
    cancelAnimationFrame(frame);
    cleanup();
  };
}
