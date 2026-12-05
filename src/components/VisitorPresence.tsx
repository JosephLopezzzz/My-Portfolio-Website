import { useEffect, useState } from "react";

let tabId: string | undefined;
const refreshIntervalMs = 30_000;
const tabIdKey = "portfolio:presence-tab";
const avatarOrderKey = "portfolio:visitor-avatars";
const portraits = Array.from({ length: 8 }, (_, index) => `/visitor-avatars/visitor-${index + 1}.webp`);

function choosePortraits() {
  try {
    const saved = window.sessionStorage.getItem(avatarOrderKey)?.split(",");
    if (saved && new Set(saved).size === portraits.length && saved.length === portraits.length
      && saved.every((portrait) => portraits.includes(portrait))) {
      return saved;
    }
  } catch {
    // The portraits still work when browser storage is unavailable.
  }

  const shuffled = [...portraits];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled;
}

function getPresenceTabId() {
  if (tabId) return tabId;

  tabId = globalThis.crypto.randomUUID();
  try {
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    // A newly opened tab can inherit session storage from its opener.
    if (navigation?.type === "reload") {
      tabId = window.sessionStorage.getItem(tabIdKey) || tabId;
    }
    window.sessionStorage.setItem(tabIdKey, tabId);
  } catch {
    // This page can still report presence with an in-memory ID.
  }
  return tabId;
}

export default function VisitorPresence() {
  const [count, setCount] = useState<number | null>(null);
  const [avatarOrder] = useState(choosePortraits);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(avatarOrderKey, avatarOrder.join(","));
    } catch {
      // This tab can keep its portrait order in memory.
    }
  }, [avatarOrder]);

  useEffect(() => {
    if (typeof globalThis.crypto?.randomUUID !== "function") return;

    const session = getPresenceTabId();
    let controller: AbortController | undefined;
    let unavailable = false;

    const refresh = async () => {
      if (unavailable || controller || document.visibilityState !== "visible") return;

      const request = new AbortController();
      controller = request;
      const timeout = window.setTimeout(() => request.abort(), 6_000);
      try {
        const response = await fetch("/api/presence", {
          method: "POST",
          headers: { "X-Portfolio-Session": session },
          signal: request.signal,
        });
        // Static hosting and unconfigured deployments have no presence service.
        unavailable = [204, 404, 405].includes(response.status)
          || (response.ok && !response.headers.get("content-type")?.includes("application/json"));
        if (!response.ok || unavailable) {
          setCount(null);
          return;
        }

        const data = await response.json();
        if (!request.signal.aborted) {
          setCount(Number.isSafeInteger(data.count) && data.count > 0 ? data.count : null);
        }
      } catch {
        if (!unavailable) setCount(null);
      } finally {
        window.clearTimeout(timeout);
        controller = undefined;
      }
    };

    void refresh();
    const interval = window.setInterval(refresh, refreshIntervalMs);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      unavailable = true;
      controller?.abort();
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const visibleAvatars = avatarOrder.slice(0, Math.min(count ?? 1, 4));

  return (
    <div className="flex w-44 max-w-full flex-col items-start gap-2 border-t border-border/70 pt-3">
      <div aria-hidden="true" className="flex -space-x-1.5">
        {visibleAvatars.map((portrait) => (
          <img
            key={portrait}
            src={portrait}
            alt=""
            width={24}
            height={24}
            decoding="async"
            className="size-6 rounded-full border-2 border-background bg-secondary object-cover ring-1 ring-border"
          />
        ))}
      </div>
      <span
        role="status"
        title={count === null ? undefined : "Estimate based on active browser tabs"}
        className="font-mono text-[11px] leading-4 text-muted-foreground"
      >
        {count === null ? "Sample avatar" : (
          <>
            <strong className="font-semibold text-foreground">{count.toLocaleString()}</strong>
            {" "}{count === 1 ? "active tab" : "active tabs"}
          </>
        )}
      </span>
    </div>
  );
}
