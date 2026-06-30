'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

type NavChild = { href: string; label: string };
type NavLink = { href: string; label: string; children?: NavChild[] };

const navLinks: NavLink[] = [
  { href: '/', label: 'Home' },
  {
    href: '/services/',
    label: 'Services',
    children: [
      { href: '/services/mopa-airport-taxi/', label: 'Mopa Airport Taxi' },
      { href: '/services/dabolim-airport-taxi/', label: 'Dabolim Airport Taxi' },
      { href: '/services/railway-transfers/', label: 'Railway Transfers' },
      { href: '/services/tempo-traveller-hire/', label: 'Tempo Traveller Hire' },
    ],
  },
  {
    href: '/sightseeing/',
    label: 'Sightseeing',
    children: [
      { href: '/sightseeing/north-goa/', label: 'North Goa Tour' },
      { href: '/sightseeing/south-goa/', label: 'South Goa Tour' },
      { href: '/sightseeing/dudhsagar/', label: 'Dudhsagar Waterfall' },
    ],
  },
  { href: '/fleet/', label: 'Fleet' },
  { href: '/about/', label: 'About' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0" aria-label="EzyGoa Taxi Services – Home">
            <img
              src="/images/EzyGoa-Taxi-Services-Logo.svg"
              alt="EzyGoa Taxi Services"
              className="h-12 w-auto"
              width={48}
              height={48}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation" ref={dropdownRef}>
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="relative">
                  <button
                    type="button"
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-700 hover:text-brand-navy hover:bg-brand-light rounded-lg transition-all duration-200"
                    onClick={() => setActiveDropdown(activeDropdown === link.href ? null : link.href)}
                    aria-expanded={activeDropdown === link.href}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <svg
                      className={`w-3.5 h-3.5 transition-transform ${activeDropdown === link.href ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {activeDropdown === link.href && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-slate-100 py-1.5 z-50">
                      <Link
                        href={link.href}
                        className="block px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-light transition-colors border-b border-slate-100 mb-1"
                        onClick={() => setActiveDropdown(null)}
                      >
                        All {link.label}
                      </Link>
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-slate-700 hover:text-brand-navy hover:bg-brand-light transition-colors"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-brand-navy hover:bg-brand-light rounded-lg transition-all duration-200"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+917406008393"
              className="flex items-center gap-2 text-brand-navy font-semibold hover:text-brand-blue transition-colors"
              aria-label="Call EzyGoa Taxi Services"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="text-sm">+91-7406008393</span>
            </a>
            <Link href="/contact/" className="btn-primary text-sm py-2.5">
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-brand-light transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-white border-t border-slate-100 shadow-lg">
          <nav className="px-4 py-3 space-y-1" aria-label="Mobile navigation">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href}>
                  <button
                    type="button"
                    className="flex items-center justify-between w-full px-4 py-3 text-base font-medium text-slate-700 hover:text-brand-navy hover:bg-brand-light rounded-lg transition-all"
                    onClick={() => setMobileExpanded(mobileExpanded === link.href ? null : link.href)}
                  >
                    {link.label}
                    <svg
                      className={`w-4 h-4 transition-transform ${mobileExpanded === link.href ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {mobileExpanded === link.href && (
                    <div className="pl-4 space-y-1 mt-1">
                      <Link
                        href={link.href}
                        className="block px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-light rounded-lg transition-all"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        All {link.label}
                      </Link>
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-slate-600 hover:text-brand-navy hover:bg-brand-light rounded-lg transition-all"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-brand-navy hover:bg-brand-light rounded-lg transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <a
                href="tel:+917406008393"
                className="flex items-center gap-2 px-4 py-3 text-brand-navy font-semibold hover:bg-brand-light rounded-lg transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call: +91-7406008393
              </a>
              <Link
                href="/contact/"
                className="btn-primary w-full text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
