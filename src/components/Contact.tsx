const CHANNELS = [
  {
    label: "LinkedIn",
    value: "j-naveenkumar",
    href: "https://www.linkedin.com/in/j-naveenkumar/",
  },
  {
    label: "GitHub",
    value: "fantacy-codding-guild",
    href: "https://github.com/fantacy-codding-guild",
  },
  {
    label: "Email",
    value: "jnaveenkumar40@gmail.com",
    href: "mailto:jnaveenkumar40@gmail.com",
  },
  {
    label: "Phone",
    value: "+91 93809 13366",
    href: "tel:+919380913366",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="rounded-3xl border border-line bg-panel p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 signal-grid opacity-60" aria-hidden="true" />
          <div className="relative">
            <p className="font-mono text-xs text-pulse tracking-[0.2em] uppercase mb-4">
              05 · connect
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight max-w-2xl mx-auto">
              Open to full-time Full-Stack or Backend roles — and anything
              that needs both a developer and a marketer.
            </h2>
            <p className="text-text-muted mt-5 max-w-md mx-auto">
              Based in Bengaluru. Send a request — I usually reply within a
              day.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
              {CHANNELS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 px-5 py-3 rounded-xl border border-line bg-ink hover:border-signal/50 transition-colors duration-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal node-pulse" />
                  <span className="text-left">
                    <span className="block font-mono text-[10px] text-text-faint uppercase tracking-wide">
                      {c.label}
                    </span>
                    <span className="block text-sm text-text group-hover:text-signal transition-colors duration-200">
                      {c.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
