'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function Calculator() {
  const [tab, setTab] = useState<'basic' | 'sip'>('basic');
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  
  // SIP Calculator state
  const [sipInputs, setSipInputs] = useState({ monthly: 5000, rate: 12, years: 10 });

  const handleBasicCalc = (value: string) => {
    if (value === 'C') {
      setDisplay('0');
      setExpression('');
    } else if (value === '=') {
      try {
        const result = eval(expression);
        setDisplay(String(result));
        setExpression(String(result));
      } catch {
        setDisplay('Error');
      }
    } else {
      const newExpression = expression === '' ? value : expression + value;
      setExpression(newExpression);
      setDisplay(newExpression);
    }
  };

  const calculateSip = () => {
    const { monthly, rate, years } = sipInputs;
    const monthlyRate = rate / 100 / 12;
    const months = years * 12;
    const futureValue = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const invested = monthly * months;
    const gain = futureValue - invested;
    return { futureValue, invested, gain };
  };

  const sipResult = calculateSip();

  const addResultAsExpense = () => {
    alert('Demo: Result added as expense (would redirect to expenses with prefilled amount)');
  };

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Calculator</div>
          <h1 className="text-4xl font-bold text-forest-green">Crunch the numbers.</h1>
        </div>

        {/* Tabs */}
        <div className="flex bg-light-gray rounded-full p-1 mb-8 w-fit">
          <button
            onClick={() => setTab('basic')}
            className={`px-8 py-2 rounded-full text-sm font-medium ${
              tab === 'basic' ? 'bg-white shadow text-forest-green' : 'text-dark-gray'
            }`}
          >
            Basic
          </button>
          <button
            onClick={() => setTab('sip')}
            className={`px-8 py-2 rounded-full text-sm font-medium ${
              tab === 'sip' ? 'bg-white shadow text-forest-green' : 'text-dark-gray'
            }`}
          >
            SIP / Compound
          </button>
        </div>

        {tab === 'basic' ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="bg-light-gray rounded-xl p-6 mb-6 text-right">
              <div className="text-sm text-dark-gray mb-2">{expression}</div>
              <div className="text-4xl font-bold text-forest-green">{display}</div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {['C', '(', ')', '/'].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleBasicCalc(btn)}
                  className="py-4 rounded-xl bg-light-gray text-forest-green font-semibold hover:opacity-80 transition-opacity"
                >
                  {btn}
                </button>
              ))}
              {['7', '8', '9', '*'].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleBasicCalc(btn)}
                  className="py-4 rounded-xl bg-light-gray text-forest-green font-semibold hover:opacity-80 transition-opacity"
                >
                  {btn}
                </button>
              ))}
              {['4', '5', '6', '-'].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleBasicCalc(btn)}
                  className="py-4 rounded-xl bg-light-gray text-forest-green font-semibold hover:opacity-80 transition-opacity"
                >
                  {btn}
                </button>
              ))}
              {['1', '2', '3', '+'].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleBasicCalc(btn)}
                  className="py-4 rounded-xl bg-light-gray text-forest-green font-semibold hover:opacity-80 transition-opacity"
                >
                  {btn}
                </button>
              ))}
              {['0', '.', '%', '='].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleBasicCalc(btn)}
                  className={`py-4 rounded-xl font-semibold hover:opacity-80 transition-opacity ${
                    btn === '=' ? 'bg-forest-green text-white' : 'bg-light-gray text-forest-green'
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>
            <button
              onClick={addResultAsExpense}
              className="mt-6 w-full py-3 border border-medium-gray rounded-xl text-dark-gray font-medium hover:bg-light-gray transition-colors flex items-center justify-center gap-2"
            >
              <span>+</span> Add result as expense
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-dark-gray mb-2">Monthly investment (₹)</label>
                    <input
                      type="number"
                      value={sipInputs.monthly}
                      onChange={(e) => setSipInputs({ ...sipInputs, monthly: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dark-gray mb-2">Expected return rate (%)</label>
                    <input
                      type="number"
                      value={sipInputs.rate}
                      onChange={(e) => setSipInputs({ ...sipInputs, rate: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dark-gray mb-2">Time period (years)</label>
                    <input
                      type="number"
                      value={sipInputs.years}
                      onChange={(e) => setSipInputs({ ...sipInputs, years: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                    />
                  </div>
                </div>
              </div>
              <div className="bg-light-gray rounded-xl p-6">
                <div className="text-center mb-6">
                  <div className="text-sm text-dark-gray mb-2">Projected value</div>
                  <div className="text-4xl font-bold text-accent-green">
                    ₹{Math.round(sipResult.futureValue).toLocaleString()}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-dark-gray">Invested amount</span>
                    <span className="font-semibold text-forest-green">
                      ₹{Math.round(sipResult.invested).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-gray">Expected gain</span>
                    <span className="font-semibold text-accent-green">
                      ₹{Math.round(sipResult.gain).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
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
