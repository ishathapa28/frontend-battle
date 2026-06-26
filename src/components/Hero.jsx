const workflowSteps = [
  ["Input", "Collect messy data", "/assets/icons/link.svg"],
  ["Reason", "AI agent cleans records", "/assets/icons/cog-8-tooth.svg"],
  ["Analyze", "Detect live patterns", "/assets/icons/chart-pie.svg"],
  ["Deploy", "Trigger business action", "/assets/icons/arrow-trending-up.svg"],
];

const stats = [
  ["42ms", "Avg latency"],
  ["12x", "Faster ops"],
  ["99.9%", "Uptime"],
];

function Hero() {
  return (
    <section className="hero-grid relative isolate overflow-hidden px-5 pt-28 pb-16 text-[#F1F6F4] md:pt-32 md:pb-20">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-wordmark" aria-hidden="true">NeuroForge</div>
      <div className="hero-orb hero-orb-primary" aria-hidden="true" />
      <div className="hero-orb hero-orb-secondary" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="hero-enter">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FFC801]/35 bg-white/[0.06] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FFC801] backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#FFC801] shadow-[0_0_16px_rgba(255,200,1,.9)]" />
            Enterprise AI Automation Platform
          </p>

          <h1 className="max-w-6xl font-mono text-[3.1rem] font-black leading-[0.88] tracking-[-0.1em] sm:text-7xl md:text-8xl xl:text-[5.8rem]">
            Power your future with{" "}
            <span className="hero-highlight">AI workflows</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#D9E8E2]/85 md:text-lg">
            NeuroForge AI deploys custom enterprise agents and automates complex workflows.
            Scale intelligence with secure, next-gen data automation.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#workflow-builder" className="hero-cta group">
              Build A Workflow
              <img src="/assets/icons/chevron-right.svg" alt="" aria-hidden="true" className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
            </a>

            <a href="#ai-strategy" className="inline-flex items-center justify-center rounded-full border border-[#F1F6F4]/18 bg-white/[0.055] px-7 py-4 font-semibold text-[#F1F6F4] backdrop-blur transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#FFC801]/70 hover:text-[#FFC801]">
              Explore System
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
            {stats.map(([value, label]) => (
              <article key={label} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur">
                <p className="font-mono text-xl font-black text-[#FFC801] sm:text-2xl">{value}</p>
                <p className="mt-1 text-[11px] text-[#D9E8E2]/75 sm:text-xs">{label}</p>
              </article>
            ))}
          </div>
        </article>

        <article className="hero-panel-wrap relative mt-10 lg:mt-0" aria-label="Live automation workflow preview">
          <div className="hero-panel-glow" aria-hidden="true" />

          <div className="hero-floating-metric">
            <p className="font-mono text-3xl font-black text-[#FFC801]">4.8M</p>
            <p className="text-xs text-[#D9E8E2]/75">Tasks Executed</p>
          </div>

          <div className="hero-panel relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-3 shadow-[0_30px_120px_rgba(0,0,0,.35)] backdrop-blur-xl sm:p-4">
            <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-[#FFC801]/35 via-transparent to-[#D9E8E2]/10 opacity-80" />

            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0d222a]/95 p-5">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(241,246,244,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(241,246,244,0.045)_1px,transparent_1px)] bg-[size:34px_34px]" />

              <div className="relative mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#FFC801]">Neural Flow</p>
                  <h2 className="mt-2 font-mono text-xl font-black text-[#F1F6F4]">Automation Console</h2>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC801]/35 bg-[#FFC801]/10 px-3 py-1.5 font-mono text-[11px] font-bold text-[#FFC801]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFC801]" />
                  LIVE
                </span>
              </div>

              <div className="relative space-y-4">
                <svg className="hero-flow-svg" viewBox="0 0 420 310" aria-hidden="true">
                  <path d="M45 42 C95 80, 28 112, 78 148 S48 220, 96 266" />
                  <path d="M372 42 C316 86, 394 130, 326 166 S388 232, 316 268" />
                </svg>

                {workflowSteps.map(([label, title, icon], index) => (
                  <div
                    key={title}
                    className={`workflow-card relative z-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#172B36]/95 p-4 transition duration-200 ease-out hover:border-[#FFC801]/40 hover:bg-[#183440] ${index % 2 ? "ml-10" : "mr-10"}`}
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFC801] shadow-[0_0_30px_rgba(255,200,1,.18)]">
                      <img src={icon} alt="" aria-hidden="true" className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FFC801]">{label}</p>
                      <p className="mt-1 truncate font-semibold text-[#F1F6F4]">{title}</p>
                    </div>

                    <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-[#FFC801]" />
                  </div>
                ))}
              </div>

              <div className="relative mt-6 rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-mono text-[#D9E8E2]">Processing pipeline</span>
                  <span className="font-mono text-[#FFC801]">87%</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="progress-bar h-full rounded-full bg-[#FFC801]" />
                </div>
              </div>

              <div className="relative mt-4 grid grid-cols-3 gap-3">
                {[
                  ["API", "2.4k req"],
                  ["Sync", "Active"],
                  ["Agent", "12 nodes"],
                ].map(([item, value]) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center">
                    <p className="font-mono text-[11px] text-[#D9E8E2]/70">{item}</p>
                    <p className="mt-1 font-mono text-xs text-[#FFC801]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>

      <div className="relative z-10 mx-auto mt-16 max-w-7xl overflow-hidden border-y border-white/10 py-4">
        <div className="marquee flex w-max gap-10 font-mono text-xs uppercase tracking-[0.32em] text-[#D9E8E2]/65">
          {["AI Agents", "Data Sync", "Workflow Automation", "Predictive Analytics", "Enterprise Scale", "AI Agents", "Data Sync", "Workflow Automation", "Predictive Analytics", "Enterprise Scale"].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;