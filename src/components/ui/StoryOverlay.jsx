import { useEffect, useState } from "react";
import { Sparkles, Play, Pause, ChevronDown } from "lucide-react";
import { storyData } from "../../data/storyData";

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function bandOpacity(p, fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd) {
  if (p < fadeInStart || p > fadeOutEnd) return 0;
  if (p < fadeInEnd) return clamp01((p - fadeInStart) / (fadeInEnd - fadeInStart));
  if (p > fadeOutStart) return clamp01(1 - (p - fadeOutStart) / (fadeOutEnd - fadeOutStart));
  return 1;
}

function formatCityTime(timezone) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

function seededRand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const FLOATING_EMOJI_LAYOUT = storyData.wrapped.littleThings.floatingEmojis.map(
  (src, i) => {
    const r1 = seededRand(i * 3 + 1);
    const r2 = seededRand(i * 3 + 2);
    const r3 = seededRand(i * 3 + 3);
    const r4 = seededRand(i * 5 + 7);
    const r5 = seededRand(i * 7 + 11);
    const r6 = seededRand(i * 11 + 13);

    const sizes = [
      "h-4 sm:h-5",
      "h-5 sm:h-7",
      "h-6 sm:h-8",
      "h-7 sm:h-9",
    ];

    return {
      src,
      left: `${4 + r1 * 90}%`,
      top: `${6 + r2 * 84}%`,
      size: sizes[i % sizes.length],
      dur: `${(6.5 + r3 * 6.5).toFixed(1)}s`,
      dx1: `${Math.round((r4 - 0.5) * 180)}px`,
      dy1: `${Math.round((r5 - 0.5) * 160)}px`,
      rot1: `${Math.round((r6 - 0.5) * 45)}deg`,
      dx2: `${Math.round((r6 - 0.5) * 200)}px`,
      dy2: `${Math.round((r4 - 0.5) * 180)}px`,
      rot2: `${Math.round((r5 - 0.5) * 50)}deg`,
      dx3: `${Math.round((r5 - 0.5) * 170)}px`,
      dy3: `${Math.round((r6 - 0.5) * 150)}px`,
      rot3: `${Math.round((r4 - 0.5) * 40)}deg`,
      delay: `${(-r3 * 7).toFixed(2)}s`,
    };
  }
);

export default function StoryOverlay({
  scrollProgress,
  activeTrackId,
  onToggleTrack,
  onSelectNote,
  onCelebrate,
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Elapsed time since startDate
  const startMs = new Date(storyData.couple.startDate).getTime();
  const elapsedMs = Math.max(0, now - startMs);
  const daysTogether = Math.floor(elapsedMs / (1000 * 60 * 60 * 24));
  const hoursTogether = Math.floor((elapsedMs / (1000 * 60 * 60)) % 24);
  const minsTogether = Math.floor((elapsedMs / (1000 * 60)) % 60);
  const secsTogether = Math.floor((elapsedMs / 1000) % 60);

  // Countdown to nextMeetupDate
  const meetupMs = new Date(storyData.couple.nextMeetupDate).getTime();
  const remainingMs = Math.max(0, meetupMs - now);
  const daysLeft = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
  const hoursLeft = Math.floor((remainingMs / (1000 * 60 * 60)) % 24);
  const minsLeft = Math.floor((remainingMs / (1000 * 60)) % 60);

  const p = scrollProgress;

  // Chapter opacities
  const ch1 = bandOpacity(p, 0, 0.02, 0.12, 0.17);
  const ch2 = bandOpacity(p, 0.16, 0.21, 0.36, 0.42);
  const ch3Beat1 = bandOpacity(p, 0.41, 0.44, 0.5, 0.53);
  const ch3Beat2 = bandOpacity(p, 0.51, 0.54, 0.59, 0.62);
  const ch3Beat3 = bandOpacity(p, 0.6, 0.63, 0.7, 0.73);
  const ch4 = bandOpacity(p, 0.72, 0.76, 0.87, 0.91);
  const ch5 = bandOpacity(p, 0.89, 0.93, 1.01, 1.05);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 h-dvh w-screen overflow-hidden select-none">
      {/* Subtle scroll progress thread on left edge */}
      <div className="fixed left-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 sm:flex">
        <div className="h-32 w-px bg-white/15 relative overflow-hidden">
          <div
            className="w-full bg-amber-300/80 transition-all duration-150"
            style={{ height: `${Math.round(p * 100)}%` }}
          />
        </div>
        <span className="text-[10px] tracking-[0.2em] text-amber-200/50">
          {Math.round(p * 100)}%
        </span>
      </div>

      {/* CHAPTER 1: The Hook & Live Connection (0% - 15%) */}
      <section
        style={{
          opacity: ch1,
          transform: `translateY(${(1 - ch1) * 18}px)`,
        }}
        className="absolute inset-0 flex flex-col items-center justify-between px-5 py-8 text-center transition-transform duration-300 sm:px-6 sm:py-12"
      >
        <div className="mt-2 sm:mt-4">
          <p className="text-[10px] tracking-[0.35em] uppercase text-amber-200/75 sm:text-xs">
            {storyData.couple.partnerA} &amp; {storyData.couple.partnerB}
          </p>
          <h1 className="font-serif-editorial mt-2 text-3xl font-light tracking-wide text-amber-50 sm:mt-3 sm:text-6xl md:text-7xl">
            {storyData.title}
          </h1>
          {storyData.subtitle && (
            <p className="font-handwritten mt-1.5 text-xl text-amber-200/80 sm:mt-2 sm:text-2xl">
              {storyData.subtitle}
            </p>
          )}
        </div>

        <div className="mb-14 flex flex-col items-center gap-3.5 sm:mb-8 sm:gap-5">
          {/* Live ticking counter */}
          <div className="flex items-baseline gap-4 text-amber-50/95 sm:gap-6">
            <div>
              <span className="font-serif-editorial text-3xl sm:text-5xl">
                {daysTogether}
              </span>
              <span className="ml-1.5 text-[11px] tracking-[0.2em] uppercase text-amber-200/70">
                Days
              </span>
            </div>
            <span className="text-amber-300/40">•</span>
            <div>
              <span className="font-serif-editorial text-2xl sm:text-4xl">
                {String(hoursTogether).padStart(2, "0")}:
                {String(minsTogether).padStart(2, "0")}:
                {String(secsTogether).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Real-time clocks & distance */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs tracking-[0.18em] uppercase text-slate-200/80 sm:gap-6">
            <span>
              {storyData.locations.cityA.name} ·{" "}
              <strong className="font-medium text-amber-200">
                {formatCityTime(storyData.locations.cityA.timezone)}
              </strong>
            </span>
            <span className="text-amber-300/60">
              — {storyData.locations.distanceKm} —
            </span>
            <span>
              {storyData.locations.cityB.name} ·{" "}
              <strong className="font-medium text-amber-200">
                {formatCityTime(storyData.locations.cityB.timezone)}
              </strong>
            </span>
          </div>

          <div className="animate-pulse-slow mt-2 flex flex-col items-center gap-1 text-[10px] tracking-[0.3em] uppercase text-amber-200/60">
            <span>Scroll to enter orbit</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </div>
        </div>
      </section>

      {/* CHAPTER 2: Floating 3D Memory Orbit (15% - 40%) */}
      <section
        style={{
          opacity: ch2,
          transform: `translateY(${(1 - ch2) * 16}px)`,
        }}
        className="absolute inset-x-0 top-10 flex flex-col items-center px-6 text-center"
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-amber-300/75">
          Chapter II · Memory Orbit
        </p>
        <h2 className="font-serif-editorial mt-2 text-3xl font-light italic text-white sm:text-5xl">
          Moments suspended in time
        </h2>
      </section>

      {/* CHAPTER 3: "Us Wrapped" (40% - 70%) */}
      {/* Stat Beat 1: Kinetic Numbers */}
      <section
        style={{
          opacity: ch3Beat1,
          transform: `translateY(${(1 - ch3Beat1) * 20}px)`,
        }}
        className="absolute inset-x-0 top-12 flex flex-col items-center px-6 text-center"
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-indigo-200/75">
          {storyData.wrapped.headline}
        </p>
        <div className="mt-4 flex flex-col items-center gap-6 sm:flex-row sm:gap-14">
          {storyData.wrapped.stats.map((stat) => (
            <div key={stat.id} className="max-w-xs">
              <div className="font-serif-editorial text-5xl font-light text-amber-200 sm:text-7xl">
                {stat.id === "stat-days" ? daysTogether : stat.value}
              </div>
              <div className="mt-1 text-xs tracking-[0.24em] uppercase text-white/90">
                {stat.unit}
              </div>
              <p className="mt-1 text-xs text-indigo-200/70">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stat Beat 2: Our Soundtrack */}
      <section
        style={{
          opacity: ch3Beat2,
          pointerEvents: ch3Beat2 > 0.3 ? "auto" : "none",
          transform: `translateY(${(1 - ch3Beat2) * 20}px)`,
        }}
        className="absolute inset-x-0 bottom-16 flex flex-col items-center px-6 text-center sm:bottom-14"
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-pink-200/80">
          Our Soundtrack
        </p>
        <h3 className="font-serif-editorial mt-1 text-2xl font-light text-white sm:text-4xl">
          Him &amp; Her
        </h3>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {storyData.wrapped.soundtrack.map((track) => {
            const isPlaying = activeTrackId === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onToggleTrack(track)}
                className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs transition-all cursor-pointer backdrop-blur-md ${
                  isPlaying
                    ? "border-pink-300/70 bg-pink-500/25 text-white shadow-lg shadow-pink-500/20"
                    : "border-white/15 bg-black/30 text-slate-200 hover:border-amber-200/40 hover:text-white"
                }`}
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5 text-pink-200" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-amber-200" />
                )}
                <span className="font-medium">{track.title}</span>
                <span className="text-[10px] opacity-60">
                  {track.durationLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Stat Beat 3: The Little Things (Messages & Floating Emojis) */}
      <section
        style={{
          opacity: ch3Beat3,
          transform: `translateY(${(1 - ch3Beat3) * 24}px)`,
        }}
        className="absolute inset-0 flex flex-col items-center justify-start px-4 pt-12 text-center sm:px-6"
      >
        <p className="relative z-10 text-[11px] tracking-[0.3em] uppercase text-amber-200/75">
          The Little Things
        </p>

        {/* Total Messages Sent */}
        <div className="relative z-10 mt-3">
          <div className="font-serif-editorial text-5xl font-light text-amber-200 sm:text-7xl">
            {storyData.wrapped.littleThings.totalMessages}
          </div>
          <div className="mt-1 text-xs tracking-[0.24em] uppercase text-white/90">
            Total Messages Sent
          </div>
        </div>

        {/* Individually Floating Emojis from emoji.png */}
        {ch3Beat3 > 0.02 && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {FLOATING_EMOJI_LAYOUT.map((cfg, idx) => (
              <img
                key={idx}
                src={cfg.src}
                alt=""
                aria-hidden="true"
                className={`animate-float-drift absolute object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)] ${cfg.size}`}
                style={{
                  left: cfg.left,
                  top: cfg.top,
                  opacity: 0.78 * ch3Beat3,
                  "--dur": cfg.dur,
                  "--dx1": cfg.dx1,
                  "--dy1": cfg.dy1,
                  "--rot1": cfg.rot1,
                  "--dx2": cfg.dx2,
                  "--dy2": cfg.dy2,
                  "--rot2": cfg.rot2,
                  "--dx3": cfg.dx3,
                  "--dy3": cfg.dy3,
                  "--rot3": cfg.rot3,
                  animationDelay: cfg.delay,
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* CHAPTER 4: Whispered Notes ("Open When...") (70% - 90%) */}
      <section
        style={{
          opacity: ch4,
          transform: `translateY(${(1 - ch4) * 16}px)`,
        }}
        className="absolute inset-x-0 top-12 flex flex-col items-center px-6 text-center"
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-amber-300/80">
          Chapter IV · Whispered Notes
        </p>
        <h2 className="font-serif-editorial mt-2 text-3xl font-light text-white sm:text-5xl">
          Open when the miles feel loud
        </h2>
        <p className="mt-1.5 text-xs text-amber-100/65">
          Click the glowing lantern
        </p>
      </section>

      {/* CHAPTER 5: The Horizon & Next Meetup (90% - 100%) */}
      <section
        style={{
          opacity: ch5,
          pointerEvents: ch5 > 0.3 ? "auto" : "none",
          transform: `translateY(${(1 - ch5) * 18}px)`,
        }}
        className="absolute inset-0 flex flex-col items-center justify-between px-6 py-12 text-center"
      >
        <div className="mt-4">
          <p className="text-[11px] tracking-[0.32em] uppercase text-amber-300/85">
            Next Horizon
          </p>
          <h2 className="font-serif-editorial mt-2 text-4xl font-light text-white sm:text-6xl">
            {daysLeft} Days, {hoursLeft}h {minsLeft}m
          </h2>
          <p className="font-handwritten mt-2 text-2xl text-amber-200/90">
            {storyData.couple.nextMeetupLabel}
          </p>
        </div>

        <div className="mb-16 flex items-center justify-center sm:mb-10">
          <button
            type="button"
            onClick={onCelebrate}
            className="flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-500/25 px-6 py-2.5 text-xs tracking-[0.18em] uppercase text-amber-100 backdrop-blur-md transition hover:bg-amber-500/40 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Release Lanterns
          </button>
        </div>
      </section>
    </div>
  );
}
