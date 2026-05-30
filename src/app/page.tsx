const services = [
  {
    category: "Core Financial Management",
    items: [
      "Financial transaction management",
      "Account reconciliation",
      "Monthly financial close support",
      "Financial reporting preparation",
      "Cash flow tracking",
    ],
  },
  {
    category: "Billing & Payments",
    items: [
      "Accounts payable and receivable management",
      "Billing and invoicing oversight",
      "Vendor payment coordination",
      "Expense tracking and categorization",
    ],
  },
  {
    category: "Accounting & Compliance",
    items: [
      "General ledger maintenance",
      "Month-end and year-end support",
      "Cleanup and catch-up accounting",
      "Audit-ready financial documentation",
    ],
  },
  {
    category: "Strategy & Growth",
    items: [
      "Payroll coordination",
      "Budget tracking and support",
      "Revenue and expense analysis",
      "Management reporting support",
      "Financial workflow process improvement",
    ],
  },
];

const reasons = [
  {
    number: "01",
    title: "Built for founders",
    description:
      "We understand the chaos of running a business. Our services are designed around your reality — not a textbook.",
  },
  {
    number: "02",
    title: "Clarity over complexity",
    description:
      "No jargon, no overcomplication. You get clean financials, clear reports, and the confidence to make decisions.",
  },
  {
    number: "03",
    title: "Flexible engagements",
    description:
      "Whether you need monthly support or a one-time cleanup, we scale to fit your needs — not the other way around.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-navy">
      {/* ═══ NAV ═══ */}
      <nav className="flex items-center justify-between px-6 sm:px-12 py-6 max-w-7xl mx-auto">
        <div className="animate-fade-up">
          <span className="text-lg font-semibold tracking-tight text-white">
            Fin<span className="text-gold">Biz</span>
          </span>
        </div>
        <div className="flex items-center gap-8 animate-fade-up">
          <a href="#services" className="hidden sm:block text-sm text-slate hover:text-white transition-colors">
            Services
          </a>
          <a href="#why" className="hidden sm:block text-sm text-slate hover:text-white transition-colors">
            Why Us
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-navy bg-gold hover:bg-gold-light px-5 py-2 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="px-6 sm:px-12 pt-20 sm:pt-32 pb-24 sm:pb-36 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <p className="animate-fade-up-1 text-xs font-medium text-gold tracking-[0.2em] uppercase mb-6">
            Financial Support for Founders
          </p>
          <h1 className="animate-fade-up-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-6">
            Your finances,{" "}
            <span className="text-gold">finally</span>{" "}
            under control.
          </h1>
          <p className="animate-fade-up-3 text-base sm:text-lg text-slate max-w-xl leading-relaxed mb-10">
            We help founders and business owners operate with greater clarity,
            organization, and confidence around their finances — so you can
            focus on what you do best.
          </p>
          <div className="animate-fade-up-4 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy bg-gold hover:bg-gold-light px-7 py-3.5 rounded-lg transition-colors"
            >
              Schedule a Consultation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-light border border-navy-border hover:border-slate/30 px-7 py-3.5 rounded-lg transition-colors"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* ═══ TRUST BAR ═══ */}
      <section className="px-6 sm:px-12 pb-24 sm:pb-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
          {[
            { value: "100%", label: "Client Retention" },
            { value: "24hr", label: "Response Time" },
            { value: "10+", label: "Years Experience" },
            { value: "50+", label: "Businesses Supported" },
          ].map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-slate">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider max-w-5xl mx-auto" />

      {/* ═══ SERVICES ═══ */}
      <section id="services" className="px-6 sm:px-12 py-24 sm:py-32 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-medium text-gold tracking-[0.2em] uppercase mb-4">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything your finances need.{" "}
            <span className="text-slate">Nothing they don&apos;t.</span>
          </h2>
          <p className="text-slate text-sm sm:text-base leading-relaxed">
            We handle the full spectrum of financial operations — from day-to-day
            bookkeeping to strategic reporting — so you always know where you stand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-navy-border bg-navy-card p-6 sm:p-8 hover:border-gold/20 transition-colors duration-300"
            >
              <h3 className="text-sm font-semibold text-gold mb-5 tracking-wide uppercase">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="w-4 h-4 text-gold/60 mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-slate-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="divider max-w-5xl mx-auto" />

      {/* ═══ WHY US ═══ */}
      <section id="why" className="px-6 sm:px-12 py-24 sm:py-32 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-medium text-gold tracking-[0.2em] uppercase mb-4">
            Why FinBiz
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            We&apos;re not your typical accountant.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div key={reason.number} className="group">
              <span className="text-4xl sm:text-5xl font-bold text-navy-border group-hover:text-gold/20 transition-colors duration-500">
                {reason.number}
              </span>
              <h3 className="text-lg font-semibold text-white mt-4 mb-3">{reason.title}</h3>
              <p className="text-sm text-slate leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider max-w-5xl mx-auto" />

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="px-6 sm:px-12 py-24 sm:py-32 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-medium text-gold tracking-[0.2em] uppercase mb-4">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Simple. Transparent. Effective.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Discovery call",
              description: "We learn about your business, your pain points, and what financial clarity looks like for you.",
            },
            {
              step: "2",
              title: "Custom plan",
              description: "We put together a tailored engagement — only the services you need, nothing you don't.",
            },
            {
              step: "3",
              title: "Ongoing support",
              description: "We handle the numbers while you run your business. Monthly reports, always available, zero surprises.",
            },
          ].map((item) => (
            <div key={item.step} className="relative">
              <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center mb-5">
                <span className="text-sm font-semibold text-gold">{item.step}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider max-w-5xl mx-auto" />

      {/* ═══ CTA / CONTACT ═══ */}
      <section id="contact" className="px-6 sm:px-12 py-24 sm:py-32 max-w-7xl mx-auto">
        <div className="rounded-2xl border border-navy-border bg-navy-card glow-gold p-8 sm:p-14 md:p-20 text-center max-w-3xl mx-auto">
          <p className="text-xs font-medium text-gold tracking-[0.2em] uppercase mb-4">
            Limited Availability
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to get your finances{" "}
            <span className="text-gold">in order</span>?
          </h2>
          <p className="text-slate text-sm sm:text-base max-w-lg mx-auto mb-10 leading-relaxed">
            We&apos;re currently opening a limited number of client engagements.
            If you&apos;re a founder or business owner looking for financial
            clarity, let&apos;s talk.
          </p>
          <a
            href="mailto:hello@finbizsupport.com"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy bg-gold hover:bg-gold-light px-8 py-4 rounded-lg transition-colors"
          >
            Get in Touch
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <p className="text-xs text-slate/50 mt-6">
            No commitment required. Let&apos;s start with a conversation.
          </p>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="px-6 sm:px-12 py-10 border-t border-navy-border">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-lg font-semibold tracking-tight text-white">
            Fin<span className="text-gold">Biz</span>
          </span>
          <div className="flex items-center gap-6">
            <a href="#services" className="text-xs text-slate hover:text-white transition-colors">
              Services
            </a>
            <a href="#why" className="text-xs text-slate hover:text-white transition-colors">
              Why Us
            </a>
            <a href="#contact" className="text-xs text-slate hover:text-white transition-colors">
              Contact
            </a>
          </div>
          <span className="text-xs text-slate/30">
            &copy; 2026 FinBiz Support
          </span>
        </div>
      </footer>
    </div>
  );
}
