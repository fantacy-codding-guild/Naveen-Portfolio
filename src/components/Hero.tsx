//src\components\Hero.tsx
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 signal-grid" aria-hidden="true" />

      {/* Node graph SVG */}
      <svg
        className="absolute inset-0 w-full h-full opacity-70"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="var(--line)" strokeWidth="1" fill="none">
          <path className="dash-travel" stroke="var(--signal)" strokeOpacity="0.5" d="M120,620 L340,480 L560,540 L780,360 L1020,420" />
          <path d="M340,480 L420,240" />
          <path d="M560,540 L640,700" />
          <path className="dash-travel" stroke="var(--pulse)" strokeOpacity="0.4" d="M780,360 L900,180" />
          <path d="M1020,420 L1120,560" />
        </g>
        <g>
          <circle cx="120" cy="620" r="4" fill="var(--signal)" className="node-pulse" />
          <circle cx="340" cy="480" r="3.5" fill="var(--text-faint)" />
          <circle cx="420" cy="240" r="3" fill="var(--text-faint)" />
          <circle cx="560" cy="540" r="4" fill="var(--pulse)" className="node-pulse" />
          <circle cx="640" cy="700" r="3" fill="var(--text-faint)" />
          <circle cx="780" cy="360" r="3.5" fill="var(--text-faint)" />
          <circle cx="900" cy="180" r="4" fill="var(--signal)" className="node-pulse" />
          <circle cx="1020" cy="420" r="3.5" fill="var(--text-faint)" />
          <circle cx="1120" cy="560" r="3" fill="var(--text-faint)" />
        </g>
      </svg>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 w-full grid md:grid-cols-[1.4fr_1fr] gap-14 items-center">
        <div className="reveal">
          <p className="font-mono text-xs text-signal tracking-[0.2em] uppercase mb-5">
            status: open to full-stack &amp; backend roles · Bengaluru, IN
          </p>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-glow">
            Naveen Kumar J
          </h1>
          <p className="font-display text-xl sm:text-2xl text-text-muted mt-4 leading-snug">
            Full-stack developer, wiring the{" "}
            <span className="text-signal">application layer</span> — and the{" "}
            <span className="text-pulse">go-to-market layer</span> — for a
            networking company.
          </p>
          <p className="text-text-muted mt-6 max-w-lg leading-relaxed">
            I build production-grade CRM platforms, inventory systems, and
            support ticketing tools end-to-end — schema, API, deployed UI —
            and turn ambiguous requirements into working software without
            heavy hand-holding. Currently open to full-time Full-Stack or
            Backend Developer roles.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-9">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-lg bg-signal text-ink font-medium text-sm hover:bg-signal/90 transition-colors duration-200"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg border border-line text-text text-sm hover:border-signal/50 hover:text-signal transition-colors duration-200"
            >
              Get in touch
            </a>
          </div>

          <div className="flex items-center gap-5 mt-10 font-mono text-xs text-text-faint">
            <span>uptime: MCA &apos;24–&apos;26</span>
            <span className="w-1 h-1 rounded-full bg-line" />
            <span>latency: &lt; 24h reply</span>
          </div>
        </div>

        <div className="reveal flex justify-center md:justify-end" style={{ animationDelay: "0.15s" }}>
          <div className="relative">
            <div className="absolute -inset-6 rounded-full border border-signal/20" />
            <div className="absolute -inset-12 rounded-full border border-line" />
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden ring-2 ring-signal/40 shadow-[0_0_60px_-10px_rgba(45,212,191,0.35)]">
              <Image
                src="https://media.licdn.com/dms/image/v2/D5603AQGiwBb4ZdzIlg/profile-displayphoto-crop_800_800/B56ZvPhe7PKMAM-/0/1768713220408?e=1785974400&v=beta&t=FHIGnQQC9X6ABJ7xRvQxJhR4cr3HZbQrLrUQJ1Qaboo"
                alt="Naveen Kumar J"
                fill
                sizes="256px"
                className="object-cover"
                priority
              />
            </div>
            <span className="absolute bottom-2 right-2 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full rounded-full bg-signal node-pulse" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-signal ring-4 ring-ink" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
