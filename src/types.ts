export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  ngoId?: string;
  ngoName?: string;
}

export interface NGOProfile {
  id: string;
  name: string;
  description: string;
  mission: string;
  vision: string;
  impactScore: number;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  objective?: string;
  status: 'active' | 'draft' | 'completed';
  fundsRaised: number;
  fundsGoal: number;
  targetAudience?: string;
  platform?: string;
  dateCreated: string;
  ngoName: string;
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: 'pending' | 'approved' | 'rejected';
  dateApplied: string;
  ngoId: string;
}

export interface Donation {
  id: string;
  amount: number;
  donorName: string;
  donorEmail: string;
  date: string;
  campaignId: string;
  campaignName: string;
  status: 'completed' | 'processing';
}

export interface GeneratedDocument {
  id: string;
  type: 'proposal' | 'campaign_plan' | 'social_post' | 'fundraising_appeal';
  title: string;
  prompt: string;
  content: string;
  dateCreated: string;
  ngoName?: string;
}

export interface SupportMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  dateReceived: string;
  status: 'unread' | 'replied';
}
