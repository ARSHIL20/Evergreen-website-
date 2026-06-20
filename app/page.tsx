import Link from 'next/link';
import Navigation from '@/components/Navigation';

export default function Home() {
  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 sm:py-20 lg:py-28 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-mint/80 text-forest-green text-xs font-medium mb-6 border border-accent-green/10">
                <span>🌿</span>
                Built for India, ready for the world
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-forest-green mb-6 leading-tight">
                Money, but <span className="text-accent-green">evergreen</span>.
              </h1>
              <p className="text-lg text-dark-gray mb-8 leading-relaxed">
                Track expenses across currencies, pay with UPI, set calm monthly & yearly budgets — all from one humane dashboard. No anxiety. No dark patterns.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  className="bg-forest-green text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all duration-200 hover:shadow-lg text-center"
                >
                  Start free
                </Link>
                <Link
                  href="/why-evergreen"
                  className="border-2 border-forest-green text-forest-green px-8 py-4 rounded-full font-semibold hover:bg-soft-mint transition-all duration-200 text-center"
                >
                  Why Evergreen?
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-10 text-sm text-dark-gray">
                <span className="flex items-center gap-2">
                  <span className="text-accent-green text-lg">✓</span> INR-first
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-accent-green text-lg">✓</span> UPI & cards
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-accent-green text-lg">✓</span> Basic + SIP calc
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-accent-green text-lg">✓</span> No dark patterns
                </span>
              </div>
            </div>
            <div className="relative mt-12 lg:mt-0">
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-accent-green/10 rounded-full blur-3xl"></div>
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-medium-gray/50 relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm text-dark-gray/80">November totals</span>
                  <span className="text-xs px-3 py-1 bg-soft-mint text-forest-green rounded-full font-medium">OVERVIEW</span>
                </div>
                <div className="text-4xl sm:text-5xl font-bold text-forest-green mb-3">
                  ₹42,318.00
                </div>
                <div className="text-sm text-dark-gray/70 mb-8">
                  across 24 transactions in 3 currencies
                </div>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-light-gray/80 rounded-2xl p-5 text-center">
                    <div className="text-xs text-dark-gray/70 mb-2 font-medium">Food</div>
                    <div className="font-bold text-forest-green text-lg">₹8,210</div>
                  </div>
                  <div className="bg-light-gray/80 rounded-2xl p-5 text-center">
                    <div className="text-xs text-dark-gray/70 mb-2 font-medium">Rent</div>
                    <div className="font-bold text-forest-green text-lg">₹22,000</div>
                  </div>
                  <div className="bg-light-gray/80 rounded-2xl p-5 text-center">
                    <div className="text-xs text-dark-gray/70 mb-2 font-medium">Travel</div>
                    <div className="font-bold text-forest-green text-lg">₹4,108</div>
                  </div>
                </div>
                <div className="border-t border-medium-gray pt-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm text-dark-gray/80">Monthly budget</span>
                    <span className="text-sm text-forest-green font-semibold">₹42,318 / ₹51,200</span>
                  </div>
                  <div className="w-full bg-medium-gray rounded-full h-3">
                    <div className="bg-accent-green h-3 rounded-full transition-all duration-1000" style={{ width: '83%' }}></div>
                  </div>
                  <div className="mt-3 text-sm text-accent-green font-medium">
                    projected ₹51,200 — under plan
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold text-accent-green">50+</div>
              <div className="text-sm text-dark-gray mt-3">Currencies, worldwide</div>
            </div>
            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold text-accent-green">12+</div>
              <div className="text-sm text-dark-gray mt-3">UPI deep-links & QR</div>
            </div>
            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold text-accent-green">2</div>
              <div className="text-sm text-dark-gray mt-3">Budget horizons (month + year)</div>
            </div>
            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold text-accent-green">100%</div>
              <div className="text-sm text-dark-gray mt-3">Row-level isolation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="py-16 sm:py-20 lg:py-28 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center sm:text-left">
            <div className="text-xs text-accent-green uppercase tracking-widest mb-3 font-semibold">Our principles</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-forest-green mb-4">What we built — and what we chose not to.</h2>
            <p className="text-dark-gray mt-4 max-w-2xl mx-auto sm:mx-0">
              Every product makes trade-offs. Here is what we hold sacred, and the shortcuts we refuse to take.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '🌙', title: 'Calm over urgent', description: 'Money is a long game. We surface trends, not panic — no red blinking dashboards.' },
              { icon: '🔒', title: 'Your data, locked', description: 'Row-level rules mean nobody — not even other users — can read your numbers.' },
              { icon: '₹', title: 'INR is home', description: 'Defaults are Indian. Lakhs, crores, UPI deep-links, RBI-style number formatting.' },
              { icon: '🤝', title: 'Humane defaults', description: 'Sensible categories, gentle reminders, and zero dark patterns to nudge subscriptions.' },
            ].map((principle, i) => (
              <div key={i} className="bg-white rounded-3xl p-7 shadow-sm border border-medium-gray/30 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-soft-mint flex items-center justify-center text-forest-green text-xl">
                    {principle.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-forest-green">{principle.title}</h3>
                </div>
                <p className="text-dark-gray leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 lg:py-28 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-forest-green">Quiet tools that do the loud work.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🌍', title: 'Multi-currency expenses', description: 'Log in any currency, see totals in INR. Auto-refreshed FX rates.' },
              { icon: '🧮', title: 'Built-in calculator', description: 'Basic + financial math. One click sends a number into your expense log.' },
              { icon: '₹', title: 'UPI & card subscriptions', description: 'Pay via UPI deep-link, scan QR, or Razorpay cards/netbanking.' },
              { icon: '📊', title: 'Monthly & yearly budgets', description: 'Set category caps. We project where you\'ll land, gently — no panic alerts.' },
              { icon: '📱', title: 'UPI Quick Pay', description: 'Open any UPI app pre-filled, scan a QR, and auto-log to expenses.' },
              { icon: '📖', title: 'Calm, plain-English content', description: 'No clickbait, no FOMO. Read why we built this — and what we refuse to build.' },
            ].map((feature, i) => (
              <div key={i} className="bg-light-gray/60 rounded-3xl p-7 border border-medium-gray/40 hover:border-accent-green/30 transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-soft-mint flex items-center justify-center text-forest-green text-lg">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-forest-green text-lg">{feature.title}</h3>
                </div>
                <p className="text-dark-gray leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-20 lg:py-28 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-forest-green">Three quiet steps. That is it.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: '01', title: 'Sign in free', desc: 'Create account in 30 seconds' },
              { number: '02', title: 'Log a rupee', desc: 'Add expenses in any currency' },
              { number: '03', title: 'Set a budget', desc: 'Define monthly/yearly caps' },
            ].map((step, i) => (
              <div key={i} className="text-center p-6">
                <div className="text-6xl sm:text-7xl font-bold text-accent-green/20 mb-5">{step.number}</div>
                <h3 className="text-xl sm:text-2xl font-semibold text-forest-green mb-3">{step.title}</h3>
                <p className="text-dark-gray">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white border-t border-medium-gray">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-forest-green font-bold text-2xl flex items-center gap-2">
              <span>🌿</span>
              Evergreen
            </div>
            <div className="flex gap-6 text-dark-gray text-sm font-medium">
              <Link href="/blog" className="hover:text-forest-green transition-colors">Blog</Link>
              <Link href="/security" className="hover:text-forest-green transition-colors">Security</Link>
              <Link href="/profile" className="hover:text-forest-green transition-colors">Sign in</Link>
            </div>
            <div className="text-dark-gray/70 text-sm">
              © 2026 Evergreen Wealth Track.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
