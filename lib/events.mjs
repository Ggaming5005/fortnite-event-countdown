export const eventTimes = Object.freeze({
  tokensStart: "2026-12-05T20:20:00+04:00",
  tokensEnd: "2026-12-05T22:20:00+04:00",
  doorsOpen: "2026-12-05T22:20:00+04:00",
  liveStart: "2026-12-05T23:00:00+04:00",
});

const timestamps = Object.fromEntries(
  Object.entries(eventTimes).map(([key, value]) => [key, Date.parse(value)]),
);

export const defaultOptions = Object.freeze({
  event: "all",
  layout: "vertical",
  background: "artwork",
  scale: 1,
  animations: true,
  rounded: true,
});

export function parseOptions(search) {
  const params = new URLSearchParams(search);
  function choice(key, choices) {
    const value = params.get(key);
    return choices.includes(value) ? value : defaultOptions[key];
  }
  const scale = Number(params.get("scale"));
  return {
    event: choice("event", ["all", "tokens", "live"]),
    layout: choice("layout", ["vertical", "horizontal"]),
    background: choice("background", ["artwork", "transparent", "black"]),
    scale: Number.isFinite(scale) && scale > 0 ? scale : defaultOptions.scale,
    animations: params.get("animations") !== "false",
    rounded: params.get("rounded") !== "false",
  };
}

function state(phase, label, deadline, now) {
  const total = Math.max(0, Math.ceil((deadline - now) / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = (value) => String(value).padStart(2, "0");
  const unit = (value, name) => value + " " + name + (value === 1 ? "" : "s");
  const accessibleTime = [unit(hours, "hour"), unit(minutes, "minute"), unit(seconds, "second")].join(", ");
  return {
    phase, label, deadline, doorsOpen: phase === "doors", terminal: deadline === null,
    hours: now === null ? "--" : pad(hours),
    minutes: now === null ? "--" : pad(minutes),
    seconds: now === null ? "--" : pad(seconds),
    accessibleTime: now === null ? "Loading time" : deadline === null ? label : accessibleTime,
  };
}

const tokensEnded = state("ended", "EVENT ENDED", null, 0);
const eventLive = state("live", "EVENT IS LIVE", null, 0);

export function getCountdown(now = Date.now()) {
  let tokens = tokensEnded;
  if (now === null || now < timestamps.tokensStart) {
    tokens = state("upcoming", "10× PIRATE TOKENS IN", timestamps.tokensStart, now);
  } else if (now < timestamps.tokensEnd) {
    tokens = state("active", "10× PIRATE TOKENS ACTIVE", timestamps.tokensEnd, now);
  }

  let live = eventLive;
  if (now === null || now < timestamps.liveStart) {
    const phase = now !== null && now >= timestamps.doorsOpen ? "doors" : "upcoming";
    live = state(phase, "LIVE EVENT STARTS IN", timestamps.liveStart, now);
  }
  return { tokens, live };
}
