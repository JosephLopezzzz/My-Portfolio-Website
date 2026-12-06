const storageKey = "portfolio:sound";
export const soundPreferenceEvent = "portfolio:sound-change";

let enabled = false;
try {
  enabled = sessionStorage.getItem(storageKey) === "on";
} catch {
  // Keep the preference in memory when storage is unavailable.
}

export const getSoundEnabled = () => enabled;

export function setSoundEnabled(next: boolean) {
  if (enabled === next) return;
  enabled = next;
  try {
    if (enabled) sessionStorage.setItem(storageKey, "on");
    else sessionStorage.removeItem(storageKey);
  } catch {
    // The preference is still available for the current document.
  }
  window.dispatchEvent(new Event(soundPreferenceEvent));
}
