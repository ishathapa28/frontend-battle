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

    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-[100] w-full transition-all duration-300 ${
          scrolled || open
            ? "border-b border-white/10 bg-[#172B36]/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav
          className="container flex h-16 items-center justify-between"
          aria-label="Main navigation"
        >
          <a href="#" className="flex items-center gap-3 font-bold">
            <span className="grid h-9 w-9 place-items-center bg-white text-[#FF9932]">
              ⚡
            </span>
            <span>NeuroForge AI</span>
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="group relative z-[120] grid h-12 w-12 place-items-center border border-white/20 bg-white/[0.03]"
          >
            <span className="relative h-4 w-6">
              <span
                className={`absolute left-0 top-1 h-px w-6 bg-white transition duration-300 ${
                  open ? "translate-y-1.5 rotate-45" : "group-hover:translate-x-1"
                }`}
              />
              <span
                className={`absolute left-0 bottom-1 h-px w-6 bg-white transition duration-300 ${
                  open ? "-translate-y-1.5 -rotate-45" : "group-hover:-translate-x-1"
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      <aside
        className={`fixed inset-0 z-[90] overflow-y-auto bg-[#172B36]/96 backdrop-blur-2xl transition duration-300 ${
          open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="container flex min-h-screen flex-col justify-center py-24">
          <p className="mb-8 font-mono text-xs font-bold uppercase tracking-[0.32em] text-[#FFC801]">
            Navigation
          </p>

          <div className="grid gap-4">
            {navItems.map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-white/10 py-4 font-mono text-3xl font-black tracking-[-0.06em] transition hover:text-[#FFC801] sm:text-5xl"
              >
                <span>{item}</span>
                <span className="text-sm text-[#FFC801]">0{index + 1}</span>
              </a>
            ))}
          </div>

          <div className="mt-12 grid gap-4 text-sm text-[#D9E8E2]/70 sm:grid-cols-3">
            <p>Enterprise AI Automation</p>
            <p>Secure workflow intelligence</p>
            <p>Built for Frontend Battle</p>
          </div>
        </div>
      </aside>
    </>
  );
}