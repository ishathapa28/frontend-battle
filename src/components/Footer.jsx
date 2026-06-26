export default function Footer() {
  return (
    <footer className="section-dark relative overflow-hidden px-5 pt-20 text-[#F1F6F4]">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 border-t border-white/10 pt-12 md:grid-cols-4">
        <div>
          <h2 className="font-mono text-3xl font-black">NeuroForge AI</h2>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#D9E8E2]/65">
            Enterprise AI automation infrastructure for secure agents, workflows,
            and data intelligence.
          </p>
        </div>

        {[
          ["Quick Links", "Home", "Pricing", "Projects", "Articles"],
          ["Company", "About Us", "Contact Us", "Book A Call", "More Templates"],
          ["Policies", "Terms & Conditions", "Privacy Policy", "LinkedIn", "YouTube"],
        ].map(([head, ...links]) => (
          <nav key={head} aria-label={head}>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-[#FFC801]">
              {head}
            </p>
            <ul className="mt-6 space-y-4">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-[#D9E8E2]/75 transition hover:text-[#FFC801]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none mt-12 select-none text-center font-mono text-[18vw] font-black leading-none tracking-[-0.16em] text-white/[0.08] md:mt-16"
      >
        neuroforge
      </p>

      <p className="relative z-10 pb-6 text-center text-xs text-[#D9E8E2]/60">
        ©2026 NeuroForge AI. All rights reserved.
      </p>
    </footer>
  );
}