import { useState } from 'react';
import { ArrowDownRight, CalendarCheck2 } from 'lucide-react';
import { CONTACT_INFO, HERO_PROOF_METRICS } from '../data/nursingData';

const HERO_ILLUSTRATION_SRC = '/src/assets/images/hero_nurse_sabrine_1796203714131.jpg';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="accueil"
      className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#F8FAFC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Clinical Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#0F766E] mb-5">
              <span>Infirmière Major</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>{CONTACT_INFO.hospital}</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>{CONTACT_INFO.university}</span>
            </div>

            <h1 className="font-heading text-[clamp(2.15rem,4vw,3.35rem)] font-bold text-[#1E293B] leading-[1.12] tracking-tight mb-6 max-w-2xl">
              Des soins infirmiers professionnels, humains et ponctuels à votre écoute.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              Exerçant comme Infirmière Major au sein de{' '}
              <strong className="font-semibold text-[#1E293B]">l’Hôpital Kassab</strong> depuis
              juin 2020, Sabrine Khiari met son expertise clinique hospitalière au service de vos
              soins personnalisés : pansements techniques, injections, perfusions, prélèvements et
              suivi post-opératoire dans le respect absolu de l’asepsie et des horaires convenus.
            </p>

            {/* Primary CTA + Secondary Quiet Anchor */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#rendez-vous"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-heading font-semibold text-base transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <CalendarCheck2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Prendre rendez-vous maintenant</span>
              </a>

              <a
                href="#soins"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl text-[#1E293B] hover:text-[#0F766E] font-medium text-base transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <span>Découvrir les soins</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Bespoke Warm Editorial Nurse Illustration */}
          <div className="lg:col-span-5 flex">
            <figure className="w-full rounded-2xl overflow-hidden bg-[#F0FDFA] border border-[#CCFBF1] flex flex-col">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] lg:min-h-0 bg-[#F0FDFA]">
                {!imageFailed ? (
                  <img
                    src={HERO_ILLUSTRATION_SRC}
                    alt="Illustration moderne et chaleureuse de Sabrine Khiari, infirmière diplômée d'État souriante en blouse médicale avec stéthoscope et badge"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1]/60">
                    <svg
                      width="136"
                      height="136"
                      viewBox="0 0 160 160"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="mb-4"
                    >
                      <circle cx="80" cy="80" r="72" fill="#CCFBF1" />
                      <circle cx="80" cy="58" r="24" fill="#FDE2C8" />
                      <path
                        d="M54 56C54 38 66 28 80 28C94 28 106 38 106 56C100 48 92 44 80 44C68 44 60 48 54 56Z"
                        fill="#3B251B"
                      />
                      <path
                        d="M42 138C45 106 60 94 80 94C100 94 115 106 118 138H42Z"
                        fill="#FFFFFF"
                        stroke="#0F766E"
                        strokeWidth="3"
                      />
                      <path d="M68 94L80 120L92 94H68Z" fill="#0F766E" />
                      <path
                        d="M64 96C64 114 72 122 80 122C88 122 96 114 96 96"
                        stroke="#1E293B"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="96" cy="116" r="5" fill="#0284C7" />
                      <path
                        d="M72 64C75 68 85 68 88 64"
                        stroke="#1E293B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="font-heading font-semibold text-[#0F766E]">
                      Sabrine Khiari · Soins Infirmiers
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="px-5 py-3.5 bg-white border-t border-[#CCFBF1] flex items-center justify-between gap-4 text-xs sm:text-sm">
                <span className="font-semibold text-[#1E293B] truncate">
                  Sabrine Khiari
                </span>
                <span className="text-slate-500 whitespace-nowrap shrink-0">
                  Infirmière Diplômée d’État · Tunisie
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Clinical Proof Strip */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-slate-200/90 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
          {HERO_PROOF_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1">
              <p className="font-heading text-xl sm:text-2xl font-bold text-[#0F766E] tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="text-sm text-slate-600 leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
