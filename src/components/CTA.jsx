import { useState } from "react";

export default function CTA() {
  const [done, setDone] = useState(false);

  return (
    <section className="section-dark px-5 py-24 text-[#F1F6F4]">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#FFC801]">Get Started</p>
        <h2 className="mt-4 font-mono text-5xl font-black tracking-[-0.08em]">Build your AI systems</h2>
        <p className="mt-5 text-[#D9E8E2]/75">Weekly insights on automation, AI workflows, and real builds.</p>
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mx-auto mt-8 flex max-w-xl gap-3 rounded-full border border-white/10 bg-white/[0.06] p-2">
          <input required type="email" placeholder="jane@company.com" className="min-w-0 flex-1 bg-transparent px-5 outline-none" />
          <button className="rounded-full bg-[#FFC801] px-6 py-3 font-bold text-[#172B36]">Subscribe</button>
        </form>
        {done && <p className="mt-4 text-[#FFC801]">Subscribed successfully.</p>}
      </div>
    </section>
  );
}