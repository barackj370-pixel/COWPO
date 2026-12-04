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
    title: "1. Women-Led Peacebuilding & Conflict Resolution",
    description: "Promoting cross-border peace dialogues, training women peace ambassadors, strengthening community mediation, and preventing conflict.",
    iconName: "Shield",
    objectives: [
      "Promote cross-border dialogue, reconciliation and peaceful coexistence.",
      "Support community mediation, early warning and conflict prevention systems.",
      "Encourage youth and women to participate actively in peace initiatives and dialogues."
    ],
    achievements: "Facilitated multiple inter-community peace dialogues in Kacheliba and Alale border zones."
  },
  {
    id: "livelihoods",
    title: "2. Women's Economic Empowerment & Livelihoods",
    description: "Supporting goat and sheep rearing, beekeeping, poultry, women-owned microbusinesses, village savings groups, and financial literacy.",
    iconName: "TrendingUp",
    objectives: [
      "Support goat and sheep rearing, beekeeping, poultry, and women-owned microbusinesses.",
      "Promote village savings groups, entrepreneurship and financial literacy.",
      "Support climate-resilient livelihoods and household economic diversification."
    ],
    achievements: "Established women's savings and beekeeping livelihood groups across operational areas."
  },
  {
    id: "climate",
    title: "3. Climate Change Adaptation & Environmental Resilience",
    description: "Promoting climate-smart livelihoods, tree planting, environmental conservation, water harvesting, and sustainable pastoralism.",
    iconName: "TrendingUp",
    objectives: [
      "Promote climate-smart livelihoods, tree planting and environmental conservation.",
      "Enhance water harvesting, drought preparedness and sustainable pastoralism.",
      "Address rangeland degradation and build community resilience to extreme weather."
    ],
    achievements: "Implemented solar water access and climate resilience training in drought-affected wards."
  },
  {
    id: "education",
    title: "4. Girls' Education & School Retention",
    description: "Supporting vulnerable girls to remain in school through mentorship, community awareness, career guidance, and dropout prevention.",
    iconName: "BookOpen",
    objectives: [
      "Support vulnerable girls to remain in school through mentorship and education support.",
      "Raise community awareness on the transformative value of education.",
      "Provide career guidance and action to prevent school dropout."
    ],
    achievements: "Tracked and mentored vulnerable school learners in Kacheliba and Alale schools."
  },
  {
    id: "protection",
    title: "5. Gender-Based Violence Prevention & Protection",
    description: "Preventing FGM and early/forced marriage, raising rights awareness, and strengthening safe referrals for survivors.",
    iconName: "Heart",
    objectives: [
      "Prevent FGM and early and forced marriage through community campaigns.",
      "Raise awareness of women's and girls' rights and community protection.",
      "Strengthen safe referrals for survivors and promote community-based protection."
    ],
    achievements: "Successfully supported the rescue of 7 girls from FGM risk and initiated anti-FGM community declarations."
  },
  {
    id: "wash",
    title: "6. Water, Sanitation & Hygiene (WASH)",
    description: "Improving access to safe water through community water projects, storage tanks, and rainwater harvesting alongside hygiene education.",
    iconName: "TrendingUp",
    objectives: [
      "Improve access to safe water through community water projects and storage tanks.",
      "Promote rainwater harvesting in public institutions and households.",
      "Provide sanitation and hygiene education to reduce waterborne health risks."
    ],
    achievements: "Coordinated emergency water access points and community hygiene education."
  },
  {
    id: "food",
    title: "7. Food Security & Nutrition",
    description: "Promoting household food production, kitchen gardens, nutrition education, and support for vulnerable households affected by drought.",
    iconName: "TrendingUp",
    objectives: [
      "Promote household food production and climate-smart kitchen gardens.",
      "Provide nutrition education for mothers and caregivers.",
      "Support vulnerable households affected by drought and food insecurity."
    ],
    achievements: "Established drought-tolerant demonstration plots and kitchen gardens."
  },
  {
    id: "youth",
    title: "8. Youth Empowerment & Leadership",
    description: "Equipping young people with vocational and entrepreneurship skills, leadership opportunities, and youth peace ambassador roles.",
    iconName: "BookOpen",
    objectives: [
      "Equip young people with vocational and entrepreneurship skills.",
      "Create leadership opportunities and roles as youth peace ambassadors.",
      "Engage youth in constructive community and sports peace activities."
    ],
    achievements: "Mentored youth groups and organized cross-border youth sports peace tournaments."
  },
  {
    id: "vulnerable",
    title: "9. Protection & Support for Vulnerable Families",
    description: "Strengthening community support and referral services for vulnerable women and children, and psychosocial support.",
    iconName: "Heart",
    objectives: [
      "Strengthen community support and referral services for vulnerable women and children.",
      "Provide psychosocial support through appropriate partners.",
      "Develop community rescue and support center facilities."
    ],
    achievements: "Established safe case referral pathways and community support networks."
  },
  {
    id: "leadership",
    title: "10. Women's Leadership, Advocacy & Governance",
    description: "Strengthening women's participation in local decision-making, community rights awareness, advocacy skills, and representation.",
    iconName: "Shield",
    objectives: [
      "Strengthen women's participation in local decision-making and governance.",
      "Build community rights awareness and grassroots advocacy skills.",
      "Ensure strong representation of women in peace and development structures."
    ],
    achievements: "Empowered 200+ registered members in governance and participatory leadership."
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
    id: "cc1",
    title: "Severe Drought Impact: Children Searching for Water in Dry Riverbeds",
    category: "Climate Change",
    url: "/assets/aistudio/IMG-20261204-WA0000_39390392.jpg",
    description: "Climate change induced drought forcing children and families to dig dry riverbeds for scarce water in West Pokot County.",
    date: "December 2026"
  },
  {
    id: "cc2",
    title: "Climate Vulnerability: Livestock Shelter Affected by Extreme Weather",
    category: "Climate Change",
    url: "/assets/aistudio/IMG-20261204-WA0001_33450cf5.jpg",
    description: "Severe weather impacts on pastoralist shelters and livestock, highlighting urgent need for climate adaptation.",
    date: "December 2026"
  },
  {
    id: "cc3",
    title: "Community Solar Water Tower & Drought Resilience Project",
    category: "Climate Change",
    url: "/assets/aistudio/IMG-20261204-WA0002_63909fd2.jpg",
    description: "CPWPO climate resilience water infrastructure providing reliable access for households and livestock.",
    date: "December 2026"
  },
  {
    id: "cc4",
    title: "Rangeland Degradation & Climate Adaptation Challenges",
    category: "Climate Change",
    url: "/assets/aistudio/IMG-20261204-WA0003_fdbbbde9.jpg",
    description: "Addressing environmental degradation and supporting sustainable pastoralist rangeland management.",
    date: "December 2026"
  },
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
