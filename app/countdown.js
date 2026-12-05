"use client";

import { memo, useRef } from "react";
import { publicAsset } from "../lib/assets";
import { eventTimes } from "../lib/events.mjs";
import { useCountdown } from "../lib/use-countdown";

const events = {
  tokens: {
    title: "Treasure Hours",
    category: "Battle Royale",
    artwork: "treasure-hours.webp",
    date: eventTimes.tokensStart,
    end: eventTimes.tokensEnd,
  },
  live: {
    title: "Out of Time",
    category: "Chapter 7 Finale",
    artwork: "out-of-time.webp",
    date: eventTimes.liveStart,
  },
};

function Calendar() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="16" rx="2" />
    <path d="M7.5 2.5v5m9-5v5M4 10h16m-12 4h2m3 0h2" />
  </svg>;
}

const Schedule = memo(function Schedule({ event }) {
  const dateText = new Intl.DateTimeFormat("en-US", {
    month: "short", day: "2-digit", year: "numeric", timeZone: "Asia/Tbilisi",
  }).format(new Date(event.date));
  const clock = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tbilisi",
  });
  return (
    <div className="schedule flex items-center">
      <Calendar /><time dateTime={event.date}>{dateText}</time>
      <span className="schedule-rule" aria-hidden="true" />
      <span>{clock.format(new Date(event.date))}{event.end && "–" + clock.format(new Date(event.end))} GET</span>
    </div>
  );
});

const Art = memo(function Art({ kind, enabled }) {
  if (!enabled) return null;
  return (
    <div className="art absolute inset-0 overflow-hidden" aria-hidden="true">
      {kind === "tokens" && <div className="map" style={{ backgroundImage: 'url("' + publicAsset("art/chart.webp") + '")' }} />}
      <div className="art-field" />
      <img className="hero-art" src={publicAsset("art/" + events[kind].artwork)} alt="" fetchPriority="high" draggable="false" />
      <div className="reading-shade" />
      <div className="atmosphere" />
    </div>
  );
});

function TimeDisplay({ clock }) {
  if (clock.terminal) return <p className="terminal">{clock.label}</p>;
  return (
    <>
      <div className="status-row flex items-center">
        <span className="signal" aria-hidden="true" />
        <span>{clock.label}</span>
        {clock.doorsOpen && <span className="doors">DOORS OPEN</span>}
      </div>
      <div className="timer flex items-start" role="timer" aria-label={clock.accessibleTime}>
        {["hours", "minutes", "seconds"].map((unit, i) => (
          <div key={unit} aria-hidden="true" className="time-group">
            {i > 0 && <span className="separator">:</span>}
            <div className="number-stack">
              <span className="numeral">{clock[unit]}</span>
              <span className="unit">{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const Credits = memo(function Credits() {
  const dialog = useRef(null);
  return (
    <>
      <button type="button" className="credits-trigger" onClick={() => dialog.current.showModal()} aria-label="Unofficial fan content and artwork credits" title="Unofficial fan content and artwork credits">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M12 10.5v6m0-9.3v1" />
        </svg>
      </button>
      <dialog ref={dialog} className="credits" aria-label="Unofficial fan content" onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="credits-body">
          <h2>Unofficial fan content</h2>
          <p>Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. All rights reserved by Epic. This material is not official and is not endorsed by Epic.</p>
          <p>Event times from <a href="https://x.com/Fortnite/status/2127961681892708470">Fortnite’s Treasure Hours announcement</a> and the <a href="https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5">Out of Time event announcement</a>. <a href="https://github.com/Ggaming5005/fortnite-event-countdown#artwork-and-credits">Artwork sources and credits</a>.</p>
          <form method="dialog"><button>Close</button></form>
        </div>
      </dialog>
    </>
  );
});

function Banner({ kind, clock, art, credits }) {
  const event = events[kind];
  return (
    <section className={"banner " + kind} aria-labelledby={kind + "-title"}>
      <Art kind={kind} enabled={art} />
      <div className="banner-content">
        <div className="category flex items-center"><span className="stripes" aria-hidden="true"><i /><i /><i /></span>{event.category}</div>
        <h2 className="event-title" id={kind + "-title"}>{event.title}</h2>
        <TimeDisplay clock={clock} />
        <Schedule event={event} />
        <span className="sr-only" role="status">{clock.doorsOpen ? "DOORS OPEN. " : ""}{clock.label}</span>
      </div>
      {credits && <Credits />}
    </section>
  );
}

export default function Countdown() {
  const { options, tokens, live } = useCountdown();
  const showTokens = options.event !== "live";
  const showLive = options.event !== "tokens";
  const art = options.background === "artwork";
  return (
    <main className="stage grid place-items-center" data-background={options.background} data-layout={options.layout} data-rounded={options.rounded} data-animations={options.animations} data-single={options.event !== "all"} style={{ "--scale": options.scale }}>
      <h1 className="sr-only">Fortnite event countdowns</h1>
      <div className="composition grid">
        {showTokens && <Banner kind="tokens" clock={tokens} art={art} credits={!showLive} />}
        {showLive && <Banner kind="live" clock={live} art={art} credits />}
      </div>
    </main>
  );
}
