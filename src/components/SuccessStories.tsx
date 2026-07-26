import React, { useState } from 'react';
import { BookOpen, Leaf, Sparkles, TrendingUp, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface Story {
  id: string;
  ngoName: string;
  title: string;
  tagline: string;
  problem: string;
  aiSolution: string;
  results: string;
  metricLabel: string;
  metricCurrent: string;
  icon: React.ComponentType<any>;
  colors: {
    theme: string;
    text: string;
    badge: string;
    gradient: string;
  };
  chartData: { name: string; impact: number; threshold: number }[];
}

const storiesData: Story[] = [
  {
    id: "edu",
    ngoName: "Education For All",
    title: "Bridging the Remote Reading Gap",
    tagline: "Secured $100K grant funding for off-grid reading tablets.",
    problem: "Over 5,000 schoolchildren in high-altitude communities lacked textbooks, primary schools, and reliable electrical grid infrastructure.",
    aiSolution: "Drafted high-impact solar-tablet fabrication grant proposals via the AI Proposal Generator. The generated logic matched regional aid guidelines.",
    results: "Unanimously awarded $100,000 from the Global Literary trust. Sourced and distributed 500 low-power solar literature tablets within 60 days.",
    metricLabel: "Literacy Rate Progress Check",
    metricCurrent: "92% Progress Rate",
    icon: BookOpen,
    colors: {
      theme: "blue",
      text: "text-blue-600",
      badge: "bg-blue-50 text-blue-800 border-blue-200",
      gradient: "#2563eb"
    },
    chartData: [
      { name: "Month 1", impact: 32, threshold: 40 },
      { name: "Month 2", impact: 45, threshold: 45 },
      { name: "Month 3", impact: 60, threshold: 50 },
      { name: "Month 4", impact: 78, threshold: 55 },
      { name: "Month 5", impact: 85, threshold: 60 },
      { name: "Month 6", impact: 92, threshold: 65 }
    ]
  },
  {
    id: "green",
    ngoName: "Green Future Initiative",
    title: "Million Trees Urban Reforestation",
    tagline: "Coordinated volunteer efforts across 4 major urban zones.",
    problem: "Struggling to build community momentum and coordinate volunteer outreach schedules, resulting in under 500 trees planted each campaign.",
    aiSolution: "Employed the AI Campaign Planner to roll out interactive viral drives and generate custom localized recruitment briefs.",
    results: "Recruited over 3,500 active physical volunteers within weeks. Coordinated smart spatial mapping targets to successfully plant 12,000+ trees.",
    metricLabel: "Reforestation Success Rate",
    metricCurrent: "250K Carbon Mitigated",
    icon: Leaf,
    colors: {
      theme: "emerald",
      text: "text-emerald-650",
      badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
      gradient: "#10b981"
    },
    chartData: [
      { name: "Week 1", impact: 800, threshold: 1000 },
      { name: "Week 2", impact: 2200, threshold: 2000 },
      { name: "Week 3", impact: 4500, threshold: 3000 },
      { name: "Week 4", impact: 8000, threshold: 4000 },
      { name: "Week 5", impact: 11000, threshold: 5000 },
      { name: "Week 6", impact: 15400, threshold: 6000 }
    ]
  },
  {
    id: "women",
    ngoName: "Women Empowerment Network",
    title: "Global Advocacy Outreach Drive",
    tagline: "Multiplied recurring micro-giving counts by 4.2x.",
    problem: "Advocacy copy and traditional email pitches generated less than a 0.8% donor transition rate, leaving resource projects unfunded.",
    aiSolution: "Analyzed past giving triggers and synthesized personalized storytelling frameworks using the AI Fundraising Generator in 4 languages.",
    results: "Raised over $230,000 through multi-channel crowdfunding and micro-contributions. Donor engagement rates jumped from 0.8% to 4.8%.",
    metricLabel: "Donor Sourcing Progression",
    metricCurrent: "4.8x Conversion Rate",
    icon: Sparkles,
    colors: {
      theme: "indigo",
      text: "text-indigo-650",
      badge: "bg-indigo-50 text-indigo-800 border-indigo-200",
      gradient: "#4f46e5"
    },
    chartData: [
      { name: "Q1", impact: 12000, threshold: 15000 },
      { name: "Q2", impact: 35000, threshold: 30000 },
      { name: "Q3", impact: 89000, threshold: 50000 },
      { name: "Q4", impact: 165000, threshold: 75000 },
      { name: "Q5", impact: 210000, threshold: 100000 },
      { name: "Q6", impact: 235000, threshold: 120000 }
    ]
  }
];

export default function SuccessStories() {
  const [activeStoryId, setActiveStoryId] = useState<string>("edu");

  const activeStory = storiesData.find(s => s.id === activeStoryId) || storiesData[0];
  const IconComponent = activeStory.icon;

  return (
    <section className="py-20 bg-white" id="stories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Stories Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Case Studies</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-1">
            Impact in Numbers: NGOAI in the Wild
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Discover how real-world non-profit organizations utilized our automated services to resolve structural bottlenecks and secure global recognition.
          </p>
        </div>

        {/* Tab Selection Area */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {storiesData.map((story) => (
            <button
              key={story.id}
              onClick={() => setActiveStoryId(story.id)}
              className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                activeStoryId === story.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/10'
                  : 'bg-white border-slate-200 text-slate-750 hover:bg-slate-50'
              }`}
            >
              {story.ngoName}
            </button>
          ))}
        </div>

        {/* Story details layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Summary / Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-lg text-xs font-bold font-mono tracking-wide ${activeStory.colors.badge}`}>
              <IconComponent className="w-3.5 h-3.5" />
              {activeStory.title}
            </span>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
              {activeStory.ngoName}: <span className="text-slate-500 font-normal">{activeStory.tagline}</span>
            </h3>

            {/* Problem section */}
            <div className="p-4 bg-red-50/50 rounded-2xl border border-red-100 relative">
              <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-mono font-bold text-red-600 bg-red-100 px-1.5 py-0.5 rounded-sm">
                <ShieldAlert className="w-3 h-3 text-red-600" /> STAKEHOLDER CRISIS
              </div>
              <h4 className="text-xs font-bold text-red-800 uppercase tracking-widest font-mono">The Problem Faced</h4>
              <p className="text-xs sm:text-sm text-red-950 mt-2 leading-relaxed">{activeStory.problem}</p>
            </div>

            {/* AI Solution section */}
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 relative">
              <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-mono font-bold text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded-sm">
                <Sparkles className="w-3 h-3 text-blue-600 animate-spin" /> NGOAI MODULE
              </div>
              <h4 className="text-xs font-bold text-blue-805 uppercase tracking-widest font-mono">AI-Augmented Intervention</h4>
              <p className="text-xs sm:text-sm text-blue-950 mt-2 leading-relaxed">{activeStory.aiSolution}</p>
            </div>

            {/* Result bullet details */}
            <div className="p-4 bg-emerald-50/30 rounded-2xl border border-emerald-100 relative">
              <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-sm">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> IMPACT REACHED
              </div>
              <h4 className="text-xs font-bold text-emerald-805 uppercase tracking-widest font-mono">Quantified Results</h4>
              <p className="text-xs sm:text-sm text-emerald-950 mt-2 leading-relaxed">{activeStory.results}</p>
            </div>
          </div>

          {/* Recharts Analytics Progression Column */}
          <div className="lg:col-span-6 p-6 bg-slate-50/60 rounded-3xl border border-slate-200 relative">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-sm font-bold text-slate-800 leading-tight">
                  {activeStory.metricLabel}
                </h4>
                <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 mt-1 font-medium">
                  Active monitoring telemetry via NGOAI
                </p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-white shadow-xs px-2.5 py-1 rounded-full border border-slate-200">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {activeStory.metricCurrent}
                </span>
              </div>
            </div>

            {/* Recharts Render Container */}
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={activeStory.chartData}
                  margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="colorImpact" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={activeStory.colors.gradient} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={activeStory.colors.gradient} stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: '#64748b', fontSize: 10 }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: '#64748b', fontSize: 10 }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '11px', background: '#ffffff' }}
                    itemStyle={{ color: activeStory.colors.gradient }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="impact" 
                    stroke={activeStory.colors.gradient} 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorImpact)" 
                    name="NGO AI Output"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="threshold" 
                    stroke="#94a3b8" 
                    strokeWidth={1}
                    strokeDasharray="4 4"
                    fill="none" 
                    name="Historic Target Line"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
