import { Code2, Server, Database, Megaphone, type LucideIcon } from "lucide-react";

type Cluster = {
  node: string;
  icon: LucideIcon;
  items: string[];
};

const CLUSTERS: Cluster[] = [
  {
    node: "Frontend",
    icon: Code2,
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    node: "Backend",
    icon: Server,
    items: ["Node.js", "REST APIs", "Prisma ORM", "Express"],
  },
  {
    node: "Data",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Prisma", "Schema design"],
  },
  {
    node: "Marketing",
    icon: Megaphone,
    items: ["Google Ads", "SEO", "Social Media Mgmt", "Blog Content"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-pulse mb-4">
          Expertise
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-4 text-text">
          What I bring to the table.
        </h2>
        <p className="text-text-muted max-w-xl mb-14">
          Four disciplines I work in daily — the overlap between them is
          usually where the actual value gets created.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLUSTERS.map((c) => (
            <div
              key={c.node}
              className="rounded-sm border border-line bg-panel p-6 hover:border-signal/40 transition-colors duration-300"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-signal-dim text-signal">
                  <c.icon size={17} />
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold mb-4 text-text">
                {c.node}
              </h3>
              <ul className="space-y-2.5">
                {c.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-text-muted flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-pulse shrink-0" />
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
