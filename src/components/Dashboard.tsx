import React, { useState, useEffect } from 'react';
import { 
  FileText, Megaphone, Share2, Coins, HelpCircle, 
  TrendingUp, Users, Heart, Award, ArrowUpRight, 
  Trash2, CheckCircle2, AlertCircle, RefreshCw, 
  Plus, Copy, Download, UserCheck, ShieldCheck, Mail, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, Legend 
} from 'recharts';
import { User, Campaign, Volunteer, Donation, GeneratedDocument, SupportMessage } from '../types.js';

interface DashboardProps {
  currentUser: User | null;
  onLogin: (user: User) => void;
  onLogout: () => void;
  selectedToolId: string | null;
  setSelectedToolId: (id: string | null) => void;
}

export default function Dashboard({ 
  currentUser, 
  onLogin, 
  onLogout,
  selectedToolId,
  setSelectedToolId
}: DashboardProps) {
  // Navigation inside logged in dashboard
  const [dbTab, setDbTab] = useState<'overview' | 'workspace' | 'campaigns' | 'volunteers' | 'donations' | 'admin'>('overview');
  
  // Auth Form State
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'reset'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authNgoName, setAuthNgoName] = useState('');
  const [authFeedback, setAuthFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  
  // Real Database Lists (synced from backend)
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>([]);
  const [docArchive, setDocArchive] = useState<GeneratedDocument[]>([]);
  
  // Workspace Generator states
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'proposal' | 'campaign' | 'social' | 'fundraise'>('proposal');
  
  // Generator Input variables
  const [proposalInputs, setProposalInputs] = useState({ ngoName: '', projectName: '', fundingGoal: '₹5,00,000', projectDescription: '' });
  const [campaignInputs, setCampaignInputs] = useState({ campaignTopic: '', targetAudience: '', ngoName: '' });
  const [socialInputs, setSocialInputs] = useState({ cause: '', platform: 'LinkedIn', ngoName: '' });
  const [fundraiseInputs, setFundraiseInputs] = useState({ fundraisingObjective: '', ngoName: '' });
  
  // Generator Outputs
  const [aiOutput, setAiOutput] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [genFeedback, setGenFeedback] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  // Forms to append items (simulations)
  const [newCampaign, setNewCampaign] = useState({ title: '', description: '', objective: 'Aid Sourcing', fundsGoal: '' });
  const [newVolunteer, setNewVolunteer] = useState({ name: '', email: '', phone: '', role: 'Digital Tutor' });
  const [newDonation, setNewDonation] = useState({ amount: '', donorName: '', donorEmail: '', campaignId: '' });

  // Load state on tool select
  useEffect(() => {
    if (selectedToolId) {
      setDbTab('workspace');
      if (selectedToolId === 'proposal') setActiveWorkspaceTab('proposal');
      if (selectedToolId === 'campaign') setActiveWorkspaceTab('campaign');
      if (selectedToolId === 'social') setActiveWorkspaceTab('social');
      if (selectedToolId === 'fundraising') setActiveWorkspaceTab('fundraise');
      setSelectedToolId(null); // consume
    }
  }, [selectedToolId]);

  // Sync state on load and on auth changes
  useEffect(() => {
    if (currentUser) {
      fetchCoreStats();
      // Auto fill generator inputs with NGO names
      setProposalInputs(prev => ({ ...prev, ngoName: currentUser.ngoName || '' }));
      setCampaignInputs(prev => ({ ...prev, ngoName: currentUser.ngoName || '' }));
      setSocialInputs(prev => ({ ...prev, ngoName: currentUser.ngoName || '' }));
      setFundraiseInputs(prev => ({ ...prev, ngoName: currentUser.ngoName || '' }));
    }
  }, [currentUser]);

  const fetchCoreStats = async () => {
    try {
      const [cr, vr, dr, docR] = await Promise.all([
        fetch('/api/campaigns').then(r => r.json()),
        fetch('/api/volunteers').then(r => r.json()),
        fetch('/api/donations').then(r => r.json()),
        fetch('/api/documents').then(r => r.json())
      ]);
      setCampaigns(cr || []);
      setVolunteers(vr || []);
      setDonations(dr || []);
      setDocArchive(docR || []);

      if (currentUser?.role === 'admin') {
        const [usr, supr] = await Promise.all([
          fetch('/api/admin/users').then(r => r.json()),
          fetch('/api/admin/support').then(r => r.json())
        ]);
        setAdminUsers(usr || []);
        setSupportMessages(supr || []);
      }
    } catch (e) {
      console.error("Error loaded core stats from server", e);
    }
  };

  // Auth Operations
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthFeedback(null);
    const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload = authMode === 'login' 
      ? { email: authEmail, password: authPassword }
      : { email: authEmail, password: authPassword, name: authName, ngoName: authNgoName };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      
      if (response.ok) {
        onLogin(data.user);
        setAuthFeedback({ type: 'ok', text: 'Authentication successful! Redirecting...' });
      } else {
        setAuthFeedback({ type: 'err', text: data.error || 'Authentication failed. Please verify entries.' });
      }
    } catch (e) {
       setAuthFeedback({ type: 'err', text: 'Backend route down. Verification failed.' });
    }
  };

  const handleResetSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthFeedback({ type: 'ok', text: `A secure reset password challenge was sent to ${authEmail}. check inbox.` });
  };

  // AI Gen Workspaces Callbacks
  const generateDocument = async (slug: string, payload: any) => {
    setIsGenerating(true);
    setAiOutput('');
    setGenFeedback(null);

    try {
      const res = await fetch(`/api/ai/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        setAiOutput(data.output);
        setDocArchive(prev => [data.document, ...prev]);
      } else {
        setGenFeedback(data.error || 'AI generation failed due to token or authorization challenges.');
      }
    } catch (err: any) {
      setGenFeedback(`Express offline: unable to launch AI call. ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleProposalGen = () => {
    generateDocument('proposal', proposalInputs);
  };

  const handleCampaignGen = () => {
    generateDocument('campaign', campaignInputs);
  };

  const handleSocialGen = () => {
    generateDocument('social', socialInputs);
  };

  const handleFundraiseGen = () => {
    generateDocument('fundraise', fundraiseInputs);
  };

  // Simulated Database Append Submissions
  const handleAddNewCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaign.title || !newCampaign.fundsGoal) return;
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newCampaign, ngoName: currentUser?.ngoName })
      });
      if (res.ok) {
        const data = await res.json();
        setCampaigns(data.campaigns);
        setNewCampaign({ title: '', description: '', objective: 'Aid Sourcing', fundsGoal: '' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApplyVolunteer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVolunteer.name || !newVolunteer.email) return;
    try {
      const res = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newVolunteer, ngoId: currentUser?.ngoId })
      });
      if (res.ok) {
        const data = await res.json();
        setVolunteers(data.volunteers);
        setNewVolunteer({ name: '', email: '', phone: '', role: 'Digital Tutor' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDonation.amount || !newDonation.donorName || !newDonation.campaignId) return;
    const targetCap = campaigns.find(c => c.id === newDonation.campaignId);
    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newDonation, campaignName: targetCap?.title })
      });
      if (res.ok) {
        const data = await res.json();
        setDonations(data.donations);
        setCampaigns(data.campaigns);
        setNewDonation({ amount: '', donorName: '', donorEmail: '', campaignId: '' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateVolunteerStatus = async (id: string, nextStatus: 'approved' | 'rejected') => {
    try {
      const res = await fetch('/api/volunteers/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: nextStatus })
      });
      if (res.ok) {
        const data = await res.json();
        setVolunteers(data.volunteers);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAdminDeleteUser = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        const data = await res.json();
        setAdminUsers(data.users);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAdminResolveMessage = async (id: string) => {
    try {
      const res = await fetch('/api/admin/support/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        const data = await res.json();
        setSupportMessages(data.messages);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Copy-Download Utilities
  const handleCopy = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(aiOutput);
    setCopyStatus('Copied!');
    setTimeout(() => setCopyStatus(null), 2000);
  };

  const handleDownloadMarkdown = () => {
    if (!aiOutput) return;
    const blob = new Blob([aiOutput], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeWorkspaceTab}_draft_${Date.now()}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Chart aggregation datasets
  const activeCampBudgetGraph = campaigns.map(c => ({
    name: c.title.length > 15 ? `${c.title.slice(0, 15)}...` : c.title,
    Raised: c.fundsRaised,
    Goal: c.fundsGoal
  }));

  const volApplicationTimeline = [
    { name: 'Mon', count: 2 },
    { name: 'Tue', count: 4 },
    { name: 'Wed', count: 3 },
    { name: 'Thu', count: 7 },
    { name: 'Fri', count: 5 },
    { name: 'Sat', count: 9 },
    { name: 'Sun', count: 12 }
  ];

  const totalFundsCollectedSum = donations.reduce((acc, d) => acc + d.amount, 0);

  // -------------------------------------------------------------
  // RENDER LAYER A: AUTHENTICATION IF NOT SIGNED IN
  // -------------------------------------------------------------
  if (!currentUser) {
    return (
      <section className="bg-gradient-to-tr from-blue-50/50 via-white to-slate-100/50 min-h-screen py-16 flex items-center justify-center px-4" id="dashboard">
        <div className="w-full max-w-md bg-white border border-slate-200 p-8 rounded-3xl shadow-xl">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">NGOAI Portal</h3>
            <p className="text-xs text-blue-600 font-mono mt-1 font-semibold uppercase tracking-wider">Strategic NGO AI Engine Workspace</p>
          </div>

          {/* Form Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
            <button
              onClick={() => { setAuthMode('login'); setAuthFeedback(null); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${authMode === 'login' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Partner ID Sign In
            </button>
            <button
              onClick={() => { setAuthMode('register'); setAuthFeedback(null); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${authMode === 'register' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Sign Up Organization
            </button>
          </div>

          <form onSubmit={authMode === 'reset' ? handleResetSimulate : handleAuthSubmit} className="space-y-4 text-left">
            {authMode === 'register' && (
              <>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="E.g. David Jenkins"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Your Organization Name</label>
                  <input
                    type="text"
                    required
                    value={authNgoName}
                    onChange={(e) => setAuthNgoName(e.target.value)}
                    placeholder="E.g. Save Children Alliance"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Credentials Email</label>
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="E.g. team-advocacy@ngoai.org"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            {authMode !== 'reset' && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Password Entry</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>
            )}

            {authFeedback && (
              <div className={`p-3 rounded-lg border text-xs flex gap-2 items-center ${
                authFeedback.type === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-red-50 border-red-200 text-red-900'
              }`}>
                {authFeedback.type === 'ok' ? <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" /> : <AlertCircle className="w-4 h-4 shrink-0 text-red-650" />}
                <span>{authFeedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer tracking-wider uppercase transition-all shadow-md shadow-blue-600/10"
            >
              {authMode === 'login' ? 'Validate Credentials' : authMode === 'register' ? 'Register Account' : 'Request Token Reset'}
            </button>

            <div className="pt-2 text-center">
              {authMode === 'login' ? (
                <button type="button" onClick={() => setAuthMode('reset')} className="text-[11px] text-gray-500 hover:text-blue-600 hover:underline">
                  Forgot credentials password?
                </button>
              ) : (
                <button type="button" onClick={() => setAuthMode('login')} className="text-[11px] text-gray-500 hover:text-blue-600 hover:underline">
                  Already have an agency profile? Login
                </button>
              )}
            </div>
          </form>

          {/* Quick instructions indicator for testing */}
          <div className="mt-8 border-t border-slate-100 pt-4 text-left">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded">Credentials Presets</span>
            <div className="grid grid-cols-2 gap-2 mt-2 text-[10px] text-gray-500 leading-normal">
              <div>
                <strong>Admin account:</strong><br />
                admin@ngoai.org / admin123
              </div>
              <div>
                <strong>NGO member:</strong><br />
                education@all.org / education123
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------
  // RENDER LAYER B: LIVE NGO USER DESKTOP/MOBILE WORKSPACE
  // -------------------------------------------------------------
  return (
    <section className="bg-slate-50/40 min-h-screen py-10" id="dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Header Ribbon */}
        <div className="bg-white border border-slate-200 p-6 rounded-3xl mb-8 flex flex-col md:flex-row items-center justify-between gap-4 text-left shadow-xs">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0 animate-pulse">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                {currentUser.ngoName} HUB
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[9px] font-mono font-bold bg-blue-50 text-blue-800 rounded border border-blue-200 uppercase">
                  <ShieldCheck className="w-3 h-3 text-blue-600" /> {currentUser.role}
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">Logged as: <strong>{currentUser.name}</strong> • active session synchronized securely.</p>
            </div>
          </div>

          {/* Action Ribbon Area */}
          <div className="flex gap-2">
            <button 
              onClick={fetchCoreStats} 
              className="p-2 border border-slate-250 hover:border-blue-500 hover:text-blue-600 rounded-xl cursor-pointer bg-white text-slate-600 transition-all text-xs flex items-center gap-1.5 font-medium"
              title="Refresh database collections"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Synchronize Records
            </button>
            <button 
              onClick={onLogout} 
              className="p-2 bg-red-50 hover:bg-red-100 border border-red-200 hover:border-red-300 text-red-700 rounded-xl cursor-pointer transition-all text-xs flex items-center gap-1.5 font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Section Selector Tab column (Left Sidebar in wide screens) */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none w-full">
            <button
              onClick={() => setDbTab('overview')}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-left font-semibold text-xs uppercase tracking-wider cursor-pointer transition-all shrink-0 lg:shrink w-auto lg:w-full border ${
                dbTab === 'overview' 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <TrendingUp className="w-4 h-4 shrink-0" /> Monitor Overview
            </button>

            <button
              onClick={() => setDbTab('workspace')}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-left font-semibold text-xs uppercase tracking-wider cursor-pointer transition-all shrink-0 lg:shrink w-auto lg:w-full border ${
                dbTab === 'workspace' 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" /> AI Workspace
            </button>

            <button
              onClick={() => setDbTab('campaigns')}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-left font-semibold text-xs uppercase tracking-wider cursor-pointer transition-all shrink-0 lg:shrink w-auto lg:w-full border ${
                dbTab === 'campaigns' 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Megaphone className="w-4 h-4 shrink-0" /> NGO Campaigns
            </button>

            <button
              onClick={() => setDbTab('volunteers')}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-left font-semibold text-xs uppercase tracking-wider cursor-pointer transition-all shrink-0 lg:shrink w-auto lg:w-full border ${
                dbTab === 'volunteers' 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <UserCheck className="w-4 h-4 shrink-0" /> Volunteers Panel
            </button>

            <button
              onClick={() => setDbTab('donations')}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-left font-semibold text-xs uppercase tracking-wider cursor-pointer transition-all shrink-0 lg:shrink w-auto lg:w-full border ${
                dbTab === 'donations' 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Coins className="w-4 h-4 shrink-0" /> Donations Tracker
            </button>

            {currentUser.role === 'admin' && (
              <button
                onClick={() => setDbTab('admin')}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-left font-semibold text-xs uppercase tracking-wider cursor-pointer transition-all shrink-0 lg:shrink w-auto lg:w-full border ${
                  dbTab === 'admin' 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                    : 'bg-white text-slate-200 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" /> Admin Console
              </button>
            )}
          </div>

          {/* Active Panel Viewport Container */}
          <div className="lg:col-span-9 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl text-left shadow-xs min-h-[480px]">
            
            {/* -------------------------------------------------------------
                TAB 1: SYSTEM MONITOR OVERVIEW
                ------------------------------------------------------------- */}
            {dbTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight">Active Core Analytics</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">Live measurements tracking ongoing campaigns funding margins and cumulative volunteer engagement.</p>
                      {/* Grid Overview Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl">
                    <div className="text-[10px] text-blue-800 uppercase font-mono font-bold tracking-widest mb-1.5 flex items-center justify-between">
                      Campaigns count <Megaphone className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="font-mono text-2xl font-bold text-slate-800">{campaigns.length} Active</div>
                    <p className="text-[10px] text-slate-400 mt-1 leading-none">Campaign paths configured</p>
                  </div>

                  <div className="bg-slate-50/60 border border-slate-200/80 p-4 rounded-2xl">
                    <div className="text-[10px] text-slate-600 uppercase font-mono font-bold tracking-widest mb-1.5 flex items-center justify-between">
                      Volunteers Registry <Users className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="font-mono text-xl font-bold text-slate-800 leading-tight">{volunteers.length} Engaged</div>
                    <p className="text-[10px] text-slate-400 mt-1 leading-none">Active help partners</p>
                  </div>

                  <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-2xl">
                    <div className="text-[10px] text-indigo-800 uppercase font-mono font-bold tracking-widest mb-1.5 flex items-center justify-between">
                      Funds Raised <Heart className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="font-mono text-2xl font-bold text-slate-800">₹{totalFundsCollectedSum.toLocaleString()}</div>
                    <p className="text-[10px] text-slate-400 mt-1 leading-none">Of designated targets</p>
                  </div>

                  <div className="bg-blue-50/30 border border-slate-200/60 p-4 rounded-2xl">
                    <div className="text-[10px] text-slate-700 uppercase font-mono font-bold tracking-widest mb-1.5 flex items-center justify-between">
                      AI Docs Archived <FileText className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="font-mono text-2xl font-bold text-slate-800">{docArchive.length} Drafts</div>
                    <p className="text-[10px] text-slate-400 mt-1 leading-none">Proposals & appeal writes</p>
                  </div>
                </div>

                {/* Interactive Analytics Diagrams */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Campaign financial graph */}
                  <div className="bg-slate-50/40 border border-slate-200 p-4 rounded-2xl">
                    <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400 mb-4 text-left">Active Campaigns Sourcing Metrics</h4>
                    <div className="h-[200px] w-full text-xs">
                      {activeCampBudgetGraph.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={activeCampBudgetGraph} margin={{ left: -20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="name" tick={{ fontSize: 9 }} />
                            <YAxis tick={{ fontSize: 9 }} />
                            <Tooltip />
                            <Legend wrapperStyle={{ fontSize: 10 }} />
                            <Bar dataKey="Raised" fill="#2563eb" rx={2} />
                            <Bar dataKey="Goal" fill="#94a3b8" rx={2} />
                          </BarChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full flex items-center justify-center text-slate-400 font-mono">No campaigns mapped yet</div>
                      )}
                    </div>
                  </div>

                  {/* Volunteer registration analytics */}
                  <div className="bg-slate-50/40 border border-slate-200 p-4 rounded-2xl">
                    <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400 mb-4 text-left">Weekly Volunteer Sourcing Count</h4>
                    <div className="h-[200px] w-full text-xs">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={volApplicationTimeline} margin={{ left: -25 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="name" tick={{ fontSize: 9 }} />
                          <YAxis tick={{ fontSize: 9 }} />
                          <Tooltip />
                          <Area type="monotone" dataKey="count" stroke="#2563eb" fill="#dbeafe" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                </div>

                {/* Recent Activity Log Feeds */}
                <div className="bg-slate-50/40 border border-slate-200 p-6 rounded-2xl text-left">
                  <h4 className="text-sm font-bold text-slate-800 mb-4">Live Activity Logger</h4>
                  <div className="flow-root">
                    <ul className="-mb-8">
                      {donations.slice(0, 3).map((don, idx) => (
                        <li key={don.id}>
                          <div className="relative pb-8">
                            {idx !== donations.length - 1 && <span className="absolute top-4 left-4 -ml-0.5 h-full w-0.5 bg-slate-200" aria-hidden="true" />}
                            <div className="relative flex space-x-3 text-left">
                              <div>
                                <span className="h-8 w-8 rounded-full bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center ring-4 ring-white">
                                  <Coins className="w-4 h-4" />
                                </span>
                              </div>
                              <div className="flex-1 min-w-0 pt-1.5">
                                <p className="text-xs text-slate-500">
                                  Donation of <strong className="text-slate-800">₹{don.amount.toLocaleString()}</strong> received from <strong className="text-slate-800">{don.donorName}</strong> for <span className="text-blue-600 font-semibold">{don.campaignName}</span>.
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                      
                      {volunteers.slice(0, 2).map((vol, idx) => (
                        <li key={vol.id}>
                          <div className="relative pb-8">
                            <div className="relative flex space-x-3 text-left">
                              <div>
                                <span className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center ring-4 ring-white">
                                  <Users className="w-4 h-4" />
                                </span>
                              </div>
                              <div className="flex-1 min-w-0 pt-1.5">
                                <p className="text-xs text-slate-500">
                                  New volunteer application submitted by <strong className="text-slate-800">{vol.name}</strong> as <strong className="text-blue-600">{vol.role}</strong> (Status: {vol.status}).
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>            </div>

              </div>
            )}

            {/* -------------------------------------------------------------
                TAB 2: AI GENERATOR WORKSPACES
                ------------------------------------------------------------- */}
            {dbTab === 'workspace' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight">NGOAI Core Generator Workspace</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">Securely access server-side Gemini 3.5-flash templates to generate professional proposals, digital strategies, copy designs, or appeal layouts.</p>
                </div>

                {/* Sub-tabs for each tool */}
                <div className="flex flex-wrap border-b border-slate-200 gap-2 pb-1 text-xs">
                  <button
                    onClick={() => { setActiveWorkspaceTab('proposal'); setAiOutput(''); setGenFeedback(null); }}
                    className={`py-2 px-3 border-b-2 font-bold cursor-pointer transition-all ${activeWorkspaceTab === 'proposal' ? 'border-blue-600 text-blue-700 font-extrabold focus:outline-hidden' : 'border-transparent text-slate-400 hover:text-slate-700'}`}
                  >
                    AI Grant Proposal
                  </button>

                  <button
                    onClick={() => { setActiveWorkspaceTab('campaign'); setAiOutput(''); setGenFeedback(null); }}
                    className={`py-2 px-3 border-b-2 font-bold cursor-pointer transition-all ${activeWorkspaceTab === 'campaign' ? 'border-blue-600 text-blue-700 font-extrabold focus:outline-hidden' : 'border-transparent text-slate-400 hover:text-slate-700'}`}
                  >
                    AI Campaign Planner
                  </button>

                  <button
                    onClick={() => { setActiveWorkspaceTab('social'); setAiOutput(''); setGenFeedback(null); }}
                    className={`py-2 px-3 border-b-2 font-bold cursor-pointer transition-all ${activeWorkspaceTab === 'social' ? 'border-blue-600 text-blue-700 font-extrabold focus:outline-hidden' : 'border-transparent text-slate-400 hover:text-slate-700'}`}
                  >
                    AI Social Generator
                  </button>

                  <button
                    onClick={() => { setActiveWorkspaceTab('fundraise'); setAiOutput(''); setGenFeedback(null); }}
                    className={`py-2 px-3 border-b-2 font-bold cursor-pointer transition-all ${activeWorkspaceTab === 'fundraise' ? 'border-blue-600 text-blue-700 font-extrabold focus:outline-hidden' : 'border-transparent text-slate-400 hover:text-slate-700'}`}
                  >
                    AI Fundraising Appeals
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Inputs Column */}
                  <div className="lg:col-span-5 space-y-4">
                    
                    {/* Tool 1: Proposal Input panel */}
                    {activeWorkspaceTab === 'proposal' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Applicant NGO Name</label>
                          <input
                            type="text"
                            value={proposalInputs.ngoName}
                            onChange={(e) => setProposalInputs({ ...proposalInputs, ngoName: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Project/Asset Name</label>
                          <input
                            type="text"
                            value={proposalInputs.projectName}
                            onChange={(e) => setProposalInputs({ ...proposalInputs, projectName: e.target.value })}
                            placeholder="E.g. Clean drinking wells expansion"
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Requested Financial Goal</label>
                          <input
                            type="text"
                            value={proposalInputs.fundingGoal}
                            onChange={(e) => setProposalInputs({ ...proposalInputs, fundingGoal: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Project Description & Context</label>
                          <textarea
                            rows={4}
                            value={proposalInputs.projectDescription}
                            onChange={(e) => setProposalInputs({ ...proposalInputs, projectDescription: e.target.value })}
                            placeholder="State what the funding supports, location, timeline, and who benefits..."
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <button
                          onClick={handleProposalGen}
                          disabled={isGenerating}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs text-white bg-gradient-to-r from-blue-600 via-indigo-650 to-indigo-700 font-bold tracking-wider uppercase cursor-pointer transition-all shadow-md shadow-blue-500/15"
                        >
                          Draft Grant Proposal
                        </button>
                      </div>
                    )}

                    {/* Tool 2: Campaign inputs */}
                    {activeWorkspaceTab === 'campaign' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Campaign Sponsoring NGO</label>
                          <input
                            type="text"
                            value={campaignInputs.ngoName}
                            onChange={(e) => setCampaignInputs({ ...campaignInputs, ngoName: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Campaign Topic/Cause</label>
                          <input
                            type="text"
                            value={campaignInputs.campaignTopic}
                            onChange={(e) => setCampaignInputs({ ...campaignInputs, campaignTopic: e.target.value })}
                            placeholder="E.g. Reducing trace urban plastic waste"
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Target Audience</label>
                          <input
                            type="text"
                            value={campaignInputs.targetAudience}
                            onChange={(e) => setCampaignInputs({ ...campaignInputs, targetAudience: e.target.value })}
                            placeholder="E.g. University children and local neighborhoods"
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <button
                          onClick={handleCampaignGen}
                          disabled={isGenerating}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs text-white bg-gradient-to-r from-blue-600 via-indigo-650 to-indigo-700 font-bold tracking-wider uppercase cursor-pointer transition-all shadow-md shadow-blue-500/15"
                        >
                          Formulate Campaign Plan
                        </button>
                      </div>
                    )}

                    {/* Tool 3: Social posts copy inputs */}
                    {activeWorkspaceTab === 'social' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Sponsoring NGO Name</label>
                          <input
                            type="text"
                            value={socialInputs.ngoName}
                            onChange={(e) => setSocialInputs({ ...socialInputs, ngoName: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Cause/Topic of the Post</label>
                          <input
                            type="text"
                            value={socialInputs.cause}
                            onChange={(e) => setSocialInputs({ ...socialInputs, cause: e.target.value })}
                            placeholder="E.g. Launching reading labs in remote villages"
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Preferred Destination Platform</label>
                          <select
                            value={socialInputs.platform}
                            onChange={(e) => setSocialInputs({ ...socialInputs, platform: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          >
                            <option value="LinkedIn">LinkedIn Professional</option>
                            <option value="Twitter/X">Twitter/X Brief Hook</option>
                            <option value="Instagram">Instagram Media Slogans</option>
                            <option value="Facebook">Facebook Community Sourcing</option>
                          </select>
                        </div>
                        <button
                          onClick={handleSocialGen}
                          disabled={isGenerating}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs text-white bg-gradient-to-r from-blue-600 via-indigo-650 to-indigo-700 font-bold tracking-wider uppercase cursor-pointer transition-all shadow-md shadow-blue-500/15"
                        >
                          Generate AI Social Posts
                        </button>
                      </div>
                    )}

                    {/* Tool 4: Fundraising email appeals */}
                    {activeWorkspaceTab === 'fundraise' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Managing NGO Team</label>
                          <input
                            type="text"
                            value={fundraiseInputs.ngoName}
                            onChange={(e) => setFundraiseInputs({ ...fundraiseInputs, ngoName: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400 mb-1">Fundraising Objective</label>
                          <textarea
                            rows={4}
                            value={fundraiseInputs.fundraisingObjective}
                            onChange={(e) => setFundraiseInputs({ ...fundraiseInputs, fundraisingObjective: e.target.value })}
                            placeholder="E.g. Sourcing emergency water filtration kits for flood disasters relief..."
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden bg-white"
                          />
                        </div>
                        <button
                          onClick={handleFundraiseGen}
                          disabled={isGenerating}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs text-white bg-gradient-to-r from-blue-600 via-indigo-650 to-indigo-700 font-bold tracking-wider uppercase cursor-pointer transition-all shadow-md shadow-blue-500/15"
                        >
                          Formulate Appeal Email
                        </button>
                      </div>
                    )}

                  </div>

                  {/* Outputs Render Column */}
                  <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 min-h-[350px] relative flex flex-col justify-between">
                    
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                        <span className="text-[10px] font-bold font-mono tracking-widest text-blue-600 uppercase flex items-center gap-1">
                          <RefreshCw className={`w-3 h-3 ${isGenerating ? 'animate-spin' : ''}`} /> live draft output view
                        </span>
                        
                        {aiOutput && (
                          <div className="flex gap-2">
                            <button
                              onClick={handleCopy}
                              className="px-2 py-1 bg-white border border-slate-250 text-slate-700 hover:text-blue-700 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Copy className="w-3 h-3" /> {copyStatus || 'Copy Markdown'}
                            </button>
                            <button
                              onClick={handleDownloadMarkdown}
                              className="px-2 py-1 bg-white border border-slate-250 text-slate-700 hover:text-blue-750 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Download className="w-3 h-3" /> Save File (.md)
                            </button>
                          </div>
                        )}
                      </div>

                      {isGenerating ? (
                        <div className="py-16 text-center flex flex-col items-center gap-3">
                          <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
                          <div className="text-sm font-semibold text-slate-800">NGOAI Machine Splicing...</div>
                          <p className="text-[11px] text-slate-405 italic">Drafting professional financial arrays and emotional message metrics...</p>
                        </div>
                      ) : genFeedback ? (
                        <div className="p-4 bg-red-50 text-red-900 border border-red-200 rounded-xl text-xs flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-650" />
                          <div>
                            <strong>Gemini Challenge Checked:</strong><br />
                            Please check that your GEMINI_API_KEY is configured in the Secrets panel. For presentation, we've registered your inputs so you can still manage campaigns.
                          </div>
                        </div>
                      ) : aiOutput ? (
                        <div className="prose prose-sm text-xs sm:text-sm text-gray-850 max-h-[350px] overflow-y-auto text-left leading-relaxed">
                          <ReactMarkdown>{aiOutput}</ReactMarkdown>
                        </div>
                      ) : (
                        <div className="py-20 text-center text-gray-400 text-xs">
                          Your draft layout will display here in styled Markdown. Adjust settings at the left and click the corresponding draft button.
                        </div>
                      )}
                    </div>

                    {/* Historical Recent Generations panel snippet */}
                    {docArchive.length > 0 && (
                      <div className="mt-8 pt-4 border-t border-slate-200 text-left">
                        <h5 className="text-[10px] font-bold font-mono tracking-wider uppercase text-slate-400 mb-3">Previous Draft Versions</h5>
                        <div className="space-y-2 max-h-[100px] overflow-y-auto">
                          {docArchive.map(doc => (
                            <div 
                              key={doc.id} 
                              onClick={() => setAiOutput(doc.content)}
                              className="p-2 border border-slate-200 rounded-lg hover:border-blue-500 cursor-pointer bg-white flex items-center justify-between text-[11px]"
                            >
                              <span className="font-semibold text-slate-700 truncate max-w-[180px]">{doc.title}</span>
                              <span className="text-[9px] uppercase font-mono bg-slate-150 px-1.5 rounded text-slate-500 font-bold">{doc.type}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              </div>
            )}

            {/* -------------------------------------------------------------
                TAB 3: NGO CAMPAIGNS MANAGER
                ------------------------------------------------------------- */}
            {dbTab === 'campaigns' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight">{currentUser.ngoName} Campaigns</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">Publish new campaigns to solicit donor contributions and draft targeted social copies accordingly.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Register New Form */}
                  <div className="lg:col-span-12 xl:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-800 mb-4">Register New Campaign</h4>
                    <form onSubmit={handleAddNewCampaign} className="space-y-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Campaign Title</label>
                        <input
                          type="text"
                          required
                          value={newCampaign.title}
                          onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                          placeholder="E.g. Ocean Cleanup 2026"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Giving Target (₹)</label>
                        <input
                          type="number"
                          required
                          value={newCampaign.fundsGoal}
                          onChange={(e) => setNewCampaign({ ...newCampaign, fundsGoal: e.target.value })}
                          placeholder="E.g. 50000"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Advocacy objective</label>
                        <select
                          value={newCampaign.objective}
                          onChange={(e) => setNewCampaign({ ...newCampaign, objective: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        >
                          <option value="Education Aid">Education Aid</option>
                          <option value="Environmental Cleanup">Environmental Cleanup</option>
                          <option value="Women Empowerment">Women Empowerment</option>
                          <option value="Refugee Relief">Refugee Relief</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Description</label>
                        <textarea
                          rows={3}
                          value={newCampaign.description}
                          onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                          placeholder="Advise details of the charity drive..."
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md transition-all"
                      >
                        <Plus className="w-4 h-4" /> Publish Active Campaign
                      </button>
                    </form>
                  </div>

                  {/* Registered Listing Grid */}
                  <div className="lg:col-span-12 xl:col-span-7 space-y-4">
                    <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400">Published Agency Campaigns</h4>
                    <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                      {campaigns.map((camp) => (
                        <div key={camp.id} className="p-5 border border-slate-200 bg-white rounded-2xl text-left shadow-2xs">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="inline-flex px-2 py-0.5 text-[9px] font-mono font-bold bg-blue-50 text-blue-800 rounded border border-blue-200 uppercase mb-1">
                                {camp.objective || 'Advocacy'}
                              </span>
                              <h5 className="text-base font-bold text-slate-800">{camp.title}</h5>
                            </div>
                            <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                              camp.status === 'completed' ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-blue-50 text-blue-850 border-blue-200 animate-pulse'
                            }`}>
                              {camp.status}
                            </span>
                          </div>
                          
                          <p className="text-xs text-slate-500 leading-normal mb-4">{camp.description}</p>
                          
                          {/* Financial Progress Indicator */}
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between font-mono font-bold">
                              <span>Raised: <strong className="text-blue-600">₹{camp.fundsRaised.toLocaleString()}</strong></span>
                              <span className="text-slate-400">Target: ₹{camp.fundsGoal.toLocaleString()}</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" 
                                style={{ width: `${Math.min(100, (camp.fundsRaised / camp.fundsGoal) * 100)}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* -------------------------------------------------------------
                TAB 4: VOLUNTEERS APPLICATIONS PANEL
                ------------------------------------------------------------- */}
            {dbTab === 'volunteers' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">Volunteer Engagement Operations</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Apply for active regional openings, or approve incoming digital tutor applications instantly.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Recruitment Application Form */}
                  <div className="lg:col-span-12 xl:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-800 mb-4">Submit Volunteer Registration</h4>
                    <form onSubmit={handleApplyVolunteer} className="space-y-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={newVolunteer.name}
                          onChange={(e) => setNewVolunteer({ ...newVolunteer, name: e.target.value })}
                          placeholder="E.g. David Chang"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Your Email</label>
                        <input
                          type="email"
                          required
                          value={newVolunteer.email}
                          onChange={(e) => setNewVolunteer({ ...newVolunteer, email: e.target.value })}
                          placeholder="E.g. dchang@example.com"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Credentials Mobile Phone</label>
                        <input
                          type="text"
                          value={newVolunteer.phone}
                          onChange={(e) => setNewVolunteer({ ...newVolunteer, phone: e.target.value })}
                          placeholder="+1 555-0100"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Preferred Staff Allocation Name</label>
                        <select
                          value={newVolunteer.role}
                          onChange={(e) => setNewVolunteer({ ...newVolunteer, role: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        >
                          <option value="Digital Literacy Tutor">Digital Literacy Tutor</option>
                          <option value="Tree Planting Supervisor">Tree Planting Supervisor</option>
                          <option value="Crowdfunding Ambassador">Crowdfunding Ambassador</option>
                          <option value="Local Food Coordinator">Local Food Coordinator</option>
                        </select>
                      </div>
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md transition-all"
                      >
                        Apply for Placement
                      </button>
                    </form>
                  </div>

                  {/* Volunteer roster */}
                  <div className="lg:col-span-12 xl:col-span-7 space-y-4">
                    <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400">Volunteer Placement Roster</h4>
                    <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                      {volunteers.map((vol) => (
                        <div key={vol.id} className="p-4 border border-slate-200 bg-white rounded-2xl flex items-center justify-between shadow-2xs">
                          <div className="text-left">
                            <h5 className="text-sm font-bold text-slate-800">{vol.name}</h5>
                            <p className="text-[11px] text-blue-650 font-semibold mt-0.5">{vol.role}</p>
                            <div className="text-[10px] text-slate-400 mt-2 flex flex-wrap gap-2">
                              <span>Email: {vol.email}</span>
                              <span>•</span>
                              <span>Applied: {vol.dateApplied}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-end gap-2 shrink-0">
                            <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                              vol.status === 'approved' 
                                ? 'bg-blue-50 text-blue-800 border-blue-200' 
                                : vol.status === 'rejected' 
                                ? 'bg-slate-100 text-slate-500 border-slate-200' 
                                : 'bg-slate-50 text-slate-600 border-slate-200 animate-pulse'
                            }`}>
                              {vol.status}
                            </span>
                            
                            {vol.status === 'pending' && (
                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => handleUpdateVolunteerStatus(vol.id, 'approved')}
                                  className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-750 hover:text-blue-850 rounded border border-blue-200 text-[10px] font-bold cursor-pointer transition-colors"
                                >
                                  Accept
                                </button>
                                <button
                                  onClick={() => handleUpdateVolunteerStatus(vol.id, 'rejected')}
                                  className="px-2 py-1 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-805 rounded border border-slate-200 text-[10px] font-bold cursor-pointer transition-colors"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* -------------------------------------------------------------
                TAB 5: DONATIONS TRACKER
                ------------------------------------------------------------- */}
            {dbTab === 'donations' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">Philanthropic Giving Tracker</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Enter verified, simulated donor contributions into the database, which immediately triggers giving stats updates and increments campaign totals.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Simulate Donation Form */}
                  <div className="lg:col-span-12 xl:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-800 mb-4">Record Simulated Contribution</h4>
                    <form onSubmit={handleSendDonation} className="space-y-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Contributor Sponsoring Entity Name</label>
                        <input
                          type="text"
                          required
                          value={newDonation.donorName}
                          onChange={(e) => setNewDonation({ ...newDonation, donorName: e.target.value })}
                          placeholder="E.g. Michael Chang"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Donor Email</label>
                        <input
                          type="email"
                          value={newDonation.donorEmail}
                          onChange={(e) => setNewDonation({ ...newDonation, donorEmail: e.target.value })}
                          placeholder="E.g. giving@chang-trust.org"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Donation Amount (₹)</label>
                        <input
                          type="number"
                          required
                          value={newDonation.amount}
                          onChange={(e) => setNewDonation({ ...newDonation, amount: e.target.value })}
                          placeholder="E.g. 500"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">Designated Active Campaign Sourcing Target</label>
                        <select
                          required
                          value={newDonation.campaignId}
                          onChange={(e) => setNewDonation({ ...newDonation, campaignId: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                        >
                          <option value="">-- Choose Target Campaign --</option>
                          {campaigns.map(c => (
                            <option key={c.id} value={c.id}>{c.title} ({c.ngoName})</option>
                          ))}
                        </select>
                      </div>
                      
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md transition-all"
                      >
                        Process Simulation Donation
                      </button>
                    </form>
                  </div>

                  {/* Donations Listing */}
                  <div className="lg:col-span-12 xl:col-span-7 space-y-4">
                    <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400">Historic Donation Ledger</h4>
                    <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                      {donations.map((don) => (
                        <div key={don.id} className="p-4 border border-slate-200 bg-white rounded-2xl flex items-center justify-between shadow-xs">
                          <div className="text-left flex items-center w-full min-w-0 mr-4">
                            <span className="w-9 h-9 rounded-full bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                              <Coins className="w-5 h-5" />
                            </span>
                            <div className="ml-3 truncate">
                              <h5 className="text-sm font-bold text-slate-800 truncate">{don.donorName}</h5>
                              <p className="text-[10px] text-slate-400 mt-1 truncate">Target campaign: <strong className="text-slate-600">{don.campaignName}</strong></p>
                              <span className="text-[9px] font-mono text-slate-400 block mt-1">Processed: {new Date(don.date).toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-base font-extrabold text-blue-600 font-mono block">
                              +₹{don.amount.toLocaleString()}
                            </span>
                            <span className="text-[8px] inline-block uppercase font-mono tracking-wider font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100/60 mt-1">
                              Completed
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* -------------------------------------------------------------
                TAB 6: ADMINISTRATIVE CONSOLE
                ------------------------------------------------------------- */}
            {dbTab === 'admin' && currentUser.role === 'admin' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">NGOAI Central Command Console</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Manage system databases, moderate user credentials lists, and reply to client support inquiries directly.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Database Roster Panel */}
                  <div className="lg:col-span-12 xl:col-span-6 space-y-4">
                    <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400 text-left">Partner Registry Credentials Database</h4>
                    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                      {adminUsers.map(user => (
                        <div key={user.id} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between text-xs shadow-2xs">
                          <div className="text-left">
                            <strong className="text-slate-800 font-bold">{user.name}</strong>
                            <p className="text-[10px] text-slate-500">{user.email}</p>
                            <span className="inline-flex items-center gap-1.5 text-[8.5px] uppercase font-mono font-bold bg-blue-50/55 border border-blue-100/40 text-blue-700 px-1.5 py-0.5 rounded mt-1">
                              NGO: {user.ngoName || 'N/A'} • Role: {user.role}
                            </span>
                          </div>

                          {user.email !== 'admin@ngoai.org' && (
                            <button
                              onClick={() => handleAdminDeleteUser(user.id)}
                              className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded text-slate-600 cursor-pointer transition-colors"
                              title="Delete user credentials"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Support Moderation Panel */}
                  <div className="lg:col-span-12 xl:col-span-6 space-y-4">
                    <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400 text-left">Inbound Client Support Center</h4>
                    <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                      {supportMessages.map(msg => (
                        <div key={msg.id} className="p-4 border border-slate-200 bg-white rounded-2xl text-left text-xs leading-normal relative shadow-2xs">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <strong className="text-slate-800 font-bold">{msg.name}</strong>
                              <span className="text-[10px] font-mono text-slate-400 block">{msg.email}</span>
                            </div>
                            <span className={`inline-flex px-1.5 py-0.5 rounded text-[8.5px] font-mono font-bold uppercase border ${
                              msg.status === 'replied' ? 'bg-slate-55 text-slate-500 border-slate-200' : 'bg-blue-50 text-blue-800 border-blue-200'
                            }`}>
                              {msg.status}
                            </span>
                          </div>
                          
                          <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-lg border border-slate-150 my-3 leading-relaxed">
                            "{msg.message}"
                          </p>

                          {msg.status === 'unread' && (
                            <button
                              onClick={() => handleAdminResolveMessage(msg.id)}
                              className="w-full inline-flex items-center justify-center gap-1 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-850 rounded font-semibold text-[10px] cursor-pointer transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Reply & Resolve Ticket
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
