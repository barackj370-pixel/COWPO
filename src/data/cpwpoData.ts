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
    title: "Climate-Smart Kitchen Gardens & Banana Farming",
    category: "Livelihoods",
    url: "/assets/aistudio/IMG-20261129-WA0019_4260cffc.jpg",
    description: "CPWPO members practicing climate-resilient agriculture and fruit tree farming in Kacheliba, West Pokot.",
    date: "November 2025"
  },
  {
    id: "g2",
    title: "Sustainable Vegetable Nursery & Raised Beds",
    category: "Livelihoods",
    url: "/assets/aistudio/IMG-20261129-WA0021_f75c0b8f.jpg",
    description: "Community vegetable nurseries supporting household nutrition and food security.",
    date: "November 2025"
  },
  {
    id: "g3",
    title: "Pastoralist Livestock Keeping & Grazing Resilience",
    category: "Livelihoods",
    url: "/assets/aistudio/IMG-20261129-WA0014_a76ddbaf.jpg",
    description: "Goat and sheep farming initiatives supporting pastoralist household economic stability.",
    date: "November 2025"
  },
  {
    id: "g4",
    title: "CPWPO Women Leaders & Members Gathering",
    category: "Women Empowerment",
    url: "/assets/aistudio/IMG-20261129-WA0006_d78a1b12.jpg",
    description: "Women leaders and community members gathered outside traditional manyattas in West Pokot County.",
    date: "November 2025"
  },
  {
    id: "g5",
    title: "Community Peace Dialogue & Traditional Leadership",
    category: "Peacebuilding",
    url: "/assets/aistudio/IMG-20261129-WA0012_249c726c.jpg",
    description: "Elders and women peace champions coordinating dialogue and peaceful coexistence.",
    date: "November 2025"
  },
  {
    id: "g6",
    title: "Traditional Manyatta Architecture & Homesteads",
    category: "Community Meetings",
    url: "/assets/aistudio/IMG-20261129-WA0009_1991118e.jpg",
    description: "Authentic pastoralist homesteads in Kacheliba operational area.",
    date: "November 2025"
  },
  {
    id: "g7",
    title: "Climate Resilience Food Security Demonstration Plot",
    category: "Livelihoods",
    url: "/assets/aistudio/IMG-20261129-WA0017_e322f374.jpg",
    description: "Showcasing drought-tolerant crops and sustainable water conservation methods.",
    date: "November 2025"
  },
  {
    id: "g8",
    title: "Grassroots General Assembly & Mobilization",
    category: "Community Meetings",
    url: "/assets/aistudio/IMG-20261129-WA0000_f814ee65.jpg",
    description: "Members gathered for community sensitization, safeguarding, and project planning.",
    date: "November 2025"
  },
  {
    id: "g9",
    title: "Livestock Grazing Under Acacia Woodlands",
    category: "Livelihoods",
    url: "/assets/aistudio/IMG-20261129-WA0020_215124db.jpg",
    description: "Preserving rangeland biodiversity and supporting pastoralist livelihoods in West Pokot.",
    date: "November 2025"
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
