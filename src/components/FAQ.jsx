import { useState } from "react";

const faqs = [
  ["What is the platform?", "It is infrastructure for building and deploying custom AI agents and autonomous workflows."],
  ["Who is it designed for?", "Startups, agencies, product teams, and enterprises building AI-powered automation."],
  ["Does it provide pre-built agents?", "Yes, it includes reusable patterns for support, analytics, operations, and data workflows."],
  ["How is it different from a chatbot?", "A chatbot responds. This system connects tools, reasons through workflows, and executes actions."],
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-light px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-mono text-5xl font-black tracking-[-0.08em]">Common inquiries</h2>
          <p className="mt-5 leading-7 opacity-70">Everything you need to know about deploying and securing neural agents.</p>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <article key={q} className="border-b border-[#172B36]/15 py-5">
              <button onClick={() => setOpen(i)} aria-expanded={open === i} className="flex w-full justify-between text-left font-bold">
                {q}<span>{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p className="mt-4 text-sm leading-7 opacity-70">{a}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}