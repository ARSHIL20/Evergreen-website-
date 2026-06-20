'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function Profile() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Profile</div>
          <h1 className="text-4xl font-bold text-forest-green">Your account.</h1>
        </div>

        <div className="space-y-8">
          {/* Profile Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-forest-green mb-4">Profile</h2>
            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 rounded-full bg-soft-mint flex items-center justify-center text-4xl text-forest-green">
                👤
              </div>
              <div>
                <div className="text-xl font-semibold text-forest-green">Demo User</div>
                <div className="text-dark-gray">demo@evergreen.app</div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-dark-gray mb-2">Name</label>
                <input
                  type="text"
                  value="Demo User"
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-gray mb-2">Email</label>
                <input
                  type="email"
                  value="demo@evergreen.app"
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                />
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-forest-green mb-4">Settings</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-dark-gray mb-2">Language</label>
                <select className="w-full px-4 py-3 rounded-xl border border-medium-gray">
                  <option>English</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dark-gray mb-2">Theme</label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
                  className="w-full px-4 py-3 rounded-xl border border-medium-gray"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-forest-green mb-4">Security</h2>
            <button className="px-6 py-3 border border-medium-gray rounded-xl text-dark-gray font-medium hover:bg-light-gray transition-colors">
              Change password
            </button>
          </div>

          {/* Data */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-forest-green mb-4">Data</h2>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 border border-medium-gray rounded-xl text-dark-gray font-medium hover:bg-light-gray transition-colors">
                Export data (CSV)
              </button>
              <button className="px-6 py-3 border border-red-300 rounded-xl text-red-600 font-medium hover:bg-red-50 transition-colors">
                Delete account
              </button>
            </div>
          </div>

          {/* Sign Out */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <button className="px-6 py-3 bg-forest-green text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              Sign out
            </button>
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
