import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/nursingData';

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#soins', label: 'Soins & Actes' },
  { href: '#engagements', label: 'Engagements' },
  { href: '#apropos', label: 'À propos' },
  { href: '#rendez-vous', label: 'Prendre Rendez-vous' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90'
          : 'bg-[#F8FAFC]/90 backdrop-blur-sm border-b border-slate-200/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#accueil"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 rounded-md"
          aria-label="Sabrine Khiari — Soins Infirmiers, retour à l'accueil"
        >
          <span
            className="w-8 h-8 rounded-lg bg-[#0F766E] text-white flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 4H14V10H20V14H14V20H10V14H4V10H10V4Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="font-heading text-base font-bold tracking-tight text-[#1E293B]">
            Sabrine Khiari
          </span>
          <span className="hidden sm:inline text-slate-300 font-normal" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline text-sm font-medium text-[#0F766E]">
            Soins Infirmiers
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-[#0F766E] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0F766E]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary quick-call action + mobile menu button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-[#0F766E] hover:border-[#0F766E]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-base font-medium text-[#1E293B] hover:text-[#0F766E] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
