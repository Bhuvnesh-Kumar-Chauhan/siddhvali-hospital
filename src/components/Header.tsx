'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/LanguageContext';

export default function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 12);
      if (currentScroll > lastScroll.current && currentScroll > 140) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScroll.current = Math.max(currentScroll, 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/departments', label: 'Departments' },
    { href: '/doctors', label: 'Doctors' },
    { href: '/pharmacy', label: 'Pharmacy' },
    { href: '/facilities', label: 'Facilities' },
    { href: '/emergency', label: 'Emergency' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={`site-header${scrolled ? ' scrolled' : ''}${hidden ? ' header-hidden' : ''}`}
      id="siteHeader"
    >
      <div className="container nav-shell">
        <Link className="brand" href="/" aria-label="Siddhbali Hospital home">
          <span className="brand-mark" aria-hidden="true">
            <img src="/logo.jpeg" alt="Siddhbali Hospital logo" width={52} height={52} style={{ borderRadius: '1rem', objectFit: 'cover' }} />
          </span>
          <span className="brand-copy">
            <strong>Siddhbali Hospital</strong>
            <span>Devki Nandan Group</span>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              data-page-link
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="lang-toggle" onClick={toggleLang} aria-label={`Switch language to ${lang === 'hi' ? 'EN' : 'Hindi'}`}>
            {lang === 'hi' ? 'हिंदी' : 'EN'}
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          <div className="desktop-nav-hover">
            <button className="btn btn-secondary desktop-menu-trigger">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
              Menu
            </button>
            <div className="desktop-dropdown">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`desktop-dropdown-link${isActive(item.href) ? ' active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link className="btn btn-secondary nav-cta" href="/contact#appointment-block">Book Appointment</Link>
          <Link className="btn btn-danger nav-cta" href="/emergency">Emergency Call</Link>
          <button
            className="menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobileMenu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen(v => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
      <div className={`container mobile-panel${mobileOpen ? ' open' : ''}`} id="mobileMenu">
        <div className="mobile-panel-inner">
          {navItems.map(item => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          <Link className="btn btn-primary" href="/contact#appointment-block">Book Appointment</Link>
          <Link className="btn btn-danger" href="/emergency">Emergency Call</Link>
        </div>
      </div>
    </header>
  );
}
