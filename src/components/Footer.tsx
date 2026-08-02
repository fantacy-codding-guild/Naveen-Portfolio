//src\components\Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-text-faint">
        <span>© {new Date().getFullYear()} Naveen Kumar J · Bengaluru</span>
        <span>signal steady · reply within 24h</span>
      </div>
    </footer>
  );
}
