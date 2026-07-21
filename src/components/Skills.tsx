const CLUSTERS = [
  {
    node: "frontend",
    accent: "signal" as const,
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    node: "backend",
    accent: "signal" as const,
    items: ["Node.js", "REST APIs", "Prisma ORM", "Express"],
  },
  {
    node: "data",
    accent: "signal" as const,
    items: ["PostgreSQL", "MongoDB", "Prisma", "Schema design"],
  },
  {
    node: "growth",
    accent: "pulse" as const,
    items: ["Google Ads", "SEO", "Social Media", "Lead Generation"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs text-pulse tracking-[0.2em] uppercase mb-4">
          02 · stack
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-4">
          Four clusters, one network.
        </h2>
        <p className="text-text-muted max-w-xl mb-14">
          Each cluster is a node I operate in daily — the connections between
          them are the actual job.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLUSTERS.map((c, i) => (
            <div
              key={c.node}
              className="rounded-2xl border border-line bg-panel p-6 hover:border-signal/40 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 mb-5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    c.accent === "signal" ? "bg-signal" : "bg-pulse"
                  }`}
                />
                <span className="font-mono text-xs text-text-faint">
                  node.{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold mb-4 capitalize">
                {c.node}
              </h3>
              <ul className="space-y-2.5">
                {c.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-text-muted font-mono flex items-center gap-2"
                  >
                    <span className="text-text-faint">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
