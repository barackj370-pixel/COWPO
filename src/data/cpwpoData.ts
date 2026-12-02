import { Program, LeadershipMember, GalleryPhoto, ProjectPriority } from '../types';

export const CPWPO_INFO = {
  name: "Community Pastoralist Women for Peace Organization",
  acronym: "CPWPO",
  tagline: "Peace • Empowerment • Better Livelihoods",
  established: 2022,
  registrationType: "Community-Based Organization (CBO) - Social Services",
  headOffice: "Kacheliba, West Pokot County, Kenya",
  postalAddress: "P.O. Box 8, Kacheliba, Kenya",
  email: "communitypastrolistwomen@gmail.com",
  membership: "200 registered members",
  primaryAreas: ["Kacheliba", "Alale", "West Pokot County"],
  contacts: [
    { name: "Susan Alukulem", role: "Chairperson", phone: "0706 414853" },
    { name: "Lomeri Poghisio Geoffrey", role: "Contact / Official", phone: "0704 166250", email: "poghisiog@gmail.com" }
  ],
  vision: "Peaceful, empowered and resilient pastoralist communities where every person can live with dignity and opportunity.",
  mission: "To empower pastoralist women and vulnerable communities through peacebuilding, protection, education, advocacy and sustainable livelihood initiatives.",
  impacts: [
    { label: "Registered Members", value: "200+", description: "Active community members shaping local peace & development" },
    { label: "Girls Rescued", value: "7", description: "Supported from FGM-related risk and safely integrated into school" },
    { label: "Women Trained", value: "20+", description: "Empowered in leadership, rights, and economic enterprise" },
    { label: "Operational Areas", value: "Key Wards", description: "Kacheliba, Alale, and wider West Pokot cross-border regions" }
  ]
};

export const CPWPO_PROGRAMS: Program[] = [
  {
    id: "peacebuilding",
    title: "Peacebuilding and Cross-Border Dialogue",
    description: "Promoting sustainable reconciliation, cross-border dialogue, and conflict prevention among pastoralist communities.",
    iconName: "Shield",
    objectives: [
      "Promote cross-border dialogue, reconciliation and peaceful coexistence.",
      "Support community mediation, early warning and conflict prevention systems.",
      "Encourage youth and women to participate actively in peace initiatives and dialogues."
    ],
    achievements: "Facilitated multiple inter-community peace dialogues in Kacheliba and Alale border zones."
  },
  {
    id: "protection",
    title: "Women and Child Protection",
    description: "Safeguarding women and girls from FGM, gender-based violence (GBV), early marriage, and strengthening safe referral pathways.",
    iconName: "Heart",
    objectives: [
      "Promote prevention of FGM, gender-based violence and early/forced marriage.",
      "Strengthen community awareness, safe referrals and child safeguarding mechanisms.",
      "Support dignity, safety and access to support services for vulnerable individuals."
    ],
    achievements: "Successfully supported the rescue of 7 girls from FGM-related risk and initiated anti-FGM community declarations."
  },
  {
    id: "livelihoods",
    title: "Sustainable Livelihoods & Climate Resilience",
    description: "Empowering pastoralist households through resilient livestock farming, beekeeping, water access, and women's economic enterprise.",
    iconName: "TrendingUp",
    objectives: [
      "Promote livestock keeping, goat and sheep farming, and modern beekeeping.",
      "Support climate-resilient livelihoods and household economic diversification.",
      "Encourage women's savings groups, micro-enterprises and income-generating activities."
    ],
    achievements: "Established women's savings and beekeeping livelihood groups across operational areas."
  },
  {
    id: "education",
    title: "Education and Youth Empowerment",
    description: "Championing school retention, support for vulnerable learners, and leadership skills development for youth and girls.",
    iconName: "BookOpen",
    objectives: [
      "Promote school retention and raise awareness on the transformative value of education.",
      "Support girls' education and vulnerable learners at risk of dropping out.",
      "Encourage youth skills development, leadership and community participation."
    ],
    achievements: "Mentored youth groups and tracked vulnerable school learners in Kacheliba schools."
  },
  {
    id: "governance",
    title: "Finance, Administration & M&E",
    description: "Ensuring transparent resource stewardship, rigorous activity monitoring, and accountability to members and partners.",
    iconName: "Building2",
    objectives: [
      "Prepare transparent budgets and maintain accurate financial and administrative records.",
      "Monitor community activities against approved workplans and impact indicators.",
      "Prepare progress reports and document lessons learned for partners and donors."
    ],
    achievements: "Maintained robust financial records, membership registers, and regular General Assembly reporting."
  }
];

export const LEADERSHIP_POSITIONS: LeadershipMember[] = [
  { position: "Chairperson", name: "Susan Alukulem", contact: "0706 414853", responsibility: "Provides overall leadership, chairs meetings and represents the organization." },
  { position: "Vice Chairperson", responsibility: "Supports the Chairperson and acts when the Chairperson is unavailable." },
  { position: "Secretary", responsibility: "Keeps minutes, membership records, official correspondence and organizational documents." },
  { position: "Assistant Secretary", responsibility: "Supports record keeping and secretarial duties." },
  { position: "Treasurer", responsibility: "Oversees financial records, budgets, cashbooks and financial reporting." },
  { position: "Committee Members", responsibility: "Participate in governance, oversight, decisions and member accountability." }
];

export const INITIAL_GALLERY: GalleryPhoto[] = [
  {
    id: "g1",
    title: "Cross-Border Peace Dialogue Forum",
    category: "Peacebuilding",
    url: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=800&q=80",
    description: "Community elders and women leaders meeting in Kacheliba to discuss peaceful grazing and coexistence.",
    date: "October 2025"
  },
  {
    id: "g2",
    title: "Women's Economic Empowerment & Beekeeping Training",
    category: "Livelihoods",
    url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    description: "CPWPO members participating in climate-smart beekeeping and micro-enterprise skills workshop.",
    date: "August 2025"
  },
  {
    id: "g3",
    title: "Anti-FGM & Girl Child Protection Outreach",
    category: "Women Empowerment",
    url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    description: "Awareness session with mothers and girls on safeguarding rights and education retention.",
    date: "November 2025"
  },
  {
    id: "g4",
    title: "General Assembly & Community Meeting",
    category: "Community Meetings",
    url: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    description: "Members gathered at the Kacheliba headquarters for annual planning and governance review.",
    date: "January 2026"
  },
  {
    id: "g5",
    title: "Education Support & Back-to-School Campaign",
    category: "Education",
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    description: "Distributing learning materials and encouraging school retention for vulnerable children.",
    date: "September 2025"
  },
  {
    id: "g6",
    title: "Pastoralist Women Climate Resilience Discussion",
    category: "Peacebuilding",
    url: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
    description: "Women leaders discussing water access and drought adaptation strategies in Alale ward.",
    date: "December 2025"
  }
];

export const PROJECT_PRIORITIES: ProjectPriority[] = [
  {
    id: "p1",
    title: "Kacheliba Community Water Access & Livestock Watering Troughs",
    category: "Climate Resilience & Livelihoods",
    targetAmount: 1500000,
    raisedAmount: 620000,
    description: "Borehole rehabilitation and construction of livestock watering troughs to reduce conflict over scarce water during dry seasons.",
    beneficiaries: "1,200 households & 5,000 livestock"
  },
  {
    id: "p2",
    title: "Safe Haven & Rescue Support Fund for At-Risk Girls",
    category: "Protection & Anti-FGM",
    targetAmount: 800000,
    raisedAmount: 340000,
    description: "Providing temporary safe housing, psychosocial support, and school bursaries for girls rescued from FGM and early forced marriage.",
    beneficiaries: "30 at-risk girls annually"
  },
  {
    id: "p3",
    title: "Pastoralist Women Beekeeping & Honey Value Chain",
    category: "Sustainable Livelihoods",
    targetAmount: 950000,
    raisedAmount: 410000,
    description: "Equipping 100 women with modern beehives, harvesting gear, and honey processing training for sustainable household income.",
    beneficiaries: "100 women members"
  },
  {
    id: "p4",
    title: "Cross-Border Peace Caravans & Youth Sports Outreach",
    category: "Peacebuilding",
    targetAmount: 600000,
    raisedAmount: 250000,
    description: "Organizing cross-border peace tournaments and dialogue forums bringing together youth from neighboring pastoralist communities.",
    beneficiaries: "800 youth and elders"
  }
];
