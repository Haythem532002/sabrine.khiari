import { Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/nursingData';

const FOOTER_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#soins', label: 'Soins & Actes' },
  { href: '#engagements', label: 'Engagements' },
  { href: '#apropos', label: 'À propos' },
  { href: '#rendez-vous', label: 'Prendre Rendez-vous' },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          {/* Column 1: Identity */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span
                className="w-7 h-7 rounded-md bg-[#0F766E] text-white flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg
                  width="15"
                  height="15"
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
              <span className="font-heading text-base font-bold text-white tracking-tight">
                {CONTACT_INFO.fullName}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Infirmière Diplômée d’État &amp; Infirmière Major exerçant à{' '}
              <span className="text-white font-medium">{CONTACT_INFO.hospital}</span>.
              Diplômée de l’{CONTACT_INFO.university}.
            </p>
          </div>

          {/* Column 2: Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-sm font-semibold text-white mb-3">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-heading text-sm font-semibold text-white">
              Coordonnées
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Notice & Copyright */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-xs text-slate-400 leading-relaxed">
          <p className="max-w-3xl">
            <strong className="text-slate-300 font-medium">Mention légale :</strong> Le
            formulaire en ligne permet d’effectuer une demande de rendez-vous qui est
            systématiquement confirmée par appel téléphonique. Les actes techniques sont
            réalisés sur prescription médicale. En cas d’urgence vitale, contactez
            immédiatement le SAMU (190).
          </p>
          <p className="whitespace-nowrap shrink-0 tabular-nums">
            © {currentYear} {CONTACT_INFO.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
