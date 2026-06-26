import { memo, useEffect, useRef } from "react";
import { tiers } from "../data/pricingMatrix";
import { calculatePrice } from "../utils/pricingEngine";

const tierList = [
  {
    key: "starter",
    description: "For solo builders testing secure AI automation.",
    features: ["3 agents", "5 workflows", "Basic analytics", "Community support"],
  },
  {
    key: "pro",
    description: "For teams deploying real production workflows.",
    features: ["15 agents", "Unlimited workflows", "Advanced analytics", "Priority support"],
    popular: true,
  },
  {
    key: "enterprise",
    description: "For organizations scaling secure AI operations.",
    features: ["Unlimited agents", "Custom SLAs", "Private deployment", "Dedicated success"],
  },
];

const StaticPricingCard = memo(function StaticPricingCard({ item, priceRef }) {
  const tier = tiers[item.key];

  return (
    <article
      className={`flex h-full min-h-[520px] flex-col rounded-[2rem] border p-7 transition duration-200 hover:-translate-y-1 md:p-8 ${
        item.popular
          ? "border-[#FFC801] bg-[#172B36] text-[#F1F6F4]"
          : "border-[#D9E8E2] bg-white text-[#172B36]"
      }`}
    >
      {item.popular && (
        <p className="mb-5 w-max rounded-full bg-[#FFC801] px-4 py-1.5 font-mono text-xs font-bold text-[#172B36]">
          MOST POPULAR
        </p>
      )}

      <h3 className="font-mono text-2xl font-black md:text-3xl">{tier.name}</h3>
      <p className="mt-4 min-h-14 text-sm leading-7 opacity-75">{item.description}</p>

      <div className="mt-10 flex items-end gap-2">
        <span
          ref={priceRef}
          data-tier={item.key}
          className="font-mono text-4xl font-black tracking-[-0.06em] sm:text-5xl"
        />
        <span className="mb-2 text-sm opacity-70 js-billing-label">/ month</span>
      </div>

      <div className="mt-8 flex-1">
        <ul className="space-y-4">
            {item.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                <span className="h-2 w-2 rounded-full bg-[#FFC801]" />
                {feature}
            </li>
            ))}
        </ul>
        </div>

      <button
        className={`mt-10 rounded-full px-5 py-4 font-bold transition duration-200 ${
            item.popular
            ? "bg-[#FFC801] text-[#172B36] hover:bg-[#FF9932]"
            : "bg-[#172B36] text-white hover:bg-[#114C5A]"
        }`}
        >
        Choose {tier.name}
    </button>
    </article>
  );
});

export default function Pricing() {
  const priceRefs = useRef([]);
  const currencyRef = useRef("INR");
  const billingRef = useRef("monthly");
  const rootRef = useRef(null);

  const updatePrices = () => {
    priceRefs.current.forEach((node) => {
      if (!node) return;
      const tierKey = node.dataset.tier;
      node.textContent = calculatePrice(
        tiers[tierKey],
        currencyRef.current,
        billingRef.current
      );
    });

    rootRef.current?.querySelectorAll(".js-billing-label").forEach((node) => {
      node.textContent = billingRef.current === "monthly" ? "/ month" : "/ year";
    });
  };

  useEffect(() => {
    updatePrices();
  }, []);

  const handleBilling = (value) => {
    billingRef.current = value;
    updatePrices();

    rootRef.current?.querySelectorAll("[data-billing-btn]").forEach((btn) => {
      const active = btn.dataset.billingBtn === value;
      btn.classList.toggle("bg-[#172B36]", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("bg-white", !active);
      btn.classList.toggle("text-[#172B36]", !active);
    });
  };

  const handleCurrency = (e) => {
    currencyRef.current = e.target.value;
    updatePrices();
  };

  return (
    <section
      id="pricing"
      ref={rootRef}
      className="pricing-section px-5 py-24 text-[#172B36] md:py-32"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <article>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#114C5A]">
              Matrix Pricing Engine
            </p>

            <h2
              id="pricing-heading"
              className="mt-5 max-w-5xl font-mono text-4xl font-black leading-[0.95] tracking-[-0.08em] sm:text-5xl md:text-7xl"
            >
              Scale intelligence your way
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 opacity-70 md:text-base">
              Flexible pricing for teams building secure AI agents, automation workflows,
              and data intelligence systems.
            </p>
          </article>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              data-billing-btn="monthly"
              onClick={() => handleBilling("monthly")}
              className="rounded-full bg-[#172B36] px-6 py-3 font-bold text-white transition duration-200"
            >
              Monthly
            </button>

            <button
              type="button"
              data-billing-btn="annual"
              onClick={() => handleBilling("annual")}
              className="rounded-full bg-white px-6 py-3 font-bold text-[#172B36] transition duration-200"
            >
              Annual -20%
            </button>

            <select
              defaultValue="INR"
              onChange={handleCurrency}
              className="rounded-full border border-[#D9E8E2] bg-white px-6 py-3 font-bold text-[#172B36]"
              aria-label="Select currency"
            >
              <option value="INR">INR ₹</option>
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
            </select>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tierList.map((item, index) => (
            <StaticPricingCard
              key={item.key}
              item={item}
              priceRef={(el) => (priceRefs.current[index] = el)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}