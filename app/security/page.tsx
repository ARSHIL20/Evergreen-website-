import Navigation from '@/components/Navigation';
import Link from 'next/link';

export default function Security() {
  const securityFeatures = [
    {
      title: 'HTTPS everywhere',
      description: 'All traffic is encrypted in transit with TLS 1.3.',
    },
    {
      title: 'Strict security headers',
      description: 'CSP, HSTS, and Permissions-Policy headers protect your data.',
    },
    {
      title: 'Row-level isolation',
      description: 'Every piece of data is scoped to your user ID — no other account can read it.',
    },
    {
      title: 'Hashed webhook signatures',
      description: 'All external integrations verify authenticity with cryptographic signatures.',
    },
    {
      title: 'Zero third-party trackers',
      description: 'We do not send your data to Google Analytics, Facebook Pixel, or any other tracker.',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Security</div>
          <h1 className="text-4xl font-bold text-forest-green mb-4">Your data stays yours.</h1>
          <p className="text-dark-gray text-lg">
            We take security seriously. Here is how we protect your money story.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm mb-8 border-2 border-soft-mint">
          <div className="flex items-start gap-6">
            <div className="text-5xl">🛡️</div>
            <div>
              <h2 className="text-2xl font-bold text-forest-green mb-3">Bank-grade protection</h2>
              <p className="text-dark-gray">
                Every row in our database is isolated to your user account. Even our internal analytics cannot read your personal data.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-forest-green mb-2">{feature.title}</h3>
              <p className="text-dark-gray">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-xl font-semibold text-forest-green mb-4">Have questions?</h2>
          <p className="text-dark-gray mb-6">We are happy to walk you through our security practices in detail.</p>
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
