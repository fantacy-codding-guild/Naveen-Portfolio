//src\components\Projects.tsx
const KEY_PROJECTS = [
  {
    name: "Multi-Tenant CRM Backend",
    stack: "Node.js · TypeScript · Prisma ORM · PostgreSQL",
    detail:
      "Designed the schema and API layer to isolate tenant data while sharing core infrastructure — cutting operational overhead versus a separate deployment per client.",
    accent: "signal" as const,
  },
  {
    name: "Inventory Management System",
    stack: "React.js · Node.js · PostgreSQL",
    detail:
      "Real-time stock tracking, order workflows, and reporting dashboards built for internal operations teams at Layerix.",
    accent: "signal" as const,
  },
  {
    name: "Support Ticket Tracking System",
    stack: "Next.js · TypeScript · PostgreSQL",
    detail:
      "End-to-end ticket lifecycle — intake, assignment, resolution, reporting — replacing a manual, email-based support process.",
    accent: "pulse" as const,
  },
  {
    name: "Visa Consultancy Production Website",
    stack: "React.js · Next.js · Node.js",
    detail:
      "SEO-optimized, conversion-focused site for a visa consultancy, built from information architecture through live deployment. Improved Core Web Vitals and organic visibility.",
    accent: "pulse" as const,
  },
];

const REPOS = [
  {
    name: "Library Management System",
    href: "https://github.com/fantacy-codding-guild/Library-Management-System",
  },
  {
    name: "Hotel Management System",
    href: "https://github.com/fantacy-codding-guild/HotelManagementSystem",
  },
  {
    name: "Java Chat Application",
    href: "https://github.com/fantacy-codding-guild/chat",
  },
  {
    name: "Agromart",
    href: "https://github.com/fantacy-codding-guild/agromart",
  },
  {
    name: "Simple Calculator",
    href: "https://github.com/fantacy-codding-guild/Simple-Calculator",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs text-pulse tracking-[0.2em] uppercase mb-4">
          04 · projects
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-14">
          Shipped and running in production.
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {KEY_PROJECTS.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-line bg-panel p-6 sm:p-7 hover:border-signal/40 transition-colors duration-300"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="font-display text-xl font-semibold">
                  {p.name}
                </h3>
                <span
                  className={`shrink-0 h-2 w-2 rounded-full mt-2 ${p.accent === "signal" ? "bg-signal" : "bg-pulse"
                    }`}
                />
              </div>
              <p className="font-mono text-xs text-text-faint mb-4">
                {p.stack}
              </p>
              <p className="text-sm text-text-muted leading-relaxed">
                {p.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-line">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <p className="font-mono text-xs text-text-faint uppercase tracking-wide">
              also on GitHub — personal builds
            </p>
            <a
              href="https://github.com/fantacy-codding-guild"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-signal hover:underline underline-offset-4"
            >
              view all repositories →
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            {REPOS.map((r) => (
              <a
                key={r.name}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-sm font-mono px-4 py-2 rounded-full border border-line text-text-muted hover:border-signal/50 hover:text-signal transition-colors duration-200"
              >
                {r.name}
                <span className="inline-block ml-1.5 group-hover:translate-x-0.5 transition-transform duration-200">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
