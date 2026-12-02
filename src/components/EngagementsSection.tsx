import { Building2, Clock, Heart, ShieldCheck } from 'lucide-react';
import { ENGAGEMENT_PILLARS, type EngagementPillar } from '../data/nursingData';

function PillarIcon({ name }: { name: EngagementPillar['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#0F766E]';
  switch (name) {
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'hospital':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <Heart className={iconClass} aria-hidden="true" />;
  }
}

export function EngagementsSection() {
  return (
    <section
      id="engagements"
      className="py-16 sm:py-20 lg:py-24 bg-[#F0FDFA] border-b border-[#CCFBF1]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F766E] mb-2.5">
              Engagements &amp; Professionnalisme
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight">
              Pourquoi me faire confiance ?
            </h2>
          </div>
          <p className="text-base text-slate-600 max-w-md leading-relaxed">
            La même exigence d’hygiène, de sécurité clinique et d’attention
            qu’en milieu hospitalier, adaptée à votre rythme et à votre confort.
          </p>
        </div>

        {/* 4-Pillar Clean Hairline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENGAGEMENT_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl bg-white border border-[#CCFBF1] p-6 sm:p-7 flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="w-11 h-11 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center shrink-0">
                  <PillarIcon name={pillar.iconName} />
                </span>
                <span className="font-heading text-xs font-semibold text-slate-400 tabular-nums">
                  {pillar.number}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-[#1E293B] tracking-tight mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
