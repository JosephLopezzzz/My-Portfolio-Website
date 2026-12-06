const holdMs = 1750;

export function preparePortfolioIntro() {
  const root = document.documentElement;
  const intro = document.getElementById("portfolio-intro");
  if (!root.hasAttribute("data-portfolio-intro") || !intro) return;

  const frame = requestAnimationFrame(() => {
    const style = getComputedStyle(intro);
    if (style.display === "none") {
      document.dispatchEvent(new Event("portfolio-intro-dismiss"));
      return;
    }
    if (style.opacity !== "1") return;

    const elapsed = intro.getAnimations()[0]?.currentTime;
    const remaining = Math.max(0, holdMs - (typeof elapsed === "number" ? elapsed : 0));
    intro.style.setProperty("--intro-hold", `${remaining}ms`);
    intro.setAttribute("data-ready", "");
  });

  return () => cancelAnimationFrame(frame);
}
