import { useEffect, useState } from "react";
import { navItems } from "../data/siteContent";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-[#172B36]/82 backdrop-blur-xl border-b border-white/10" : "bg-transparent"}`}>
      <nav className="container flex h-20 items-center justify-between" aria-label="Main navigation">
        <a href="#" className="flex items-center gap-3 font-bold">
          <span className="grid h-8 w-8 place-items-center bg-white text-black">⚡</span>
          <span>NeuroForge AI</span>
        </a>

        <button
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="group grid h-11 w-11 place-items-center border border-white/20"
        >
          <span className="relative h-4 w-6">
            <span className={`absolute left-0 top-1 h-px w-6 bg-white transition ${open ? "translate-y-1.5 rotate-45" : "group-hover:translate-x-1"}`} />
            <span className={`absolute left-0 bottom-1 h-px w-6 bg-white transition ${open ? "-translate-y-1.5 -rotate-45" : "group-hover:-translate-x-1"}`} />
          </span>
        </button>
      </nav>

      <aside className={`fixed right-0 top-0 h-screen w-full bg-[#172B36]/95 backdrop-blur-xl transition duration-300 ${open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"}`}>
        <div className="container flex h-full flex-col justify-center gap-8">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setOpen(false)} className="font-[var(--font-heading)] text-4xl hover:text-[var(--color-forsythia)]">
              {item}
            </a>
          ))}
        </div>
      </aside>
    </header>
  );
}