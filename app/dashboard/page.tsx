'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function Dashboard() {
  const [upiId, setUpiId] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const handlePay = () => {
    alert('Demo: UPI payment initiated (would open UPI app)');
  };

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Dashboard</div>
          <h1 className="text-4xl font-bold text-forest-green">Welcome back.</h1>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-sm text-dark-gray mb-2">Total spent (Nov)</div>
            <div className="text-3xl font-bold text-forest-green">₹42,318</div>
            <div className="text-xs text-accent-green mt-2">+2.3% vs last month</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-sm text-dark-gray mb-2">Transactions</div>
            <div className="text-3xl font-bold text-forest-green">24</div>
            <div className="text-xs text-dark-gray mt-2">3 currencies</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-sm text-dark-gray mb-2">Monthly budget</div>
            <div className="text-3xl font-bold text-forest-green">₹51,200</div>
            <div className="text-xs text-accent-green mt-2">83% used</div>
          </div>
        </div>

        {/* UPI Quick Pay Widget */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8 border border-medium-gray">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-forest-green">UPI Quick Pay</h3>
              <p className="text-sm text-dark-gray mt-1">Pay any UPI ID instantly — we will log it to expenses for you.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-dark-gray mb-2">UPI ID</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="name@upi"
                className="w-full px-4 py-3 rounded-xl border border-medium-gray focus:outline-none focus:ring-2 focus:ring-accent-green"
              />
            </div>
            <div>
              <label className="block text-sm text-dark-gray mb-2">Amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 rounded-xl border border-medium-gray focus:outline-none focus:ring-2 focus:ring-accent-green"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm text-dark-gray mb-2">Note</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What's this for?"
              className="w-full px-4 py-3 rounded-xl border border-medium-gray focus:outline-none focus:ring-2 focus:ring-accent-green"
            />
          </div>
          <div className="flex gap-4">
            <button
              onClick={handlePay}
              className="bg-forest-green text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <span>📱</span> Pay & track
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Link
            href="/expenses"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-soft-mint flex items-center justify-center text-forest-green text-xl mb-4 group-hover:bg-accent-green group-hover:text-white transition-colors">
              📝
            </div>
            <h3 className="font-semibold text-forest-green">Track an expense</h3>
          </Link>
          <Link
            href="/budget"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-soft-mint flex items-center justify-center text-forest-green text-xl mb-4 group-hover:bg-accent-green group-hover:text-white transition-colors">
              🎯
            </div>
            <h3 className="font-semibold text-forest-green">Set a budget</h3>
          </Link>
          <Link
            href="/calculator"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-soft-mint flex items-center justify-center text-forest-green text-xl mb-4 group-hover:bg-accent-green group-hover:text-white transition-colors">
              🧮
            </div>
            <h3 className="font-semibold text-forest-green">Open calculator</h3>
          </Link>
          <Link
            href="/plans"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-soft-mint flex items-center justify-center text-forest-green text-xl mb-4 group-hover:bg-accent-green group-hover:text-white transition-colors">
              ₹
            </div>
            <h3 className="font-semibold text-forest-green">Manage plans</h3>
          </Link>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-forest-green mb-4">Recent transactions</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-medium-gray">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-soft-mint flex items-center justify-center text-forest-green">🍽️</div>
                <div>
                  <div className="font-medium text-forest-green">Dinner at restaurant</div>
                  <div className="text-sm text-dark-gray">Food & Groceries · Nov 25</div>
                </div>
              </div>
              <div className="text-forest-green font-semibold">-₹1,250</div>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-medium-gray">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-soft-mint flex items-center justify-center text-forest-green">🏠</div>
                <div>
                  <div className="font-medium text-forest-green">Rent</div>
                  <div className="text-sm text-dark-gray">Rent · Nov 1</div>
                </div>
              </div>
              <div className="text-forest-green font-semibold">-₹22,000</div>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-medium-gray">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-soft-mint flex items-center justify-center text-forest-green">✈️</div>
                <div>
                  <div className="font-medium text-forest-green">Flight ticket</div>
                  <div className="text-sm text-dark-gray">Travel · Nov 15 · $50 USD</div>
                </div>
              </div>
              <div className="text-forest-green font-semibold">-₹4,108</div>
            </div>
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
