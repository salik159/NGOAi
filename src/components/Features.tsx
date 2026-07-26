import React from 'react';
import { 
  FileEdit, Share2, BarChart3, HelpCircle, Languages, LineChart, 
  Heart, Users, SearchCode, Database, CheckCircle 
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Features() {
  const featuresList = [
    {
      title: "AI Document Generation",
      desc: "Instant draft production of multi-page proposals, appeals, and reports that align with official public policy standards.",
      icon: FileEdit,
      color: "text-blue-600 bg-blue-50/80 border border-blue-200"
    },
    {
      title: "Social Media Automation",
      desc: "Context-aware campaigns tailored specifically to platforms like LinkedIn, Instagram, and Facebook in seconds.",
      icon: Share2,
      color: "text-emerald-600 bg-emerald-50/80 border border-emerald-200"
    },
    {
      title: "Analytics Dashboard",
      desc: "Full overview monitoring including live fundraising, volunteer sign-up rates, and ongoing active charity drives.",
      icon: BarChart3,
      color: "text-blue-600 bg-blue-50/80 border border-blue-250"
    },
    {
      title: "Smart Recommendations",
      desc: "AI recommendations evaluating existing copy to advise better emotional engagement scores or call-to-action hooks.",
      icon: HelpCircle,
      color: "text-indigo-600 bg-indigo-50/80 border border-indigo-200"
    },
    {
      title: "Multi-language Support",
      desc: "Draft documents, social appeals, and newsletters translated instantly to transcend regional linguistic boundaries.",
      icon: Languages,
      color: "text-blue-650 bg-blue-55 border border-blue-200"
    },
    {
      title: "Campaign Tracking",
      desc: "Dynamic feedback charts showing real financial success rates and goal comparisons for active projects.",
      icon: LineChart,
      color: "text-indigo-650 bg-indigo-50/80 border border-indigo-200"
    },
    {
      title: "Donor Management System",
      desc: "Coordinate giving history, process simulation donations, and send automated progress reports to sustain giving ties.",
      icon: Heart,
      color: "text-blue-600 bg-blue-50/80 border border-blue-200"
    },
    {
      title: "Volunteer Management",
      desc: "Track applicant details, match preferred role allocations, and update application status immediately.",
      icon: Users,
      color: "text-blue-650 bg-blue-55 border border-blue-200"
    },
    {
      title: "Grant Opportunity Finder",
      desc: "Scan structural requirements to advise which regional or corporate grants best represent your core impact topics.",
      icon: SearchCode,
      color: "text-indigo-650 bg-indigo-50/80 border border-indigo-200"
    },
    {
      title: "Real-time Reporting",
      desc: "Keep stakeholders updated with simple summaries of finances, work progress, and verified volunteer teams.",
      icon: Database,
      color: "text-emerald-600 bg-emerald-50/80 border border-emerald-205"
    }
  ];

  return (
    <section className="py-20 bg-slate-50/50 border-b border-slate-200/65" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Features Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Core Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-1">
            Engineered Specifically for Non-profit Scale
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            A high-impact suite of workflow automation assets that level the playing field, ensuring any size NGO can compete globally.
          </p>
        </div>

        {/* Bento/Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="bg-white border border-slate-200 p-6 rounded-2xl text-left hover:shadow-lg transition-all duration-200"
              >
                <div className="flex gap-4">
                  {/* Styled Icon wrapper */}
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${feat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-800 leading-tight">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
