import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";

type LogEntry = {
  when: string;
  title: string;
  org: string;
  detail: string;
  icon: LucideIcon;
  current: boolean;
};

const LOG: LogEntry[] = [
  {
    when: "Feb 2026 — Present",
    title: "Assistant Manager, Application Dev & Digital Marketing",
    org: "Layerix Networking Experts Pvt Ltd · Hybrid",
    detail:
      "Built and maintain a multi-tenant CRM backend, an inventory management system, and a support ticket platform. Independently run Google Ads, social media management, blog content, and lead generation for the company.",
    icon: Briefcase,
    current: true,
  },
  {
    when: "Feb 2025 — Feb 2026",
    title: "Web Developer",
    org: "Global Visa Internationals",
    detail:
      "Built the production website end-to-end on React, Next.js, and Node.js. Separately ran digital marketing for the business — social media management, blog content, and SEO/conversion optimization from launch.",
    icon: Briefcase,
    current: false,
  },
  {
    when: "2024 — 2026",
    title: "MCA, Computer Science",
    org: "Global Institute of Management Sciences",
    detail:
      "Followed a BCA in Computer Application (2021–2024). Foundation for everything above.",
    icon: GraduationCap,
    current: false,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-pulse mb-4">
          Experience
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-14 text-text">
          Where I&apos;ve worked.
        </h2>

        <div className="relative">
          <div
            className="absolute left-[19px] top-2 bottom-2 w-px bg-line"
            aria-hidden="true"
          />
          <div className="space-y-12">
            {LOG.map((entry) => (
              <div key={entry.title} className="relative pl-14">
                <div
                  className={`absolute left-0 top-0 h-10 w-10 rounded-full border flex items-center justify-center ${
                    entry.current
                      ? "border-signal bg-signal text-ink"
                      : "border-line text-text-faint bg-panel"
                  }`}
                >
                  <entry.icon size={16} />
                </div>
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <span className="text-xs text-text-faint">{entry.when}</span>
                  {entry.current && (
                    <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full border border-pulse/40 text-pulse">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold text-text">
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
