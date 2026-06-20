'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function Plans() {
  const [userTokens, setUserTokens] = useState(0);
  const [demoMode] = useState(true);

  const plans = [
    {
      name: 'Seed',
      price: 'Free',
      tokenAward: 0,
      features: [
        'INR-only tracking',
        'Basic calculator',
        'Blog access',
        '1 budget category',
      ],
    },
    {
      name: 'Spark',
      price: '₹29 / month',
      tokenAward: 290,
      features: [
        'Everything in Seed',
        '50+ currencies',
        'UPI Quick Pay',
        'Unlimited budgets',
      ],
      popular: true,
    },
    {
      name: 'Grow',
      price: '₹49 / month',
      tokenAward: 490,
      features: [
        'Everything in Spark',
        'Yearly budgets',
        'SIP calculator',
        'CSV export',
      ],
    },
    {
      name: 'Pro',
      price: '₹99 / month',
      tokenAward: 990,
      features: [
        'Everything in Grow',
        'Email reports',
        'Priority support',
        'Early access',
      ],
    },
  ];

  const handleSubscribe = (plan: typeof plans[0]) => {
    if (demoMode) {
      setUserTokens(plan.tokenAward);
      alert(`Demo mode: Awarded ${plan.tokenAward} tokens! All ${plan.name} features unlocked.`);
    } else {
      alert('Live mode: Would open Razorpay checkout');
    }
  };

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Plans</div>
          <h1 className="text-4xl font-bold text-forest-green mb-4">Choose your growth path.</h1>
          <p className="text-dark-gray max-w-2xl mx-auto">
            Start free, upgrade when you are ready. Demo mode uses virtual tokens — no real money changes hands.
          </p>
          {demoMode && (
            <div className="mt-6 inline-flex items-center gap-2 bg-soft-mint text-forest-green px-4 py-2 rounded-full text-sm">
              <span>🌐</span> Demo mode active · Tokens: {userTokens}
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl p-6 shadow-sm border-2 ${
                plan.popular ? 'border-accent-green' : 'border-transparent'
              }`}
            >
              {plan.popular && (
                <div className="text-xs bg-accent-green text-white px-3 py-1 rounded-full inline-block mb-4">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold text-forest-green mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold text-forest-green mb-6">{plan.price}</div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-dark-gray">
                    <span className="text-accent-green">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSubscribe(plan)}
                className={`w-full py-3 rounded-xl font-semibold transition-opacity ${
                  plan.popular
                    ? 'bg-forest-green text-white'
                    : 'bg-light-gray text-forest-green hover:bg-soft-mint'
                }`}
              >
                {demoMode ? `Get ${plan.tokenAward} tokens (demo)` : 'Subscribe'}
              </button>
            </div>
          ))}
        </div>

        {/* Payment History Placeholder */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-forest-green mb-4">Payment history</h3>
          <div className="text-center py-12 text-dark-gray">
            Payment history will appear here after your first transaction.
          </div>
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
