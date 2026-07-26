import React from 'react';
import { FileText, Megaphone, Share2, ClipboardList, HeartHandshake, Coins, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesProps {
  onSelectService: (toolId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const serviceList = [
    {
      id: "proposal",
      title: "AI Proposal Writer",
      description: "Generate persuasive, detailed grant proposals, funding responses, and structured project applications matching donor expectations seamlessly.",
      features: ["Strategic budget arrays", "Structured executive summaries", "Impact targets generation"],
      icon: FileText,
      color: "from-blue-600 to-indigo-700",
      lightColor: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
      id: "campaign",
      title: "AI Campaign Creator",
      description: "Devise dynamic awareness, climate advocacy, and local event campaign plans with strategic rollouts, key narratives, and KPIs built-in.",
      features: ["Phase rollout calendar", "Emotional marketing angles", "Quantifiable success rates"],
      icon: Megaphone,
      color: "from-blue-600 to-emerald-500",
      lightColor: "text-emerald-650 bg-emerald-50 border-emerald-100"
    },
    {
      id: "social",
      title: "AI Content Generator",
      description: "Produce platform-optimized posts, newsletters, blogs, or press releases. Matches hooks and formatting rules for LinkedIn, Twitter, and Facebook.",
      features: ["Tailored platform variations", "Trending viral hashtags", "Clear call to action hooks"],
      icon: Share2,
      color: "from-blue-600 to-blue-850",
      lightColor: "text-blue-650 bg-blue-50 border-blue-100"
    },
    {
      id: "report",
      title: "Impact Report Assistant",
      description: "Draft comprehensive progress summaries, donor briefs, and qualitative impact analysis reviews highlighting NGO achievements professionally.",
      features: ["Custom visual checklists", "Quantitative statistics summaries", "Structured stakeholder layout"],
      icon: ClipboardList,
      color: "from-indigo-600 to-blue-700",
      lightColor: "text-slate-700 bg-slate-50 border-slate-200"
    },
    {
      id: "volunteer",
      title: "Volunteer Outreach Assistant",
      description: "Formulate recruitment emails, social media invitations, and community engagement schedules to gather energetic and loyal volunteers.",
      features: ["Inspirational recruitment copy", "Clear skill designations", "Event scheduling structures"],
      icon: HeartHandshake,
      color: "from-blue-600 to-emerald-500",
      lightColor: "text-emerald-650 bg-emerald-50 border-emerald-100"
    },
    {
      id: "fundraising",
      title: "Fundraising Support",
      description: "Draft high-conversion fundraising briefs, donation appeals, and personalized letters that inspire urgent donor support and generosity.",
      features: ["Persuasive conversion prompts", "Clear giving tier brackets", "Urgency-focused topic options"],
      icon: Coins,
      color: "from-blue-700 to-emerald-600",
      lightColor: "text-blue-700 bg-blue-55 border-blue-200"
    }
  ];

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Services Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Our Services</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-1">
            Supercharging NGO Workflows with AI Tools
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Eliminate hours of copywriting and conceptual blocks. Access dedicated workspace modules custom-tuned to fit the strict needs of global charities.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white border border-slate-200 p-6 rounded-3xl hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col justify-between text-left group"
              >
                <div>
                  {/* Icon Block */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-5 ${service.lightColor} group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-slate-800 mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Key Feature bullets */}
                  <ul className="space-y-2 mb-6 border-t border-slate-100 pt-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-[11px] font-medium text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Action Link */}
                <button
                  onClick={() => onSelectService(service.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 text-slate-700 hover:text-blue-850 text-xs font-semibold cursor-pointer transition-all mt-4 group"
                >
                  Launch Workspace
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
