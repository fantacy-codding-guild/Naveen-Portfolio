//src\components\Nav.tsx
"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "stack" },
  { href: "#experience", label: "log" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "connect" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-ink/85 backdrop-blur-md border-b border-line" : "bg-transparent"
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <a
          href="#top"
          className="font-mono text-sm text-signal flex items-center gap-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-signal node-pulse" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
          </span>
          naveen@layerix:~$
        </a>
        <ul className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wide text-text-muted">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-signal transition-colors duration-200"
              >
                ./{l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 text-xs font-mono border border-signal/40 text-signal px-3 py-1.5 rounded-full hover:bg-signal/10 transition-colors duration-200"
        >
          establish connection
        </a>
      </div>
    </nav>
  );
}
