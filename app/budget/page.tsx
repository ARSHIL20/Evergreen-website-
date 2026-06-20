'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { useState } from 'react';

const categories = [
  'Food & Groceries',
  'Rent',
  'Mortgage',
  'Utilities (Electricity)',
  'Utilities (Water)',
  'Utilities (Gas)',
  'Internet',
  'Phone',
  'Transportation (Public)',
  'Fuel',
  'Car Maintenance',
  'Insurance (Health)',
  'Insurance (Auto)',
  'Insurance (Home)',
  'Healthcare',
  'Education',
  'Books & Supplies',
  'Childcare',
  'Pet Expenses',
  'Clothing',
  'Personal Care',
  'Entertainment (Movies)',
  'Dining Out',
  'Cafes',
  'Alcohol & Bars',
  'Travel (Flights)',
  'Travel (Hotels)',
  'Vacation',
  'Shopping (Electronics)',
  'Shopping (Home)',
  'Subscriptions (Netflix)',
  'Subscriptions (Spotify)',
  'Gym & Fitness',
  'Hobbies',
  'Gifts & Donations',
  'Taxes',
  'Savings',
  'Investments',
  'Debt Repayment',
  'Home Improvement',
  'Repairs',
  'Laundry',
  'Parking & Tolls',
  'Office Supplies',
  'Child Activities',
  'Senior Care',
  'Miscellaneous',
];

export default function Budget() {
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [budgets, setBudgets] = useState([
    { id: 1, category: 'Food & Groceries', cap: 10000, spent: 8210 },
    { id: 2, category: 'Rent', cap: 22000, spent: 22000 },
    { id: 3, category: 'Travel', cap: 5000, spent: 4108 },
  ]);

  const [newBudget, setNewBudget] = useState({ category: 'Food & Groceries', cap: '' });

  const handleAddBudget = (e: React.FormEvent) => {
    e.preventDefault();
    setBudgets([...budgets, { ...newBudget, id: budgets.length + 1, cap: Number(newBudget.cap), spent: 0 }]);
    setNewBudget({ category: 'Food & Groceries', cap: '' });
  };

  const totalCap = budgets.reduce((sum, b) => sum + b.cap, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Budgets</div>
            <h1 className="text-4xl font-bold text-forest-green">Plan your spending.</h1>
          </div>
          <div className="flex bg-light-gray rounded-full p-1 mt-4 md:mt-0">
            <button
              onClick={() => setPeriod('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium ${
                period === 'monthly' ? 'bg-white shadow text-forest-green' : 'text-dark-gray'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setPeriod('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-medium ${
                period === 'yearly' ? 'bg-white shadow text-forest-green' : 'text-dark-gray'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-dark-gray mb-2">Total budget</div>
              <div className="text-3xl font-bold text-forest-green">₹{totalCap.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm text-dark-gray mb-2">Spent so far</div>
              <div className="text-3xl font-bold text-forest-green">₹{totalSpent.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm text-dark-gray mb-2">Remaining</div>
              <div className="text-3xl font-bold text-accent-green">₹{(totalCap - totalSpent).toLocaleString()}</div>
            </div>
          </div>
          <div className="mt-6">
            <div className="w-full bg-medium-gray rounded-full h-3">
              <div
                className="bg-accent-green h-3 rounded-full"
                style={{ width: `${(totalSpent / totalCap) * 100}%` }}
              ></div>
            </div>
            <div className="text-sm text-dark-gray mt-2">{Math.round((totalSpent / totalCap) * 100)}% used</div>
          </div>
        </div>

        {/* Add Budget Form */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <form onSubmit={handleAddBudget}>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-dark-gray mb-2">Category</label>
                <select
                  value={newBudget.category}
                  onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-dark-gray mb-2">Budget cap (₹)</label>
                <input
                  type="number"
                  value={newBudget.cap}
                  onChange={(e) => setNewBudget({ ...newBudget, cap: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                  placeholder="0"
                  required
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-forest-green text-white px-6 py-3 rounded-xl font-medium"
                >
                  + Create budget
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Budgets List */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="space-y-6">
            {budgets.map((budget) => {
              const percentage = (budget.spent / budget.cap) * 100;
              const isOver = percentage > 100;
              return (
                <div key={budget.id} className="border-b border-medium-gray pb-6 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-semibold text-forest-green">{budget.category}</div>
                    <div className="text-sm text-dark-gray">
                      ₹{budget.spent.toLocaleString()} / ₹{budget.cap.toLocaleString()}
                    </div>
                  </div>
                  <div className="w-full bg-medium-gray rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${isOver ? 'bg-red-500' : 'bg-accent-green'}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-dark-gray mt-2">
                    {Math.round(percentage)}% used
                    {percentage >= 70 && percentage < 90 && ' ⚠️ Gentle reminder'}
                    {percentage >= 90 && !isOver && ' ⚠️ Almost there'}
                    {isOver && ' 🔴 Over budget'}
                  </div>
                </div>
              );
            })}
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
