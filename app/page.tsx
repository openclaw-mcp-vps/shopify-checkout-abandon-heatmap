export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Shopify Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          See exactly where customers{" "}
          <span className="text-[#58a6ff]">abandon</span> your checkout
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Visual heatmaps and funnel analytics reveal every drop-off point in your Shopify checkout flow — so you can fix leaks and recover lost revenue.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start for $19/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Heatmap mockup */}
        <div className="mt-14 rounded-xl border border-[#30363d] bg-[#161b22] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d]">
            <span className="w-3 h-3 rounded-full bg-[#f85149]"></span>
            <span className="w-3 h-3 rounded-full bg-[#d29922]"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950]"></span>
            <span className="ml-3 text-xs text-[#6e7681]">checkout-heatmap.shopify.com</span>
          </div>
          <div className="p-6">
            <div className="flex justify-between text-xs text-[#6e7681] mb-3">
              <span>Checkout Funnel — Last 30 days</span>
              <span className="text-[#3fb950]">2,841 sessions</span>
            </div>
            {[
              { label: "Cart", pct: 100, color: "bg-[#58a6ff]", users: "2,841" },
              { label: "Contact Info", pct: 74, color: "bg-[#58a6ff]", users: "2,102" },
              { label: "Shipping", pct: 51, color: "bg-[#d29922]", users: "1,449" },
              { label: "Payment", pct: 28, color: "bg-[#f85149]", users: "795" },
              { label: "Confirmed", pct: 19, color: "bg-[#3fb950]", users: "540" },
            ].map((step) => (
              <div key={step.label} className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#c9d1d9]">{step.label}</span>
                  <span className="text-[#6e7681]">{step.users} users</span>
                </div>
                <div className="h-5 rounded bg-[#0d1117] overflow-hidden">
                  <div
                    className={`h-full rounded ${step.color} opacity-80 transition-all`}
                    style={{ width: `${step.pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="rounded-xl border border-[#58a6ff] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-sm text-[#6e7681] mb-6">/month · billed monthly</p>
          <ul className="text-sm text-left space-y-2 mb-8">
            {[
              "Unlimited checkout heatmaps",
              "Full funnel drop-off analytics",
              "Shopify webhook integration",
              "Email abandonment alerts",
              "14-day free trial",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does it integrate with my Shopify store?",
              a: "Install the app from the Shopify App Store. It uses Shopify webhooks and the Admin API to capture checkout events automatically — no code changes needed.",
            },
            {
              q: "Will it slow down my checkout page?",
              a: "No. All tracking is done server-side via webhooks. There is no JavaScript injected into your storefront, so checkout performance is completely unaffected.",
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel from your dashboard at any time. You keep access until the end of your billing period with no cancellation fees.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
