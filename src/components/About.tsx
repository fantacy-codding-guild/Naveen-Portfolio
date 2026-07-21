const FACTS = [
  { label: "role", value: "App Dev & Digital Marketing" },
  { label: "company", value: "Layerix Networking Experts" },
  { label: "based in", value: "Bengaluru, Karnataka" },
  {
    label: "education",
    value: "MCA, Global Institute of Mgmt Sciences (2024–26)",
  },
  {
    label: "prior degree",
    value: "BCA, Vijayanagara Sri Krishnadevaraya University",
  },
  { label: "languages", value: "English · Kannada · Hindi · Telugu" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[1fr_1fr] gap-14">
          <div>
            <p className="font-mono text-xs text-pulse tracking-[0.2em] uppercase mb-4">
              01 · about
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-6">
              I sit between the codebase and the campaign dashboard.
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
                Prisma, and MongoDB where it fits.
              </p>
              <p>
                On the growth side: Google Ads, social media, and lead
                generation — no separate team, just me routing both halves
                of the same pipe.
              </p>
              <p>
                Before Layerix, I built the production website for Global
                Visa Internationals from scratch on React/Next.js/Node.js,
                with SEO and conversion work baked in from day one.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8 self-start">
            <p className="font-mono text-xs text-text-faint mb-6">
              // quick facts
            </p>
            <dl className="space-y-5">
              {FACTS.map((f) => (
                <div
                  key={f.label}
                  className="flex items-baseline justify-between gap-4 pb-4 border-b border-line last:border-0 last:pb-0"
                >
                  <dt className="font-mono text-xs text-text-faint uppercase tracking-wide whitespace-nowrap">
                    {f.label}
                  </dt>
                  <dd className="text-sm text-text text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-14">
          <div className="rounded-2xl border border-line bg-panel p-6">
            <p className="font-mono text-xs text-text-faint mb-4">
              // domains
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "CRM Development",
                "Inventory Systems",
                "Support Ticketing",
                "SaaS Applications",
                "SEO & Conversion",
              ].map((d) => (
                <span
                  key={d}
                  className="text-xs font-mono px-3 py-1.5 rounded-full border border-signal/30 text-signal"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <p className="font-mono text-xs text-text-faint mb-4">
              // certifications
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
