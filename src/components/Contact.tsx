import { FaLinkedin, FaGithub, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
// or use Feather icons (more minimal) from 'react-icons/fi'
// import { FiLinkedin, FiGithub, FiMail, FiPhone } from "react-icons/fi";// +91 93809 13366, your latest message said +91 93899 13366. Using the
// verified one below; change it here if it's wrong.
const WHATSAPP_NUMBER = "919380913366";
const WHATSAPP_MESSAGE =
  "Hi Naveen, I saw your portfolio and would like to discuss a project.";

type Channel = {
  label: string;
  value: string;
  href: string;
  icon: React.ComponentType<{ size?: number }>;
};

const CHANNELS: Channel[] = [
  {
    label: "WhatsApp",
    value: "+91 93809 13366",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      WHATSAPP_MESSAGE
    )}`,
    icon: FaPhoneAlt,
  },
  {
    label: "Email",
    value: "jnaveenkumar40@gmail.com",
    href: "mailto:jnaveenkumar40@gmail.com",
    icon: FaEnvelope,
  },
  {
    label: "LinkedIn",
    value: "j-naveenkumar",
    href: "https://www.linkedin.com/in/j-naveenkumar/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "fantacy-codding-guild",
    href: "https://github.com/fantacy-codding-guild",
    icon: FaGithub,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="rounded-sm border border-line bg-panel p-10 sm:p-16 text-center relative">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-pulse mb-4">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight max-w-2xl mx-auto text-text">
            Open to full-time Full-Stack or Backend roles — and freelance
            work that needs both a developer and a marketer.
          </h2>
          <p className="text-text-muted mt-5 max-w-md mx-auto">
            Based in Bengaluru. Message me on WhatsApp for the fastest reply
            — usually within a day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  c.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="group flex items-center gap-3 px-5 py-3 rounded-sm border border-line bg-ink hover:border-signal/50 transition-colors duration-200"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-signal-dim text-signal">
                  <c.icon size={15} />
                </span>
                <span className="text-left">
                  <span className="block text-[10px] text-text-faint uppercase tracking-wide">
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
    </section>
  );
}
