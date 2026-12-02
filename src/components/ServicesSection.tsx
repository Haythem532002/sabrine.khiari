import {
  Activity,
  ArrowRight,
  Bandage,
  Droplet,
  HeartHandshake,
  Syringe,
} from 'lucide-react';
import {
  NURSING_SERVICES,
  type CareTypeOption,
  type NursingService,
} from '../data/nursingData';

interface ServicesSectionProps {
  selectedCareType: CareTypeOption;
  onSelectCare: (careType: CareTypeOption) => void;
}

function ServiceIcon({ name }: { name: NursingService['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#0F766E]';
  switch (name) {
    case 'bandage':
      return <Bandage className={iconClass} aria-hidden="true" />;
    case 'syringe':
      return <Syringe className={iconClass} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={iconClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'heartHandshake':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({
  selectedCareType,
  onSelectCare,
}: ServicesSectionProps) {
  return (
    <section
      id="soins"
      className="py-16 sm:py-20 lg:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-medium text-[#0F766E] mb-2.5">
            Soins &amp; Actes Infirmiers
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4">
            Mes compétences et actes de soins au quotidien
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Sélectionnez l’acte dont vous avez besoin pour pré-remplir automatiquement
            votre demande de rendez-vous ci-dessous. Chaque soin est pratiqué sur
            prescription médicale avec du matériel stérile.
          </p>
        </div>

        {/* Asymmetric 2 + 3 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {NURSING_SERVICES.map((service) => {
            const isSelected =
              selectedCareType === service.formCareType ||
              (service.secondaryCareType !== undefined &&
                selectedCareType === service.secondaryCareType);

            const colSpanClass = service.featured
              ? 'lg:col-span-3'
              : 'lg:col-span-2';

            return (
              <article
                key={service.id}
                className={`${colSpanClass} rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 border ${
                  isSelected
                    ? 'bg-[#F0FDFA] border-[#0F766E]/50'
                    : 'bg-[#F8FAFC] border-slate-200/90 hover:border-[#0F766E]/40'
                }`}
              >
                <div>
                  {/* Card Top Row: Editorial Number + Monochrome Medical Icon */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-heading text-sm font-semibold text-[#0F766E] tabular-nums">
                      {service.number}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center shrink-0">
                      <ServiceIcon name={service.iconName} />
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#1E293B] tracking-tight mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-5">
                    {service.summary}
                  </p>

                  <ul className="space-y-2 mb-7 border-t border-slate-200/80 pt-4">
                    {service.details.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-slate-700 leading-snug flex items-start gap-2.5"
                      >
                        <span
                          className="text-[#0F766E] font-semibold select-none leading-snug"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Footer */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectCare(service.formCareType)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-white hover:bg-[#0F766E] text-[#0F766E] hover:text-white border border-[#0F766E]/30 hover:border-[#0F766E] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
                  >
                    <span>Choisir ce soin</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  {service.secondaryCareType && (
                    <button
                      type="button"
                      onClick={() => onSelectCare(service.secondaryCareType!)}
                      className="text-xs font-medium text-slate-500 hover:text-[#0284C7] underline underline-offset-4 transition-colors py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded"
                    >
                      Ou : {service.secondaryCareType}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
