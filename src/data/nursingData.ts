export const CONTACT_INFO = {
  fullName: 'Sabrine Khiari',
  title: "Infirmière Diplômée d'État · Infirmière Major",
  hospital: 'Hôpital Kassab (Tunisie)',
  university: 'Université Centrale',
  experienceSince: '17 juin 2020',
  experienceDuration: '6 ans et 5 mois',
  email: 'sabrinekhiari458@gmail.com',
  phoneDisplay: '+216 92 910 303',
  phoneHref: 'tel:+21620123456',
  whatsappNumber: '21620123456',
  formSubmitAction: 'https://formsubmit.co/sabrinekhiari458@gmail.com',
  formSubmitAjax: 'https://formsubmit.co/ajax/sabrinekhiari458@gmail.com',
} as const;

export const CARE_TYPE_OPTIONS = [
  'Changement de pansement',
  'Injection / Piqûre',
  'Perfusion',
  'Prise de sang / Prélèvement',
  'Ablation de fils / agrafes',
  'Prise de tension / Glycémie',
  'Autre soin spécifique',
] as const;

export type CareTypeOption = (typeof CARE_TYPE_OPTIONS)[number];

export interface NursingService {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  formCareType: CareTypeOption;
  secondaryCareType?: CareTypeOption;
  iconName: 'bandage' | 'syringe' | 'droplet' | 'activity' | 'heartHandshake';
  featured?: boolean;
}

export const NURSING_SERVICES: NursingService[] = [
  {
    id: 'pansements',
    number: '01.',
    title: 'Changement de pansements',
    summary:
      'Prise en charge rigoureuse des plaies chirurgicales et chroniques avec protocole d’asepsie hospitalier et suivi attentif de la cicatrisation.',
    details: [
      'Pansements simples et complexes sur prescription',
      'Soins post-opératoires et plaies orthopédiques',
      'Prévention, évaluation et traitement des escarres',
    ],
    formCareType: 'Changement de pansement',
    iconName: 'bandage',
    featured: true,
  },
  {
    id: 'injections-perfusions',
    number: '02.',
    title: 'Injections & Perfusions',
    summary:
      'Administration précise, douce et sécurisée de vos traitements injectables ou perfusés à domicile selon les horaires prescrits.',
    details: [
      'Injections sous-cutanées (anticoagulants, insuline) et intramusculaires',
      'Pose de voie veineuse périphérique et branchement de perfusion',
      'Surveillance clinique, débit et retrait en fin de traitement',
    ],
    formCareType: 'Injection / Piqûre',
    secondaryCareType: 'Perfusion',
    iconName: 'syringe',
    featured: true,
  },
  {
    id: 'prelevements-bilans',
    number: '03.',
    title: 'Prélèvements & Bilans',
    summary:
      'Prises de sang réalisées à domicile dans le calme et le respect strict des conditions pré-analytiques.',
    details: [
      'Prélèvements sanguins à jeun ou sur ordonnance',
      'Contrôle de la glycémie capillaire et carnet de suivi',
    ],
    formCareType: 'Prise de sang / Prélèvement',
    iconName: 'droplet',
  },
  {
    id: 'constantes-post-op',
    number: '04.',
    title: 'Suivi des constantes & Post-opératoire',
    summary:
      'Accompagnement clinique après hospitalisation pour sécuriser votre convalescence et détecter tout signe d’alerte.',
    details: [
      'Prise de tension artérielle, pouls et saturation',
      'Ablation de fils, d’agrafes et soins orthopédiques',
    ],
    formCareType: 'Ablation de fils / agrafes',
    secondaryCareType: 'Prise de tension / Glycémie',
    iconName: 'activity',
  },
  {
    id: 'hygiene-accompagnement',
    number: '05.',
    title: 'Soins d’hygiène et accompagnement',
    summary:
      'Soutien humain, digne et pédagogique auprès des patients fragilisés, âgés ou en perte d’autonomie temporaire.',
    details: [
      'Soins de confort et prévention des complications d’alitement',
      'Éducation thérapeutique du patient et accompagnement de la famille',
    ],
    formCareType: 'Autre soin spécifique',
    iconName: 'heartHandshake',
  },
];

export interface EngagementPillar {
  number: string;
  title: string;
  description: string;
  iconName: 'clock' | 'hospital' | 'shieldCheck' | 'heart';
}

export const ENGAGEMENT_PILLARS: EngagementPillar[] = [
  {
    number: '01.',
    title: 'Ponctualité rigoureuse',
    description:
      'Respect strict des horaires convenus lors de la confirmation téléphonique, afin de respecter vos traitements horaires et votre organisation familiale.',
    iconName: 'clock',
  },
  {
    number: '02.',
    title: 'Expertise clinique hospitalière',
    description:
      'Infirmière Major à l’Hôpital Kassab depuis 2020, avec une maîtrise quotidienne des protocoles de soins techniques, orthopédiques et post-opératoires.',
    iconName: 'hospital',
  },
  {
    number: '03.',
    title: 'Hygiène & Stérilité irréprochables',
    description:
      'Utilisation systématique de matériel stérile à usage unique, désinfection rigoureuse et application stricte des recommandations médicales.',
    iconName: 'shieldCheck',
  },
  {
    number: '04.',
    title: 'Écoute & Bienveillance',
    description:
      'Chaque geste est expliqué avec calme et pédagogie pour rassurer le patient, apaiser l’appréhension des soins et accompagner sereinement les proches.',
    iconName: 'heart',
  },
];

export const HERO_PROOF_METRICS = [
  {
    value: '6+ ans',
    label: 'Infirmière Major depuis juin 2020',
  },
  {
    value: 'Hôpital Kassab',
    label: 'Expérience clinique hospitalière',
  },
  {
    value: 'Université Centrale',
    label: "Formation diplômante d'État",
  },
  {
    value: '7j/7 sur RDV',
    label: 'Confirmation téléphonique rapide',
  },
] as const;

export const QUICK_TIME_SLOTS = [
  { label: '08:00', period: 'Matin' },
  { label: '10:30', period: 'Matinée' },
  { label: '14:00', period: 'Après-midi' },
  { label: '17:30', period: 'Fin de journée' },
] as const;
