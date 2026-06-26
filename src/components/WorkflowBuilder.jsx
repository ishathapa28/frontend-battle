const nodes = [
  ["Email Trigger", "IMAP input", "/assets/icons/link.svg", "left-[70px] top-[135px]"],
  ["Edit Fields", "Normalize", "/assets/icons/cube-16-solid.svg", "left-[260px] top-[135px]"],
  ["AI Agent", "Reasoning", "/assets/icons/cog-8-tooth.svg", "left-[455px] top-[135px] active-node"],
  ["Decision", "If / Else", "/assets/icons/chart-pie.svg", "left-[650px] top-[135px]"],
  ["API Call", "CRM sync", "/assets/icons/link-solid.svg", "left-[455px] top-[315px]"],
  ["Send Email", "Output", "/assets/icons/arrow-trending-up.svg", "left-[650px] top-[315px]"],
];

const cards = [
  ["Infinite Visual Canvas", "Map multi-step agent behavior on a high-precision grid."],
  ["Autonomous Execution", "Run decisions without manual intervention."],
  ["End-to-End Encryption", "Every node and transfer stays protected."],
  ["Production-Ready Stack", "Connect internal systems through secure APIs."],
];

export default function WorkflowBuilder() {
  return (
    <section
      id="workflow-builder"
      className="workflow-section relative isolate overflow-hidden bg-[#172B36] px-5 pt-28 pb-24 text-[#F1F6F4] md:pt-32 md:pb-32"
      aria-labelledby="workflow-heading"
    >
      <div className="workflow-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#FFC801]">
            Visual Workflow Builder
          </p>
          <h2
            id="workflow-heading"
            className="mt-5 font-mono text-4xl font-black leading-[0.95] tracking-[-0.08em] sm:text-5xl md:text-7xl"
          >
            Build AI logic at scale.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#D9E8E2]/78 md:text-base">
            Design, deploy, and manage sophisticated AI workflows through an
            intuitive visual interface. No complex coding — just pure logic.
          </p>
        </header>

        <div className="overflow-x-auto overflow-y-visible pb-6">
          <article
            className="workflow-canvas relative mx-auto min-h-[560px] w-[1040px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d222a]/90 p-6 shadow-[0_35px_120px_rgba(0,0,0,.32)] backdrop-blur-xl"
            aria-label="AI workflow builder canvas"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(241,246,244,.14)_1px,transparent_1px)] bg-[size:20px_20px]" />

            <aside className="relative z-20 h-full w-[185px] rounded-2xl border border-white/10 bg-white/[0.055] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#FFC801]">
                Stack
              </p>

              {["AI Agent", "AI Chat", "Knowledge", "Integrations", "Settings"].map(
                (item, index) => (
                  <button
                    key={item}
                    className={`mt-3 block w-full rounded-xl border px-4 py-3 text-left text-sm transition duration-200 ${
                      index === 0
                        ? "border-[#FFC801]/40 bg-[#FFC801]/15 text-[#FFC801]"
                        : "border-white/10 bg-white/[0.035] text-[#D9E8E2]/75"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <div className="mt-10 rounded-xl border border-white/10 bg-[#172B36]/70 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D9E8E2]/60">
                  Execution
                </p>
                <p className="mt-2 font-mono text-xl font-black text-[#FFC801]">
                  LIVE
                </p>
              </div>
            </aside>

            <svg
              className="workflow-lines absolute left-[220px] top-[122px] z-10 h-[360px] w-[760px]"
              viewBox="0 0 760 330"
              aria-hidden="true"
            >
              <path d="M20 55 C110 55 110 55 195 55" />
              <path d="M215 55 C300 55 300 55 390 55" />
              <path d="M410 55 C500 55 500 55 590 55" />
              <path d="M400 88 C400 170 400 170 400 212" />
              <path d="M430 235 C500 235 500 235 590 235" />
              <circle className="flow-dot" r="5" cx="0" cy="0" />
            </svg>

            {nodes.map(([title, meta, icon, position], index) => (
              <article
                key={title}
                className={`workflow-node absolute z-20 flex w-[165px] items-center gap-3 rounded-2xl border border-white/10 bg-[#172B36]/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,.22)] ${position}`}
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FFC801]">
                  <img src={icon} alt="" aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <strong className="block truncate font-mono text-sm">
                    {title}
                  </strong>
                  <span className="block truncate text-xs text-[#D9E8E2]/60">
                    {meta}
                  </span>
                </span>
              </article>
            ))}

            <div className="absolute bottom-8 right-8 z-20 rounded-2xl border border-[#FFC801]/30 bg-[#FFC801]/10 px-5 py-4 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FFC801]">
                Current Run
              </p>
              <p className="mt-1 text-sm text-[#D9E8E2]">
                8 nodes executed · 42ms latency
              </p>
            </div>
          </article>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map(([title, text]) => (
            <article
              key={title}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-[#FFC801]/40"
            >
              <img
                src="/assets/icons/arrow-trending-up.svg"
                alt=""
                aria-hidden="true"
                className="mb-8 h-8 w-8"
                loading="lazy"
              />
              <h3 className="font-mono text-lg font-black">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#D9E8E2]/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}