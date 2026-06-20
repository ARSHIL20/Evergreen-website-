import Navigation from '@/components/Navigation';
import Link from 'next/link';

export default function WhyEvergreen() {
  const features = [
    {
      title: 'INR is home, not an afterthought',
      description: 'Lakhs, crores, UPI links and Indian number formatting are baked in. Multi-currency is one click away when you need it.',
      icon: '₹',
    },
    {
      title: 'Bank-grade isolation',
      description: 'Row-level security means even other signed-in users — and our own analytics — cannot read your numbers.',
      icon: '🔒',
    },
    {
      title: 'Budgets that actually behave',
      description: 'Set monthly or yearly caps. We compare them to real spend and project where you will land — no nagging notifications.',
      icon: '🎯',
    },
    {
      title: 'Real UPI, not a screenshot',
      description: 'Tap to open any UPI app with the amount pre-filled, scan the QR, or paste a transaction ref. Every payment lands in expenses automatically.',
      icon: '📱',
    },
    {
      title: 'A calculator that respects you',
      description: 'Basic math plus SIP and compound interest. Convert a calculation into a logged expense with one click.',
      icon: '🧮',
    },
    {
      title: 'Calm content, not clickbait',
      description: 'We refuse to push fear-driven finance content. The pages you read are short, plain-English, and useful.',
      icon: '📖',
    },
    {
      title: 'Your data is yours, period',
      description: 'Sign-in via Google or email. No re-selling, no shady analytics SDKs, export anytime.',
      icon: '📤',
    },
    {
      title: 'Zero dark patterns',
      description: 'No fake countdowns, no manipulative upsells. Free tier stays genuinely usable, paid tiers earn their keep.',
      icon: '✨',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Our story</div>
          <h1 className="text-4xl font-bold text-forest-green mb-4">Why Evergreen?</h1>
          <p className="text-dark-gray text-lg max-w-3xl">
            Personal finance apps got loud, anxious, and sneaky. Evergreen is the opposite — a calm, India-first money tool built by people who got tired of being shouted at by their dashboards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-forest-green mb-3">{feature.title}</h3>
              <p className="text-dark-gray">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-soft-mint rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-bold text-forest-green mb-4">Money you do not have to think about every day.</h2>
          <p className="text-dark-gray mb-6">Sign in free, log your first expense, set a budget — and let Evergreen do the quiet math in the background.</p>
          <Link
            href="/dashboard"
            className="inline-block bg-forest-green text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            Start free
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white border-t border-medium-gray mt-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-forest-green font-bold text-xl">🌿 Evergreen</div>
            <div className="flex gap-6 text-dark-gray text-sm">
              <Link href="/blog" className="hover:text-forest-green">Blog</Link>
              <Link href="/security" className="hover:text-forest-green">Security</Link>
              <Link href="/profile" className="hover:text-forest-green">Sign in</Link>
            </div>
            <div className="text-dark-gray text-sm">
              © 2026 Evergreen Wealth Track.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
