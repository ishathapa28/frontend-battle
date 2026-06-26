const cards = [
  {
    title: "System Load",
    value: "98.7%",
    text: "Active neural processing",
    sub: ["79% Cache", "4M Uptime"],
  },
  {
    title: "SLA Response",
    value: "99.99%",
    text: "Global uptime monitoring",
    sub: ["70% SLA", "42ms Edge"],
  },
  {
    title: "Token Usage",
    value: "8.4M",
    text: "Monthly volume throughput",
    sub: ["104 Queries", "79 Nodes"],
  },
];

export default function PerformanceDashboard() {
  return (
    <section
      id="performance"
      className="dashboard-section relative isolate overflow-hidden px-5 py-24 text-[#F1F6F4] md:py-32"
      aria-labelledby="performance-heading"
    >
      <div className="dashboard-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#FFC801]">
            Product Statistics
          </p>

          <h2
            id="performance-heading"
            className="mt-5 font-mono text-4xl font-black leading-[0.95] tracking-[-0.08em] sm:text-5xl md:text-7xl"
          >
            Optimized for performance.
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#D9E8E2]/78 md:text-base">
            Monitor every neural pulse in real time. NeuroForge AI gives deep
            telemetry into agent accuracy, server latency, token efficiency, and
            workflow health.
          </p>
        </header>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="dashboard-card relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="mb-8 flex items-start justify-between">
                <div>
                  <p className="font-mono text-xl font-black">{card.title}</p>
                  <p className="mt-2 text-sm text-[#D9E8E2]/65">{card.text}</p>
                </div>

                <span className="rounded-xl bg-[#FFC801] px-3 py-2 font-mono text-xs font-black text-[#172B36]">
                  AI
                </span>
              </div>

              <div className="mx-auto grid h-48 w-48 place-items-center rounded-full bg-[conic-gradient(#FFC801_0_78%,rgba(241,246,244,.1)_78%_100%)] p-4 shadow-[0_0_70px_rgba(255,200,1,.12)]">
                <div className="grid h-full w-full place-items-center rounded-full bg-[#172B36]">
                  <p className="font-mono text-5xl font-black text-[#F1F6F4]">
                    {index === 0 ? "12" : index === 1 ? "70" : "264"}
                  </p>
                </div>
              </div>

              <p className="mt-8 font-mono text-4xl font-black text-[#FFC801]">
                {card.value}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {card.sub.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-[#0d222a]/75 p-4"
                  >
                    <p className="font-mono text-xs text-[#D9E8E2]/70">{item}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <article className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#FFC801]">
                Growth Vector
              </p>
              <h3 className="mt-4 font-mono text-6xl font-black text-[#F1F6F4]">
                82%
              </h3>
              <p className="mt-2 text-sm text-[#D9E8E2]/65">
                Efficiency gains over 30 days.
              </p>
            </div>

            <div className="growth-chart relative h-40 flex-1 rounded-2xl border border-white/10 bg-[#0d222a]/80">
              <svg viewBox="0 0 700 180" className="h-full w-full" aria-hidden="true">
                <path
                  d="M20 135 C100 130,120 70,190 95 S300 155,390 88 S515 40,680 82"
                  fill="none"
                  stroke="#FFC801"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-[#FFC801] px-6 py-4 font-bold text-[#172B36] transition duration-200 hover:-translate-y-0.5 hover:bg-[#FF9932]"
            >
              Request Demo
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}