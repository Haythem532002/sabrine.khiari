import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  CARE_TYPE_OPTIONS,
  CONTACT_INFO,
  QUICK_TIME_SLOTS,
  type CareTypeOption,
} from '../data/nursingData';

interface AppointmentSectionProps {
  selectedCareType: CareTypeOption;
  careSelectionStamp: number;
  onCareTypeChange: (careType: CareTypeOption) => void;
}

interface FormFields {
  patientName: string;
  phone: string;
  address: string;
  careType: CareTypeOption;
  date: string;
  time: string;
  notes: string;
}

type FieldErrors = Partial<Record<keyof FormFields, string>>;

function getTodayIsoLocal(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidTunisianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  // Accepts +216XXXXXXXX, 00216XXXXXXXX, 216XXXXXXXX, or 8 local digits starting with 2,3,4,5,7,9
  const pattern = /^(?:(?:\+|00)?216)?[234579]\d{7}$/;
  return pattern.test(cleaned);
}

function formatDateFrench(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function AppointmentSection({
  selectedCareType,
  careSelectionStamp,
  onCareTypeChange,
}: AppointmentSectionProps) {
  const todayIso = useMemo(() => getTodayIsoLocal(), []);
  const careSelectRef = useRef<HTMLSelectElement | null>(null);

  const [fields, setFields] = useState<FormFields>({
    patientName: '',
    phone: '',
    address: '',
    careType: selectedCareType,
    date: todayIso,
    time: '09:00',
    notes: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [highlightCare, setHighlightCare] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormFields | null>(null);

  // Sync care type when user clicks "Choisir ce soin" on a service card
  useEffect(() => {
    setFields((prev) => ({ ...prev, careType: selectedCareType }));
    if (careSelectionStamp > 0) {
      setStatus((prev) => (prev === 'success' ? 'idle' : prev));
      setHighlightCare(true);
      const timer = window.setTimeout(() => setHighlightCare(false), 2600);
      return () => window.clearTimeout(timer);
    }
  }, [selectedCareType, careSelectionStamp]);

  const updateField = <K extends keyof FormFields>(key: K, value: FormFields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (key === 'careType') {
      onCareTypeChange(value as CareTypeOption);
    }
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateAll = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (fields.patientName.trim().length < 3) {
      nextErrors.patientName = 'Veuillez saisir le nom et le prénom du patient (3 caractères minimum).';
    }

    if (!fields.phone.trim()) {
      nextErrors.phone = 'Le numéro de téléphone est obligatoire pour la confirmation.';
    } else if (!isValidTunisianPhone(fields.phone)) {
      nextErrors.phone = 'Format tunisien attendu (ex. +216 20 123 456 ou 8 chiffres).';
    }

    if (fields.address.trim().length < 3) {
      nextErrors.address = 'Veuillez préciser votre adresse ou quartier (ex. Bardo, Manouba, Ksar Saïd).';
    }

    if (!CARE_TYPE_OPTIONS.includes(fields.careType)) {
      nextErrors.careType = 'Veuillez sélectionner un type de soin dans la liste.';
    }

    if (!fields.date) {
      nextErrors.date = 'Veuillez choisir une date souhaitée.';
    } else if (fields.date < todayIso) {
      nextErrors.date = 'La date souhaitée ne peut pas être antérieure à aujourd’hui.';
    }

    if (!fields.time || !/^\d{2}:\d{2}$/.test(fields.time)) {
      nextErrors.time = 'Veuillez indiquer une heure précise souhaitée.';
    }

    return nextErrors;
  };

  const buildWhatsAppUrl = (source: FormFields): string => {
    const lines = [
      'Bonjour Sabrine,',
      'Je souhaite demander un rendez-vous pour un soin infirmier :',
      `- Patient : ${source.patientName.trim() || 'À préciser'}`,
      `- Téléphone : ${source.phone.trim() || 'À préciser'}`,
      `- Adresse / Quartier : ${source.address.trim() || 'À préciser'}`,
      `- Type de soin : ${source.careType}`,
      `- Date souhaitée : ${source.date ? formatDateFrench(source.date) : 'À convenir'}`,
      `- Heure souhaitée : ${source.time || 'À convenir'}`,
    ];
    if (source.notes.trim()) {
      lines.push(`- Précisions : ${source.notes.trim()}`);
    }
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitErrorMsg('');

    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const firstEl = document.getElementById(`field-${firstErrorKey}`);
      firstEl?.focus();
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(CONTACT_INFO.formSubmitAjax, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Nouvelle demande de soin : ${fields.careType} — ${fields.patientName.trim()}`,
          _template: 'table',
          _captcha: 'false',
          Patient: fields.patientName.trim(),
          Téléphone: fields.phone.trim(),
          'Adresse / Quartier': fields.address.trim(),
          'Type de soin': fields.careType,
          'Date souhaitée': formatDateFrench(fields.date),
          'Heure souhaitée': fields.time,
          'Précisions / Ordonnance': fields.notes.trim() || 'Aucune précision supplémentaire',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmittedSnapshot({ ...fields });
      setStatus('success');
    } catch {
      setStatus('error');
      setSubmitErrorMsg(
        "L'envoi automatique par email n'a pas pu aboutir pour le moment. Vous pouvez transmettre immédiatement votre demande pré-remplie par WhatsApp ou appeler directement."
      );
    }
  };

  const handleReset = () => {
    setFields({
      patientName: '',
      phone: '',
      address: '',
      careType: selectedCareType,
      date: todayIso,
      time: '09:00',
      notes: '',
    });
    setErrors({});
    setSubmitErrorMsg('');
    setSubmittedSnapshot(null);
    setStatus('idle');
  };

  return (
    <section
      id="rendez-vous"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Booking Process & Instant Contact Alternatives */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#0F766E] mb-2.5">
                Prendre Rendez-vous
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4">
                Planifiez votre soin en toute simplicité
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Indiquez le soin nécessaire ainsi que vos préférences de date et d’horaire.
                Chaque demande est confirmée par appel téléphonique pour garantir une
                ponctualité parfaite.
              </p>
            </div>

            {/* 3-Step Clear Booking Process */}
            <ol className="space-y-5 border-t border-slate-200/80 pt-6">
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] text-[#0F766E] font-heading font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  1
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#1E293B]">
                    Remplissez le formulaire
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                    Précisez le soin souhaité, la date, l’heure exacte et votre quartier.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] text-[#0F766E] font-heading font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  2
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#1E293B]">
                    Réception instantanée par email
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                    Sabrine reçoit directement votre demande complète sur{' '}
                    <span className="font-medium text-[#1E293B]">{CONTACT_INFO.email}</span>.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] text-[#0F766E] font-heading font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  3
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#1E293B]">
                    Confirmation téléphonique rapide
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                    Elle vous rappelle personnellement pour valider le créneau et vérifier
                    le matériel ou l’ordonnance.
                  </p>
                </div>
              </li>
            </ol>

            {/* Quick Alternative Channels: WhatsApp & Direct Phone */}
            <div className="rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] p-6 space-y-4">
              <div>
                <h3 className="font-heading text-base font-bold text-[#1E293B]">
                  Besoin d’un contact direct ?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Envoyez votre demande directement via WhatsApp ou appelez pour un soin
                  rapide.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(fields)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Envoyer via WhatsApp</span>
                </a>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-slate-50 text-[#0284C7] border border-[#0284C7]/30 text-sm font-semibold tabular-nums transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-[#CCFBF1] flex items-center gap-2 text-xs text-slate-600">
                <Mail className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#0F766E] underline underline-offset-2 break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: FormSubmit.co Validated Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-6 sm:p-8 lg:p-9">
              {status === 'success' && submittedSnapshot ? (
                <div className="py-4 space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] text-[#0F766E] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-[#1E293B] tracking-tight">
                        Demande transmise avec succès
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed">
                        Merci <strong className="text-[#1E293B]">{submittedSnapshot.patientName}</strong>.
                        Votre demande a bien été envoyée à Sabrine Khiari. Elle vous rappellera au{' '}
                        <strong className="text-[#1E293B] tabular-nums">{submittedSnapshot.phone}</strong>{' '}
                        pour confirmer votre créneau.
                      </p>
                    </div>
                  </div>

                  {/* Submitted Summary */}
                  <dl className="rounded-xl bg-white border border-slate-200/90 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Type de soin</dt>
                      <dd className="font-semibold text-[#1E293B] mt-0.5">
                        {submittedSnapshot.careType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Date et heure souhaitées</dt>
                      <dd className="font-semibold text-[#1E293B] mt-0.5 capitalize tabular-nums">
                        {formatDateFrench(submittedSnapshot.date)} à {submittedSnapshot.time}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-slate-500">Adresse / Quartier</dt>
                      <dd className="font-medium text-[#1E293B] mt-0.5">
                        {submittedSnapshot.address}
                      </dd>
                    </div>
                    {submittedSnapshot.notes.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-slate-500">Précisions</dt>
                        <dd className="text-slate-700 mt-0.5">{submittedSnapshot.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(submittedSnapshot)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Doubler par WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-white hover:bg-slate-50 text-[#1E293B] border border-slate-300 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Nouvelle demande
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  action={CONTACT_INFO.formSubmitAction}
                  method="POST"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* FormSubmit.co Hidden Configuration */}
                  <input
                    type="hidden"
                    name="_subject"
                    value={`Demande de soin infirmier — ${fields.careType}`}
                  />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#1E293B]">
                        Formulaire de demande de soin
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        Les champs marqués d’un astérisque (*) sont obligatoires.
                      </p>
                    </div>
                  </div>

                  {/* Row 1: Patient Name & Tunisian Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="field-patientName"
                        className="block text-sm font-semibold text-[#1E293B] mb-1.5"
                      >
                        Nom et Prénom du patient <span className="text-[#0F766E]">*</span>
                      </label>
                      <input
                        id="field-patientName"
                        name="patientName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Ex. Amira Ben Salem"
                        value={fields.patientName}
                        onChange={(e) => updateField('patientName', e.target.value)}
                        aria-invalid={Boolean(errors.patientName)}
                        aria-describedby={errors.patientName ? 'error-patientName' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border text-sm text-[#1E293B] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.patientName
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#CCFBF1]'
                        }`}
                      />
                      {errors.patientName && (
                        <p
                          id="error-patientName"
                          className="mt-1.5 text-xs text-red-600 flex items-start gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{errors.patientName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-phone"
                        className="block text-sm font-semibold text-[#1E293B] mb-1.5"
                      >
                        Numéro de téléphone <span className="text-[#0F766E]">*</span>
                      </label>
                      <input
                        id="field-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+216 20 123 456"
                        value={fields.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border text-sm text-[#1E293B] tabular-nums placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#CCFBF1]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          className="mt-1.5 text-xs text-red-600 flex items-start gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Address / District */}
                  <div>
                    <label
                      htmlFor="field-address"
                      className="block text-sm font-semibold text-[#1E293B] mb-1.5"
                    >
                      Adresse ou Quartier (soins à domicile) <span className="text-[#0F766E]">*</span>
                    </label>
                    <input
                      id="field-address"
                      name="address"
                      type="text"
                      required
                      autoComplete="street-address"
                      placeholder="Ex. Ksar Saïd, Manouba, Le Bardo, El Menzah..."
                      value={fields.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'error-address' : undefined}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border text-sm text-[#1E293B] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                        errors.address
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#CCFBF1]'
                      }`}
                    />
                    {errors.address && (
                      <p
                        id="error-address"
                        className="mt-1.5 text-xs text-red-600 flex items-start gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  {/* Row 3: Care Type Dropdown */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="field-careType"
                        className="block text-sm font-semibold text-[#1E293B]"
                      >
                        Type de soin nécessaire <span className="text-[#0F766E]">*</span>
                      </label>
                      {highlightCare && (
                        <span className="text-xs font-medium text-[#0F766E]">
                          Soin pré-sélectionné
                        </span>
                      )}
                    </div>
                    <select
                      ref={careSelectRef}
                      id="field-careType"
                      name="careType"
                      required
                      value={fields.careType}
                      onChange={(e) =>
                        updateField('careType', e.target.value as CareTypeOption)
                      }
                      aria-invalid={Boolean(errors.careType)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border text-sm text-[#1E293B] transition-colors focus:outline-none focus:ring-2 ${
                        errors.careType
                          ? 'border-red-500 focus:ring-red-200'
                          : highlightCare
                            ? 'border-[#0F766E] ring-2 ring-[#CCFBF1]'
                            : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#CCFBF1]'
                      }`}
                    >
                      {CARE_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.careType && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{errors.careType}</span>
                      </p>
                    )}
                  </div>

                  {/* Row 4: Date & Exact Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="field-date"
                        className="block text-sm font-semibold text-[#1E293B] mb-1.5"
                      >
                        Date souhaitée <span className="text-[#0F766E]">*</span>
                      </label>
                      <div className="relative">
                        <Calendar
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="field-date"
                          name="date"
                          type="date"
                          required
                          min={todayIso}
                          value={fields.date}
                          onChange={(e) => updateField('date', e.target.value)}
                          aria-invalid={Boolean(errors.date)}
                          aria-describedby={errors.date ? 'error-date' : undefined}
                          className={`w-full pl-10 pr-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border text-sm text-[#1E293B] tabular-nums transition-colors focus:outline-none focus:ring-2 ${
                            errors.date
                              ? 'border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#CCFBF1]'
                          }`}
                        />
                      </div>
                      {errors.date && (
                        <p
                          id="error-date"
                          className="mt-1.5 text-xs text-red-600 flex items-start gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-time"
                        className="block text-sm font-semibold text-[#1E293B] mb-1.5"
                      >
                        Heure précise souhaitée <span className="text-[#0F766E]">*</span>
                      </label>
                      <div className="relative">
                        <Clock
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="field-time"
                          name="time"
                          type="time"
                          required
                          value={fields.time}
                          onChange={(e) => updateField('time', e.target.value)}
                          aria-invalid={Boolean(errors.time)}
                          aria-describedby={errors.time ? 'error-time' : undefined}
                          className={`w-full pl-10 pr-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border text-sm text-[#1E293B] tabular-nums transition-colors focus:outline-none focus:ring-2 ${
                            errors.time
                              ? 'border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#CCFBF1]'
                          }`}
                        />
                      </div>
                      {errors.time && (
                        <p
                          id="error-time"
                          className="mt-1.5 text-xs text-red-600 flex items-start gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{errors.time}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quick Time Presets (Interactive Segmented Selector) */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-500 mr-1">
                      Créneaux fréquents :
                    </span>
                    {QUICK_TIME_SLOTS.map((slot) => {
                      const active = fields.time === slot.label;
                      return (
                        <button
                          key={slot.label}
                          type="button"
                          onClick={() => updateField('time', slot.label)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                            active
                              ? 'bg-[#0F766E] text-white'
                              : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0F766E]/40 hover:text-[#0F766E]'
                          }`}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Row 5: Additional Clinical Notes / Prescription */}
                  <div>
                    <label
                      htmlFor="field-notes"
                      className="block text-sm font-semibold text-[#1E293B] mb-1.5"
                    >
                      Précisions supplémentaires / Ordonnance
                    </label>
                    <textarea
                      id="field-notes"
                      name="notes"
                      rows={3}
                      placeholder="Ex. Pansement post-opératoire genou, ordonnance disponible, matériel déjà acheté..."
                      value={fields.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-[#1E293B] placeholder:text-slate-400 transition-colors focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#CCFBF1] resize-y"
                    />
                  </div>

                  {/* Network Error Fallback Banner */}
                  {status === 'error' && submitErrorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800 space-y-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                        <p>{submitErrorMsg}</p>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={buildWhatsAppUrl(fields)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#115E59] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Envoyer via WhatsApp</span>
                        </a>
                        <a
                          href={CONTACT_INFO.phoneHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-red-200 text-red-800 text-xs font-semibold hover:bg-red-100/50 transition-colors tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Appeler {CONTACT_INFO.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Submit Action */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-65 text-white font-heading font-semibold text-base transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                          <span>Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Envoyer ma demande de rendez-vous</span>
                        </>
                      )}
                    </button>

                    <p className="text-xs text-slate-500 leading-snug">
                      Confirmation systématique par appel téléphonique.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
