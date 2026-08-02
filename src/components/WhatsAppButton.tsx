import { MessageCircle } from "lucide-react";

// Same number/message as Contact.tsx and Hero.tsx — keep these three in sync.
const WHATSAPP_NUMBER = "919380913366";
const WHATSAPP_MESSAGE =
  "Hi Naveen, I saw your portfolio and would like to discuss a project.";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        WHATSAPP_MESSAGE
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-signal text-ink shadow-lg hover:bg-signal/90 transition-colors duration-200"
    >
      <MessageCircle size={22} />
    </a>
  );
}

/*
  Usage — add to src/app/page.tsx:

  import WhatsAppButton from "@/components/WhatsAppButton";

  export default function Home() {
    return (
      <>
        <Nav />
        <main>...</main>
        <Footer />
        <WhatsAppButton />
      </>
    );
  }
*/
