import React from 'react';
import { Target, Heart, Eye, Award, Calendar, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      title: "Our Mission",
      desc: "To democratize advanced AI algorithms, placing enterprise-grade drafting and campaigning directly into the hands of charities with minimal tech overhead.",
      icon: Target,
      color: "text-blue-600 bg-blue-50/70 border-blue-200"
    },
    {
      title: "Our Vision",
      desc: "A globally equitable philanthropic ecosystem where localized agencies bypass heavy back-office cost structures to devote 95% of receipts to primary field operations.",
      icon: Eye,
      color: "text-indigo-600 bg-indigo-50/70 border-indigo-200"
    },
    {
      title: "Our Core Impact",
      desc: "Saving the global philanthropic workforce an estimated 8 million cumulative administrative hours, transforming technical copy writing from weeks to seconds.",
      icon: Heart,
      color: "text-emerald-600 bg-emerald-50/70 border-emerald-250"
    }
  ];

  const timeline = [
    { year: "2024", title: "Inception & Concept", desc: "First release of localized text-parsing helpers connected to community schools in East Asia." },
    { year: "2025", title: "V2 Infrastructure", desc: "Successfully bridged automated grant criteria checking, helping partners source and finalize secure funding." },
    { year: "2026", title: "NGOAI Enterprise Upgrade", desc: "Introduced client workspaces, multi-language fundraising copies, and dynamic performance trackers." }
  ];

  const team = [
    {
      name: "Sarah Jenkins",
      role: "CEO & Founder",
      bio: "12+ years in international charity management and tech integrations.",
      bg: "bg-blue-50 text-blue-700",
      imageText: "SJ"
    },
    {
      name: "David Carter",
      role: "Strategic Campaign Director",
      bg: "bg-slate-100 text-slate-700",
      bio: "Former growth lead for global education charities and humanitarian aid projects.",
      imageText: "DC"
    },
    {
      name: "Elena Rostova",
      role: "Principal AI Engineer",
      bio: "Machine learning research practitioner focusing on natural language models.",
      bg: "bg-emerald-50 text-emerald-700",
      imageText: "ER"
    }
  ];

  return (
    <section className="py-20 bg-slate-50/50 border-b border-slate-200/65" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Our Identity</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-1">
            Bridging AI Ingenuity with Humanitarian Heart
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            NGOAI is an all-in-one AI SaaS crafted specifically to alleviate the specific administrative hurdles that exhaust resource-constrained non-profit teams.
          </p>
        </div>

        {/* Triple pillars layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-slate-200 p-7 rounded-2xl shadow-xs text-left"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 ${v.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Why NGOs Need AI section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 text-left">
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight mb-5">
              Why NGOs Urgently Need AI
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="font-mono text-blue-600 font-bold">01.</div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Overcoming Administrative Exhaustion</h4>
                  <p className="text-xs text-slate-500 mt-1">Smaller aid structures devote up to 40% of their schedules to manual reports, social updates, and email pitches. NGOAI cuts drafting down to single-click generation.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="font-mono text-indigo-600 font-bold">02.</div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Competitive Sourcing Rates</h4>
                  <p className="text-xs text-slate-500 mt-1">Securing grant funding requires aligning proposals with specialized donor jargon and formatting criteria. Our AI optimizer adapts content to fit target directives.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="font-mono text-emerald-600 font-bold">03.</div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Expanding Local Reach</h4>
                  <p className="text-xs text-slate-500 mt-1">Non-profits struggle with consistent multilingual outreach. AI document copy writers translate campaign ideas in real-time, matching regional cultural nuances.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 relative">
            <div className="absolute top-4 right-4 bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[10px] font-mono font-bold border border-blue-100">
              GROWTH ROADMAP
            </div>
            <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 text-left mb-6">Organization Timeline</h4>
            <div className="space-y-6 text-left relative before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-0.5 before:bg-slate-100">
              {timeline.map((item) => (
                <div key={item.year} className="relative pl-10 flex flex-col gap-1">
                  <div className="absolute left-[8px] top-1.5 w-4 h-4 rounded-full border-4 border-white bg-blue-600 ring-2 ring-blue-100" />
                  <span className="font-mono text-xs font-bold text-blue-600">{item.year}</span>
                  <strong className="text-sm text-slate-800 font-semibold">{item.title}</strong>
                  <span className="text-xs text-slate-500 leading-relaxed">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team section */}
        <div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight mb-8">Our Leadership Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="p-6 bg-white border border-slate-200 rounded-2xl text-left flex flex-col gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg font-mono ${member.bg} border border-slate-200/50`}>
                  {member.imageText}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800">{member.name}</h4>
                  <div className="text-xs font-semibold text-blue-600">{member.role}</div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
