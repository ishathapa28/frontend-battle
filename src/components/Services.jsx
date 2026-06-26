import { useEffect, useRef } from "react";

const services = [
  {
    eyebrow: "Enterprise Module",
    title: "Secure AI Agents",
    text: "Deploy autonomous agents with access control, encryption, audit trails, and privacy-first execution.",
    icon: "/assets/icons/cube-16-solid.svg",
  },
  {
    eyebrow: "Automation Core",
    title: "Workflow Engine",
    text: "Connect triggers, decisions, APIs, and outputs into production-ready automation pipelines.",
    icon: "/assets/icons/link.svg",
  },
  {
    eyebrow: "Data Layer",
    title: "Data Intelligence",
    text: "Clean messy records, structure knowledge, vectorize documents, and surface useful patterns fast.",
    icon: "/assets/icons/chart-pie.svg",
  },
  {
    eyebrow: "Scale Layer",
    title: "Cloud Scale",
    text: "Run millions of agent actions with low latency, resilient queues, and real-time monitoring.",
    icon: "/assets/icons/cog-8-tooth.svg",
  },
];

const metrics = [
  ["4800000", "4.8M", "Tasks Executed"],
  ["42", "42ms", "Avg Response"],
  ["99", "99.98%", "Accuracy"],
  ["12", "12x", "Faster Ops"],
];

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const counters = section.querySelectorAll("[data-count]");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        counters.forEach((node) => {
          const end = Number(node.dataset.count);
          const finalText = node.dataset.final;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / 450, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(end * eased);

            if (finalText.includes("M")) {
              node.textContent = `${(value / 1000000).toFixed(1)}M`;
            } else if (finalText.includes("%")) {
              node.textContent = `${Math.min(99.98, value + 0.98).toFixed(2)}%`;
            } else if (finalText.includes("ms")) {
              node.textContent = `${value}ms`;
            } else {
              node.textContent = `${value}x`;
            }

            if (progress < 1) requestAnimationFrame(tick);
            else node.textContent = finalText;
          }

          requestAnimationFrame(tick);
        });

        io.disconnect();
      },
      { threshold: 0.25 }
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="ai-strategy"
      ref={sectionRef}
      className="services-premium relative isolate overflow-hidden bg-[#172B36] px-5 py-24 text-[#F1F6F4] md:py-32"
      aria-labelledby="services-heading"
    >
      <div className="services-noise" aria-hidden="true" />
      <div className="services-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#FFC801]">
            Enterprise AI
          </p>

          <h2
            id="services-heading"
            className="mt-5 font-mono text-4xl font-black leading-[0.95] tracking-[-0.08em] sm:text-5xl md:text-7xl"
          >
            Infrastructure built for autonomous intelligence.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#D9E8E2]/78 md:text-base">
            NeuroForge AI turns scattered data, custom agents, and business logic
            into one secure automation layer for modern teams.
          </p>
        </header>

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="service-card group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-1 hover:border-[#FFC801]/50"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/70 to-transparent opacity-0 transition duration-200 group-hover:opacity-100" />

              <div className="mb-12 flex items-center justify-between">
                <span className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D9E8E2]/70">
                  {service.eyebrow}
                </span>

                <span className="service-status rounded-full border border-[#FFC801]/25 bg-[#FFC801]/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#FFC801]">
                  ONLINE
                </span>
              </div>

              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFC801] shadow-[0_0_42px_rgba(255,200,1,.18)] transition duration-200 group-hover:rotate-6 group-hover:scale-105">
                <img
                  src={service.icon}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8"
                />
              </div>

              <h3 className="font-mono text-2xl font-black tracking-[-0.04em]">
                {service.title}
              </h3>

              <p className="mt-4 min-h-24 text-sm leading-7 text-[#D9E8E2]/72">
                {service.text}
              </p>

              <footer className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D9E8E2]/55">
                  Status
                </span>
                <span className="h-2 w-2 rounded-full bg-[#FFC801] shadow-[0_0_18px_rgba(255,200,1,.85)]" />
              </footer>
            </article>
          ))}
        </div>

        <aside
          className="mt-16 rounded-[2rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl md:p-8"
          aria-label="Platform impact statistics"
        >
          <div className="grid gap-4 md:grid-cols-[1.2fr_2fr_auto] md:items-center">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#FFC801]">
                Statistics
              </p>
              <h3 className="mt-3 font-mono text-3xl font-black tracking-[-0.06em] md:text-4xl">
                Quantifiable intelligence.
              </h3>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map(([count, final, label]) => (
                <article
                  key={label}
                  className="rounded-2xl border border-white/10 bg-[#0d222a]/70 p-4"
                >
                  <p
                    data-count={count}
                    data-final={final}
                    className="font-mono text-3xl font-black text-[#FFC801]"
                  >
                    0
                  </p>
                  <p className="mt-1 text-xs text-[#D9E8E2]/65">{label}</p>
                </article>
              ))}
            </div>

            <a
              href="#case-studies"
              className="inline-flex items-center justify-center rounded-full bg-[#FFC801] px-6 py-4 font-bold text-[#172B36] transition duration-200 hover:-translate-y-0.5 hover:bg-[#FF9932]"
            >
              View Report
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}