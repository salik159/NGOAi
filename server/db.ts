import fs from 'fs';
import path from 'path';

// Core Type Definitions
export interface User {
  id: string;
  email: string;
  passwordHash: string; // Stored as simple check for presentation purposes (no external heavy bcrypt deps needed)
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

// Initial Starter Data
const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    email: 'admin@ngoai.org',
    passwordHash: 'admin123',
    name: 'Sarah Jenkins',
    role: 'admin',
    ngoId: 'ngo1',
    ngoName: 'NGOAI Global'
  }
];

const INITIAL_NGOS: NGOProfile[] = [
  {
    id: 'ngo1',
    name: 'NGOAI Global',
    description: 'Empowering global NGOs with high-impact Artificial Intelligence services.',
    mission: 'To democratize access to world-class artificial intelligence coaching, drafting, and campaigning.',
    vision: 'A world where non-profits operate with the same technological capabilities as global conglomerates.',
    impactScore: 100
  }
];

const INITIAL_CAMPAIGNS: Campaign[] = [];

const INITIAL_VOLUNTEERS: Volunteer[] = [];

const INITIAL_DONATIONS: Donation[] = [];

const INITIAL_DOCUMENTS: GeneratedDocument[] = [];

const INITIAL_SUPPORT_MESSAGES: SupportMessage[] = [];

// File-based Storage implementation
const DB_FILE = path.join(process.cwd(), 'data-store.json');

export class LocalDB {
  private static load() {
    if (!fs.existsSync(DB_FILE)) {
      const data = {
        users: INITIAL_USERS,
        ngos: INITIAL_NGOS,
        campaigns: INITIAL_CAMPAIGNS,
        volunteers: INITIAL_VOLUNTEERS,
        donations: INITIAL_DONATIONS,
        documents: INITIAL_DOCUMENTS,
        supportMessages: INITIAL_SUPPORT_MESSAGES
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
      return data;
    }
    try {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    } catch (e) {
      console.error('Error loading db file, resetting database', e);
      const data = {
        users: INITIAL_USERS,
        ngos: INITIAL_NGOS,
        campaigns: INITIAL_CAMPAIGNS,
        volunteers: INITIAL_VOLUNTEERS,
        donations: INITIAL_DONATIONS,
        documents: INITIAL_DOCUMENTS,
        supportMessages: INITIAL_SUPPORT_MESSAGES
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
      return data;
    }
  }

  private static save(data: any) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  }

  public static getUsers(): User[] {
    return this.load().users;
  }

  public static saveUser(user: User): User[] {
    const data = this.load();
    const index = data.users.findIndex((u: User) => u.id === user.id);
    if (index >= 0) {
      data.users[index] = user;
    } else {
      data.users.push(user);
    }
    this.save(data);
    return data.users;
  }

  public static deleteUser(id: string): void {
    const data = this.load();
    data.users = data.users.filter((u: User) => u.id !== id);
    this.save(data);
  }

  public static getNGOs(): NGOProfile[] {
    return this.load().ngos;
  }

  public static saveNGO(ngo: NGOProfile): NGOProfile[] {
    const data = this.load();
    const index = data.ngos.findIndex((n: NGOProfile) => n.id === ngo.id);
    if (index >= 0) {
      data.ngos[index] = ngo;
    } else {
      data.ngos.push(ngo);
    }
    this.save(data);
    return data.ngos;
  }

  public static deleteNGO(id: string): void {
    const data = this.load();
    data.ngos = data.ngos.filter((n: NGOProfile) => n.id !== id);
    this.save(data);
  }

  public static getCampaigns(): Campaign[] {
    return this.load().campaigns;
  }

  public static saveCampaign(campaign: Campaign): Campaign[] {
    const data = this.load();
    const index = data.campaigns.findIndex((c: Campaign) => c.id === campaign.id);
    if (index >= 0) {
      data.campaigns[index] = campaign;
    } else {
      data.campaigns.push(campaign);
    }
    this.save(data);
    return data.campaigns;
  }

  public static deleteCampaign(id: string): void {
    const data = this.load();
    data.campaigns = data.campaigns.filter((c: Campaign) => c.id !== id);
    this.save(data);
  }

  public static getVolunteers(): Volunteer[] {
    return this.load().volunteers;
  }

  public static saveVolunteer(vol: Volunteer): Volunteer[] {
    const data = this.load();
    const index = data.volunteers.findIndex((v: Volunteer) => v.id === vol.id);
    if (index >= 0) {
      data.volunteers[index] = vol;
    } else {
      data.volunteers.push(vol);
    }
    this.save(data);
    return data.volunteers;
  }

  public static deleteVolunteer(id: string): void {
    const data = this.load();
    data.volunteers = data.volunteers.filter((v: Volunteer) => v.id !== id);
    this.save(data);
  }

  public static getDonations(): Donation[] {
    return this.load().donations;
  }

  public static saveDonation(don: Donation): Donation[] {
    const data = this.load();
    const index = data.donations.findIndex((d: Donation) => d.id === don.id);
    if (index >= 0) {
      data.donations[index] = don;
    } else {
      data.donations.push(don);
    }
    this.save(data);
    return data.donations;
  }

  public static deleteDonation(id: string): void {
    const data = this.load();
    data.donations = data.donations.filter((d: Donation) => d.id !== id);
    this.save(data);
  }

  public static getDocuments(): GeneratedDocument[] {
    return this.load().documents;
  }

  public static saveDocument(doc: GeneratedDocument): GeneratedDocument[] {
    const data = this.load();
    data.documents.unshift(doc); // Premium/Latest first
    this.save(data);
    return data.documents;
  }

  public static getSupportMessages(): SupportMessage[] {
    return this.load().supportMessages;
  }

  public static saveSupportMessage(msg: SupportMessage): SupportMessage[] {
    const data = this.load();
    data.supportMessages.push(msg);
    this.save(data);
    return data.supportMessages;
  }

  public static updateSupportMessageStatus(id: string, status: 'unread' | 'replied'): void {
    const data = this.load();
    const index = data.supportMessages.findIndex((m: SupportMessage) => m.id === id);
    if (index >= 0) {
      data.supportMessages[index].status = status;
    }
    this.save(data);
  }
}
