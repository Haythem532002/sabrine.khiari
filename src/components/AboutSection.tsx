import { useState } from 'react';
import { BriefcaseMedical, CalendarCheck2, GraduationCap, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../data/nursingData';

const CARE_KIT_ILLUSTRATION_SRC =
  '/src/assets/images/clinical_care_kit_1796203716216.jpg';

export function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="apropos"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Visual + Verified Career & Education Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/90 flex-1 flex flex-col">
              <div className="relative aspect-[4/3] w-full bg-[#F0FDFA]">
                {!imageFailed ? (
                  <img
                    src={CARE_KIT_ILLUSTRATION_SRC}
                    alt="Matériel de soins infirmiers stérile et organisé : trousse médicale, stéthoscope, pansements et tensiomètre"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1]/50">
                    <BriefcaseMedical
                      className="w-12 h-12 text-[#0F766E] mb-3"
                      aria-hidden="true"
                    />
                    <p className="font-heading font-semibold text-[#1E293B]">
                      Protocoles hospitaliers &amp; matériel stérile
                    </p>
                  </div>
                )}
              </div>

              {/* Verified Credentials Block */}
              <div className="p-6 divide-y divide-slate-200/80">
                <div className="pb-4 flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center shrink-0 mt-0.5">
                    <BriefcaseMedical
                      className="w-4 h-4 text-[#0F766E]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-[#1E293B]">
                      Infirmière Major — Hôpital Kassab
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 tabular-nums mt-0.5">
                      Depuis le {CONTACT_INFO.experienceSince} · {CONTACT_INFO.experienceDuration}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap
                      className="w-4 h-4 text-[#0F766E]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-[#1E293B]">
                      {CONTACT_INFO.university}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Diplôme d’État en Sciences Infirmières
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin
                      className="w-4 h-4 text-[#0F766E]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-[#1E293B]">
                      Zone d’exercice
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Hôpital Kassab &amp; soins infirmiers sur rendez-vous (Grand Tunis / Manouba)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Clinical Approach */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#0F766E] mb-2.5">
              À propos de Sabrine Khiari
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-6">
              La rigueur clinique de l’Hôpital Kassab, alliée à une présence humaine
            </h2>

            <div className="space-y-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              <p>
                Diplômée de l’<strong className="font-semibold text-[#1E293B]">Université Centrale</strong>{' '}
                et exerçant en tant qu’<strong className="font-semibold text-[#1E293B]">Infirmière Major</strong>{' '}
                au sein de l’<strong className="font-semibold text-[#1E293B]">Hôpital Kassab</strong>{' '}
                depuis le 17 juin 2020, j’accompagne au quotidien des patients nécessitant des
                soins techniques exigeants, en particulier dans les suites opératoires et
                orthopédiques.
              </p>

              <p>
                Au fil de plus de six années de pratique hospitalière, j’ai acquis une
                maîtrise approfondie des pansements complexes, de la prévention des
                infections nosocomiales, de la gestion de la douleur et de la coordination
                des soins. Cette expérience me permet aujourd’hui de vous offrir un suivi
                infirmier structuré, sécurisant et parfaitement conforme aux prescriptions
                de votre médecin traitant ou de votre chirurgien.
              </p>

              <p>
                Convaincue qu’un soin réussi repose autant sur la précision du geste que sur
                la qualité de la relation, je prends le temps d’écouter chaque patient, de
                répondre aux questions de la famille et d’assurer une continuité fiable d’un
                rendez-vous à l’autre.
              </p>
            </div>

            {/* Quiet Clinical Commitments List */}
            <dl className="mt-8 pt-8 border-t border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
              <div>
                <dt className="font-heading text-sm font-bold text-[#1E293B] mb-1">
                  Suivi post-opératoire &amp; orthopédique
                </dt>
                <dd className="text-sm text-slate-600 leading-relaxed">
                  Surveillance attentive des cicatrices, ablation de fils ou d’agrafes et
                  prévention des complications après chirurgie.
                </dd>
              </div>
              <div>
                <dt className="font-heading text-sm font-bold text-[#1E293B] mb-1">
                  Communication claire avec les proches
                </dt>
                <dd className="text-sm text-slate-600 leading-relaxed">
                  Conseils pratiques d’hygiène, préparation de l’ordonnance et rappel
                  téléphonique avant chaque passage.
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href="#rendez-vous"
                className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[46px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-heading font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Planifier un soin avec Sabrine</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
