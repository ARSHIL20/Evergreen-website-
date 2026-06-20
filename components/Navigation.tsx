'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

// Guest links (before sign-in)
const guestLinks = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
  { name: 'Security', href: '/security' },
  { name: 'Why Evergreen?', href: '/why-evergreen' },
];

// Authenticated links (after sign-in)
const authLinks = [
  { name: 'Home', href: '/' },
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Expenses', href: '/expenses' },
  { name: 'Budget', href: '/budget' },
  { name: 'Calculator', href: '/calculator' },
  { name: 'Plans', href: '/plans' },
  { name: 'How it works', href: '/how-it-works' },
  { name: 'Blog', href: '/blog' },
  { name: 'Why Evergreen?', href: '/why-evergreen' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isAuthenticated] = useState(true); // Default to authenticated for demo
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = isAuthenticated ? authLinks : guestLinks;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-2xl font-bold text-forest-green flex items-center gap-2 transition-transform hover:scale-105">
              <span className="text-3xl">🌿</span>
              <span className="hidden sm:inline">Evergreen</span>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  pathname === link.href
                    ? 'bg-soft-mint text-forest-green shadow-sm'
                    : 'text-dark-gray hover:text-forest-green hover:bg-light-gray'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated ? (
              <Link
                href="/profile"
                className="flex items-center gap-2 bg-accent-green text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all duration-200 hover:shadow-md"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  👤
                </div>
                Profile
              </Link>
            ) : (
              <Link
                href="/profile"
                className="bg-accent-green text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all duration-200 hover:shadow-md"
              >
                Sign in
              </Link>
            )}
          </div>
          
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-light-gray text-forest-green"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-medium-gray animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  pathname === link.href
                    ? 'bg-soft-mint text-forest-green'
                    : 'text-dark-gray hover:text-forest-green hover:bg-light-gray'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated ? (
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center bg-accent-green text-white px-4 py-3 rounded-xl text-sm font-medium hover:opacity-90"
              >
                Profile
              </Link>
            ) : (
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center bg-accent-green text-white px-4 py-3 rounded-xl text-sm font-medium hover:opacity-90"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
