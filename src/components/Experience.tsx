const LOG = [
  {
    hop: "03",
    when: "Feb 2026 — present",
    title: "Assistant Manager, Application Dev & Digital Marketing",
    org: "Layerix Networking Experts Pvt Ltd · Hybrid",
    detail:
      "Built and maintain a multi-tenant CRM backend, an inventory management system, and a support ticket platform. Independently run Google Ads, social media, and lead generation for the company.",
    status: "connected",
  },
  {
    hop: "02",
    when: "Feb 2025 — Feb 2026",
    title: "Web Developer",
    org: "Global Visa Internationals",
    detail:
      "Built the production website end-to-end on React, Next.js, and Node.js. Owned SEO and conversion optimization from launch.",
    status: "closed",
  },
  {
    hop: "01",
    when: "2024 — 2026",
    title: "MCA, Computer Science",
    org: "—",
    detail:
      "Followed a BCA in Computer Application (2024–2026). Foundation for everything above.",
    status: "closed",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs text-pulse tracking-[0.2em] uppercase mb-4">
          03 · log
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-14">
          Connection history.
        </h2>

        <div className="relative">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-line" aria-hidden="true" />
          <div className="space-y-12">
            {LOG.map((entry) => (
              <div key={entry.hop} className="relative pl-12">
                <div
                  className={`absolute left-0 top-1 h-8 w-8 rounded-full border flex items-center justify-center font-mono text-[10px] ${entry.status === "connected"
                      ? "border-signal text-signal bg-signal-dim"
                      : "border-line text-text-faint bg-panel"
                    }`}
                >
                  {entry.hop}
                </div>
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <span className="font-mono text-xs text-text-faint">
                    {entry.when}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full border ${entry.status === "connected"
                        ? "border-signal/40 text-signal"
                        : "border-line text-text-faint"
                      }`}
                  >
                    {entry.status}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold">
                  {entry.title}
                </h3>
                <p className="text-sm text-text-muted mb-2">{entry.org}</p>
                <p className="text-text-muted leading-relaxed max-w-2xl">
                  {entry.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
