import Navigation from '@/components/Navigation';
import Link from 'next/link';

export default function HowItWorks() {
  const sections = [
    {
      title: 'Create free account',
      description: 'Sign up with email/Google in 30 seconds. Row-level security ensures data privacy.',
      icon: '🔐',
    },
    {
      title: 'Log expenses your way',
      description: '50+ currencies with live FX rates (hourly updates).',
      icon: '🌍',
    },
    {
      title: 'Set monthly & yearly budgets',
      description: 'Category caps with gentle warnings at 70%/90%.',
      icon: '🎯',
    },
    {
      title: 'Tame subscriptions',
      description: 'Track recurring charges with renewal reminders.',
      icon: '📅',
    },
    {
      title: 'Travel & multi-currency',
      description: 'Auto-conversion for international spending.',
      icon: '✈️',
    },
    {
      title: 'UPI Quick Pay',
      description: 'Pre-filled deep-links with auto-logging.',
      icon: '📱',
    },
    {
      title: 'Financial calculators',
      description: 'SIP, lump-sum, FD, goal calculators.',
      icon: '🧮',
    },
    {
      title: 'Calm content',
      description: 'Monthly blog posts in plain English.',
      icon: '📖',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">How it works</div>
          <h1 className="text-4xl font-bold text-forest-green mb-4">Built for quiet confidence.</h1>
          <p className="text-dark-gray text-lg">
            Evergreen is designed to feel like a calm friend — not a financial drill sergeant. Here is how we make it work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-4xl mb-4">{section.icon}</div>
              <h3 className="text-xl font-semibold text-forest-green mb-2">{section.title}</h3>
              <p className="text-dark-gray">{section.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-soft-mint rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-forest-green mb-4">Ready to get started?</h2>
          <p className="text-dark-gray mb-6">Create your free account in under 30 seconds.</p>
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
              <Link href="/how-it-works" className="hover:text-forest-green">Security</Link>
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
