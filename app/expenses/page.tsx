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

const currencies = [
  { code: 'INR', symbol: '₹', label: 'Indian Rupee' },
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'EUR', symbol: '€', label: 'Euro' },
  { code: 'GBP', symbol: '£', label: 'British Pound' },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen' },
  { code: 'AED', symbol: 'د.إ', label: 'UAE Dirham' },
  { code: 'AUD', symbol: 'A$', label: 'Australian Dollar' },
  { code: 'BDT', symbol: '৳', label: 'Bangladeshi Taka' },
  { code: 'BHD', symbol: 'ب.د', label: 'Bahraini Dinar' },
  { code: 'BRL', symbol: 'R$', label: 'Brazilian Real' },
  { code: 'CAD', symbol: 'C$', label: 'Canadian Dollar' },
  { code: 'CHF', symbol: 'CHF', label: 'Swiss Franc' },
  { code: 'CNY', symbol: '¥', label: 'Chinese Yuan' },
  { code: 'CZK', symbol: 'Kč', label: 'Czech Koruna' },
  { code: 'DKK', symbol: 'kr', label: 'Danish Krone' },
  { code: 'EGP', symbol: 'E£', label: 'Egyptian Pound' },
  { code: 'HKD', symbol: 'HK$', label: 'Hong Kong Dollar' },
  { code: 'HUF', symbol: 'Ft', label: 'Hungarian Forint' },
  { code: 'IDR', symbol: 'Rp', label: 'Indonesian Rupiah' },
  { code: 'ILS', symbol: '₪', label: 'Israeli Shekel' },
  { code: 'KRW', symbol: '₩', label: 'South Korean Won' },
  { code: 'KWD', symbol: 'KD', label: 'Kuwaiti Dinar' },
  { code: 'LKR', symbol: 'Rs', label: 'Sri Lankan Rupee' },
  { code: 'MXN', symbol: '$', label: 'Mexican Peso' },
  { code: 'MYR', symbol: 'RM', label: 'Malaysian Ringgit' },
  { code: 'NGN', symbol: '₦', label: 'Nigerian Naira' },
  { code: 'NOK', symbol: 'kr', label: 'Norwegian Krone' },
  { code: 'NZD', symbol: 'NZ$', label: 'New Zealand Dollar' },
  { code: 'OMR', symbol: 'OMR', label: 'Omani Rial' },
  { code: 'PHP', symbol: '₱', label: 'Philippine Peso' },
  { code: 'PKR', symbol: 'Rs', label: 'Pakistani Rupee' },
  { code: 'PLN', symbol: 'zł', label: 'Polish Zloty' },
  { code: 'QAR', symbol: 'QR', label: 'Qatari Rial' },
  { code: 'RON', symbol: 'lei', label: 'Romanian Leu' },
  { code: 'RUB', symbol: '₽', label: 'Russian Ruble' },
  { code: 'SAR', symbol: 'SR', label: 'Saudi Riyal' },
  { code: 'SEK', symbol: 'kr', label: 'Swedish Krona' },
  { code: 'SGD', symbol: 'S$', label: 'Singapore Dollar' },
  { code: 'THB', symbol: '฿', label: 'Thai Baht' },
  { code: 'TRY', symbol: '₺', label: 'Turkish Lira' },
  { code: 'TWD', symbol: 'NT$', label: 'Taiwanese Dollar' },
  { code: 'UAH', symbol: '₴', label: 'Ukrainian Hryvnia' },
  { code: 'VND', symbol: '₫', label: 'Vietnamese Dong' },
  { code: 'ZAR', symbol: 'R', label: 'South African Rand' },
  { code: 'NPR', symbol: 'Rs', label: 'Nepalese Rupee' },
  { code: 'BOB', symbol: 'Bs.', label: 'Bolivian Boliviano' },
  { code: 'COP', symbol: '$', label: 'Colombian Peso' },
  { code: 'PEN', symbol: 'S/', label: 'Peruvian Sol' },
  { code: 'CLP', symbol: '$', label: 'Chilean Peso' },
  { code: 'ARS', symbol: '$', label: 'Argentine Peso' },
  { code: 'MAD', symbol: 'د.م.', label: 'Moroccan Dirham' },
];

export default function Expenses() {
  const [viewCurrency, setViewCurrency] = useState('INR');
  const [expenses, setExpenses] = useState([
    { id: 1, currency: 'INR', amount: 1250, category: 'Food & Groceries', note: 'Groceries', date: '2026-11-25' },
    { id: 2, currency: 'USD', amount: 50, category: 'Travel', note: 'Flight ticket', date: '2026-11-15' },
    { id: 3, currency: 'INR', amount: 22000, category: 'Rent', note: 'November rent', date: '2026-11-01' },
  ]);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingExpense, setEditingExpense] = useState({
    currency: 'INR', amount: '', category: 'Food & Groceries', note: '', date: new Date().toISOString().split('T')[0] });

  const handleStartEdit = (expense: typeof expenses[0]) => {
    setEditingId(expense.id);
    setEditingExpense({
      currency: expense.currency,
      amount: String(expense.amount),
      category: expense.category,
      note: expense.note,
      date: expense.date
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId === null) return;
    setExpenses(expenses.map(exp => 
      exp.id === editingId 
        ? { ...exp, ...editingExpense, amount: Number(editingExpense.amount) } 
        : exp
    ));
    setEditingId(null);
    setEditingExpense({ currency: 'INR', amount: '', category: 'Food & Groceries', note: '', date: new Date().toISOString().split('T')[0] });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingExpense({ currency: 'INR', amount: '', category: 'Food & Groceries', note: '', date: new Date().toISOString().split('T')[0] });
  };

  const [newExpense, setNewExpense] = useState({
    currency: 'INR', amount: '', category: 'Food & Groceries', note: '', date: new Date().toISOString().split('T')[0] });

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    setExpenses([...expenses, { ...newExpense, id: expenses.length + 1, amount: Number(newExpense.amount) }]);
    setNewExpense({ currency: 'INR', amount: '', category: 'Food & Groceries', note: '', date: new Date().toISOString().split('T')[0] });
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Expenses</div>
            <h1 className="text-4xl font-bold text-forest-green">Track every rupee.</h1>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <label className="text-sm text-dark-gray">View in</label>
            <select
              value={viewCurrency}
              onChange={(e) => setViewCurrency(e.target.value)}
              className="px-4 py-2 rounded-xl border border-medium-gray bg-white"
            >
              {currencies.map(curr => (
                <option key={curr.code} value={curr.code}>{curr.code} ({curr.symbol})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Add/Edit Expense Form */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <form onSubmit={editingId ? handleSaveEdit : handleAddExpense}>
            <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div>
                <label className="block text-sm text-dark-gray mb-2">Currency</label>
                <select
                  value={editingId ? editingExpense.currency : newExpense.currency}
                  onChange={(e) => editingId 
                    ? setEditingExpense({ ...editingExpense, currency: e.target.value }) 
                    : setNewExpense({ ...newExpense, currency: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                >
                  {currencies.map(curr => (
                    <option key={curr.code} value={curr.code}>{curr.symbol} {curr.code}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-dark-gray mb-2">Amount</label>
                <input
                  type="number"
                  value={editingId ? editingExpense.amount : newExpense.amount}
                  onChange={(e) => editingId 
                    ? setEditingExpense({ ...editingExpense, amount: e.target.value }) 
                    : setNewExpense({ ...newExpense, amount: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-dark-gray mb-2">Category</label>
                <select
                  value={editingId ? editingExpense.category : newExpense.category}
                  onChange={(e) => editingId 
                    ? setEditingExpense({ ...editingExpense, category: e.target.value }) 
                    : setNewExpense({ ...newExpense, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-dark-gray mb-2">Note</label>
                <input
                  type="text"
                  value={editingId ? editingExpense.note : newExpense.note}
                  onChange={(e) => editingId 
                    ? setEditingExpense({ ...editingExpense, note: e.target.value }) 
                    : setNewExpense({ ...newExpense, note: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                  placeholder="What is this for?"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-gray mb-2">Date</label>
                <input
                  type="date"
                  value={editingId ? editingExpense.date : newExpense.date}
                  onChange={(e) => editingId 
                    ? setEditingExpense({ ...editingExpense, date: e.target.value }) 
                    : setNewExpense({ ...newExpense, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                  required
                />
              </div>
              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-forest-green text-white px-6 py-3 rounded-xl font-medium"
                >
                  {editingId ? 'Save' : '+ Add'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-6 py-3 rounded-xl border border-medium-gray text-dark-gray font-medium hover:bg-light-gray"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Expenses List */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="space-y-4">
            {expenses.map((expense) => (
              <div key={expense.id} className={`flex items-center justify-between py-4 border-b border-medium-gray last:border-0 ${editingId === expense.id ? 'bg-soft-mint/30 -mx-6 px-6 rounded-xl' : ''}`}>
                <div className="flex-1">
                  <div className="font-semibold text-forest-green">{expense.note || expense.category}</div>
                  <div className="text-sm text-dark-gray">{expense.date} · {expense.category}</div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-xl font-bold text-forest-green">
                    {(() => {
                      const curr = currencies.find(c => c.code === expense.currency);
                      return `${curr?.symbol || '₹'}${expense.amount.toLocaleString()}`;
                    })()}
                    {expense.currency !== 'INR' && (
                      <span className="text-sm text-dark-gray ml-2">≈ ₹{Math.round(expense.amount * 83).toLocaleString()}</span>
                    )}
                  </div>
                  <button
                    onClick={() => handleDeleteExpense(expense.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    🗑️
                  </button>
                  <button
                    onClick={() => handleStartEdit(expense)}
                    className="text-dark-gray hover:text-forest-green"
                  >
                    ✏️
                  </button>
                </div>
              </div>
            ))}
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
