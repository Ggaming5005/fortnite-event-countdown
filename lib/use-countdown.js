"use client";

import { useEffect, useState } from "react";
import { defaultOptions, getCountdown, parseOptions } from "./events.mjs";

const initial = { options: defaultOptions, ...getCountdown(null) };

export function useCountdown() {
  const [frame, setFrame] = useState(initial);

  useEffect(() => {
    let timer;
    let options = parseOptions(window.location.search);
    let lastSecond;

    function sync() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const now = Date.now();
      const second = Math.floor(now / 1000);
      const events = getCountdown(now);
      if (second !== lastSecond) {
        lastSecond = second;
        setFrame({ options, ...events });
      }
      const tokensRunning = options.event !== "live" && !events.tokens.terminal;
      const liveRunning = options.event !== "tokens" && !events.live.terminal;
      if (tokensRunning || liveRunning) {
        const nextSecond = (second + 1) * 1000;
        timer = window.setTimeout(sync, Math.max(0, nextSecond - Date.now()));
      }
    }

    function readLocation() {
      options = parseOptions(window.location.search);
      lastSecond = undefined;
      sync();
    }

    sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", readLocation);
    window.addEventListener("popstate", readLocation);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", readLocation);
      window.removeEventListener("popstate", readLocation);
    };
  }, []);

  return frame;
}
