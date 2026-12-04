export type PageRoute = 'home' | 'contact' | 'message';

export type ProjectCategory = 'all' | 'research' | 'strategy' | 'usability';

export interface CourseworkProject {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  topics: string[];
  context: string;
  objective: string;
  approachPoints: string[];
  deliverables: string[];
  keyTakeaway: string;
}

export type EducationCategory = 'all' | 'business' | 'technology';

export interface EducationItem {
  id: string;
  institution: string;
  category: Exclude<EducationCategory, 'all'>;
  focus: string;
  description: string;
}

export interface FocusArea {
  id: string;
  number: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export const PROFILE = {
  brand: 'MJ.',
  fullName: 'Mugengana Junior',
  location: 'Rwanda',
  email: 'juniormugengana@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mugengana-junior-39714b413',
  linkedinDisplay: 'linkedin.com/in/mugengana-junior-39714b413',
  disciplines: ['Digital Marketing', 'Business Strategy', 'Information Technology'],
  heroEyebrow: 'Digital Marketing · Business · Information Technology',
  heroLead:
    'I’m building practical skills at the intersection of digital marketing, business strategy, and information technology — and turning what I learn into useful, thoughtful work.',
  heroNote: 'Based in Rwanda · Open to learning, collaboration & opportunities',
  quotePrefix: '“Good work starts with ',
  quoteHighlight: 'curiosity',
  quoteSuffix: ', grows through clarity, and earns trust through consistency.”',
  aboutParagraphs: [
    'I’m a BYU-Pathway Worldwide student pursuing Applied Business Management, with a focus on developing my digital marketing skills. My learning includes audience research, marketing strategy, customer journeys, social media, website usability, and digital advertising.',
    'I’m also growing my interest in IT and networking, with the goal of connecting creative thinking with practical technology skills.',
  ],
  skillsList: [
    'Audience research',
    'Marketing strategy',
    'Customer journeys',
    'Website usability',
    'IT & networking learning',
  ],
  professionalTopics: [
    'Digital marketing support',
    'Audience research',
    'Strategy coursework',
    'IT learning',
    'Networking',
    'Entry-level opportunities',
  ],
} as const;

export const PROJECTS: CourseworkProject[] = [
  {
    id: 'buyer-persona-nike',
    number: '01',
    title: 'Buyer Persona — Nike',
    category: 'research',
    summary:
      'Explored customer demographics, psychographics, motivations, and buying behavior to build a clearer picture of a target audience.',
    topics: ['Audience research', 'Personas', 'Customer insight'],
    context: 'Applied Business Management & Digital Marketing Coursework',
    objective:
      'Translate broad sportswear market segments into an actionable buyer profile that guides messaging, product positioning, and channel selection.',
    approachPoints: [
      'Structured demographic profile covering age, lifestyle context, and athletic participation habits.',
      'Mapped psychographic drivers including personal performance goals, community belonging, and brand values.',
      'Analyzed purchase triggers, decision barriers, and preferred discovery touchpoints before checkout.',
    ],
    deliverables: [
      'Target audience persona brief',
      'Motivations & friction matrix',
      'Messaging angle recommendations',
    ],
    keyTakeaway:
      'Effective campaigns begin by understanding what motivates a person’s everyday choices rather than speaking to everyone at once.',
  },
  {
    id: 'digital-marketing-strategy',
    number: '02',
    title: 'Digital Marketing Strategy',
    category: 'strategy',
    summary:
      'Mapped a customer journey across awareness, consideration, and conversion, identifying relevant digital touchpoints.',
    topics: ['Strategy', 'Journey mapping', 'Touchpoints'],
    context: 'Digital Marketing Strategy Coursework',
    objective:
      'Connect business goals with the right sequence of digital channels so prospective customers receive helpful information at each stage.',
    approachPoints: [
      'Defined clear stage objectives across awareness, consideration, and conversion.',
      'Paired each stage with appropriate content formats across search, social media, and owned landing pages.',
      'Outlined follow-up and clarity checkpoints to reduce drop-off between discovery and inquiry.',
    ],
    deliverables: [
      '3-stage customer journey map',
      'Channel-to-stage touchpoint alignment',
      'Campaign organization outline',
    ],
    keyTakeaway:
      'Matching the message to the buyer’s current stage builds trust far more reliably than pushing immediate conversion.',
  },
  {
    id: 'website-usability-analysis',
    number: '03',
    title: 'Website Usability Analysis',
    category: 'usability',
    summary:
      'Reviewed website usability and the customer experience, considering how structure and navigation can help people complete tasks.',
    topics: ['UX evaluation', 'Usability', 'Customer experience'],
    context: 'Website Usability & Customer Experience Review',
    objective:
      'Evaluate how real visitors navigate key pages, locate critical information, and complete primary actions without unnecessary friction.',
    approachPoints: [
      'Audited top-level navigation clarity, visual hierarchy, and page scannability on desktop and mobile.',
      'Reviewed task flows from landing entry to key conversion or contact actions.',
      'Identified structural improvements in copy clarity, link labeling, and mobile readability.',
    ],
    deliverables: [
      'Usability heuristic walkthrough',
      'Navigation & hierarchy findings',
      'Prioritized UX improvement checklist',
    ],
    keyTakeaway:
      'Good digital marketing depends on destination clarity — if a website is confusing, campaign traffic loses its value.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'byu-pathway',
    institution: 'BYU-Pathway Worldwide',
    category: 'business',
    focus: 'Applied Business Management',
    description:
      'Applied Business Management study path, with a focus on digital marketing and business skills.',
  },
  {
    id: 'university-of-kigali',
    institution: 'University of Kigali',
    category: 'technology',
    focus: 'Information Technology',
    description: 'Information Technology (IT) studies building core technical and analytical foundations.',
  },
  {
    id: 'cisco-networking',
    institution: 'Cisco Networking Academy',
    category: 'technology',
    focus: 'Networking & Systems',
    description:
      'Networking and IT learning, building foundational understanding of network technologies and systems.',
  },
  {
    id: 'cybersecurity-ethical-hacking',
    institution: 'Cybersecurity — Ethical Hacking',
    category: 'technology',
    focus: 'Security Foundations',
    description:
      'Developing knowledge of cybersecurity concepts and ethical hacking through authorized, learning-focused practice.',
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'digital-marketing-support',
    number: '01',
    title: 'Digital marketing support',
    description:
      'Audience research, content planning, social media ideas, and campaign organization.',
    capabilities: ['Audience research', 'Content planning', 'Campaign organization'],
  },
  {
    id: 'marketing-strategy',
    number: '02',
    title: 'Marketing strategy',
    description:
      'Helping organize marketing goals, understand customer journeys, and identify relevant channels.',
    capabilities: ['Goal alignment', 'Customer journeys', 'Channel selection'],
  },
  {
    id: 'it-networking',
    number: '03',
    title: 'IT & networking',
    description:
      'Developing foundational technical knowledge through structured learning and practical exercises.',
    capabilities: ['Network fundamentals', 'System literacy', 'Security awareness'],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Clarify the audience, need, and objective.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Choose a focused approach and useful next steps.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Create a clear, thoughtful first version.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Use feedback to make the work better.',
  },
];
