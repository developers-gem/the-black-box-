"use client";

import LayoutWrapper from "@/components/LayoutWrapper";

const plans = [
  {
    name: "Basic",
    price: "$10.99",
    subtitle: "1-month trial for $0 • Then $10.99/month",
    features: [
      "Most videos ad-free",
      "Background plays most videos",
      "Download most videos",
      "Ad-free Black Box Music",
      "Premium Lite benefits available on most non-music content, excluding Shorts",
      "Ads may appear when you search or browse",
    ],
  },
  {
    name: "Premium (LIVE ON DEMAND)",
    price: "$15.99",
    subtitle: "1-month trial for $0 • Starting from $15.99/month*",
    features: [
      "Ad-free Black Box",
      "Ad-free Black Box Music",
      "Background play",
      "Downloads",
      "Annual, family, and student plans available",
      "Prices vary by plan",
    ],
  },
];


export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white px-4 md:px-6 pb-20 pt-20">
<LayoutWrapper>
     <div className="max-w-6xl mx-auto space-y-12">

          <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight">
          Choose Your Plan
        </h1>

       <div className="grid md:grid-cols-2 gap-8 mt-10">
  {plans.map((plan) => (
    <div
      key={plan.name}
      className="bg-[#141414] border border-white/10 rounded-2xl p-8 flex flex-col"
    >
      <h2 className="text-2xl font-bold">{plan.name}</h2>

      <div className="mt-4">
        <span className="text-4xl font-bold">{plan.price}</span>
        <span className="text-gray-400"> / month</span>
      </div>

      <p className="text-gray-400 text-sm mt-3">
        {plan.subtitle}
      </p>

      <ul className="mt-6 space-y-3 text-sm text-gray-200 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <span className="text-green-400">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button className="mt-8 bg-red-600 hover:bg-red-700 transition rounded-lg py-3 font-medium">
        Subscribe Now
      </button>
    </div>
  ))}
</div>

      </div>
</LayoutWrapper>
   
    </div>
  );
}