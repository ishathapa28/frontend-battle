import { useEffect, useState } from "react";

const items = [
  ["Autonomous Agents", "Deploy agents that reason, call tools, and execute tasks across your stack."],
  ["Workflow Automation", "Connect triggers, decisions, and outputs into reliable production workflows."],
  ["Data Intelligence", "Transform scattered data into structured, searchable, actionable knowledge."],
  ["Secure Deployment", "Ship with access control, encryption, and observability built in."],
  ["Real-Time Analytics", "Monitor latency, usage, accuracy, and workflow health as they happen."],
  ["API Integrations", "Connect your agents to CRMs, databases, messaging tools, and internal systems."],
];

export default function BentoAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className="bento-section px-5 py-24 text-[#172B36]" aria-labelledby="bento-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#114C5A]">
          Technical Feature Showcase
        </p>
        <h2 id="bento-heading" className="mt-4 font-mono text-5xl font-black tracking-[-0.08em] text-[#172B36] md:text-7xl">
          Adaptive intelligence modules
        </h2>

        {!mobile ? (
          <div className="mt-14 grid grid-cols-3 gap-4">
            {items.map(([title, text], index) => (
              <article
                key={title}
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={`min-h-64 rounded-[2rem] border p-7 transition duration-200 ${
                  activeIndex === index
                    ? "scale-[1.02] border-[#FFC801] bg-[#172B36] text-[#F1F6F4]"
                    : "border-[#D9E8E2] bg-white text-[#172B36]"
                }`}
              >
                <p className="font-mono text-sm text-[#FFC801]">0{index + 1}</p>
                <h3 className="mt-10 font-mono text-2xl font-black">{title}</h3>
                <p className="mt-5 text-sm leading-7 opacity-75">{text}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 space-y-3">
            {items.map(([title, text], index) => {
              const open = activeIndex === index;
              return (
                <article key={title} className="rounded-2xl border border-[#D9E8E2] bg-white">
                  <button
                    className="flex w-full items-center justify-between p-5 text-left font-mono font-black"
                    aria-expanded={open}
                    aria-controls={`panel-${index}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    {title}
                    <span>{open ? "−" : "+"}</span>
                  </button>
                  <div
                    id={`panel-${index}`}
                    className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                        <p className="px-5 text-sm leading-7 opacity-75">{text}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}