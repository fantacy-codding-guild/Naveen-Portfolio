import {
  Briefcase,
  MapPin,
  GraduationCap,
  Languages,
  LayoutGrid,
  Award,
} from "lucide-react";

const FACTS = [
  { icon: Briefcase, label: "Role", value: "App Dev & Digital Marketing" },
  { icon: LayoutGrid, label: "Company", value: "Layerix Networking Experts" },
  { icon: MapPin, label: "Based in", value: "Bengaluru, Karnataka" },
  {
    icon: GraduationCap,
    label: "Education",
    value: "MCA, Global Institute of Mgmt Sciences (2024–26)",
  },
  {
    icon: GraduationCap,
    label: "Prior degree",
    value: "BCA, Vijayanagara Sri Krishnadevaraya University",
  },
  { icon: Languages, label: "Languages", value: "English · Kannada · Hindi · Telugu" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[1fr_1fr] gap-14">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-pulse mb-4">
              About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-6 text-text">
              I sit between the codebase and the campaign calendar.
            </h2>
            <div className="space-y-4 text-text-muted leading-relaxed">
              <p>
                At Layerix — a Bengaluru-based enterprise networking and IT
                infrastructure company — I&apos;m the one-person bridge
                between the internal software the business runs on and the
                marketing that brings clients to it.
              </p>
              <p>
                On the build side: a multi-tenant CRM backend, an inventory
                management system, and a support ticket tracking platform,
                all on React, Next.js, Node.js, TypeScript, PostgreSQL with
                Prisma, and MongoDB where it fits. On the growth side: Google
                Ads, social media management, and blog content — I run both
                halves of the pipe, no separate marketing team involved.
              </p>
              <p>
                Before Layerix, I held the same dual role at Global Visa
                Internationals: I built their production website from
                scratch on React, Next.js and Node.js, and separately owned
                their digital marketing — social media management, blog
                content, and SEO — from day one.
              </p>
            </div>
          </div>

          <div className="rounded-sm border border-line bg-panel p-6 sm:p-8 self-start">
            <p className="text-xs uppercase tracking-[0.18em] text-text-faint mb-6">
              At a glance
            </p>
            <dl className="space-y-5">
              {FACTS.map((f) => (
                <div
                  key={f.label}
                  className="flex items-start gap-4 pb-4 border-b border-line last:border-0 last:pb-0"
                >
                  <f.icon size={16} className="text-pulse mt-0.5 shrink-0" />
                  <div className="flex-1 flex items-baseline justify-between gap-4">
                    <dt className="text-xs text-text-faint uppercase tracking-wide whitespace-nowrap">
                      {f.label}
                    </dt>
                    <dd className="text-sm text-text text-right">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-14">
          <div className="rounded-sm border border-line bg-panel p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-text-faint mb-4">
              Domains
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "CRM Development",
                "Inventory Systems",
                "Support Ticketing",
                "SaaS Applications",
                "Digital Marketing",
                "SEO & Conversion",
              ].map((d) => (
                <span
                  key={d}
                  className="text-xs px-3 py-1.5 rounded-full border border-signal/25 text-signal"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-sm border border-line bg-panel p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-text-faint mb-4 flex items-center gap-2">
              <Award size={13} className="text-pulse" /> Certifications
            </p>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>Full-Stack Development Bootcamp</li>
              <li>Java Programming Language</li>
              <li>C++ &amp; Java Crash Course</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
