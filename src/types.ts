export interface Program {
  id: string;
  title: string;
  description: string;
  iconName: string;
  objectives: string[];
  achievements?: string;
}

export interface LeadershipMember {
  position: string;
  name?: string;
  contact?: string;
  email?: string;
  responsibility: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Peacebuilding' | 'Livelihoods' | 'Women Empowerment' | 'Community Meetings' | 'Education' | 'Climate Change';
  url: string;
  description: string;
  date: string;
}

export interface ProjectPriority {
  id: string;
  title: string;
  category: string;
  targetAmount: number;
  raisedAmount: number;
  description: string;
  beneficiaries: string;
}
