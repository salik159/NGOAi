import React from 'react';
import { Award, DollarSign, Users, Megaphone } from 'lucide-react';
import { motion } from 'motion/react';

export default function Stats() {
  const statCards = [
    {
      id: "stat-ngos",
      value: "1,240+",
      label: "NGOs Supported",
      description: "Non-profit organizations globally streamlined via automated AI models.",
      icon: Award,
      colorClass: "bg-blue-50 text-blue-600",
      borderColors: "border-slate-200"
    },
    {
      id: "stat-campaigns",
      value: "8,500+",
      label: "Campaigns Automated",
      description: "Local awareness drives, advocacy agendas, and online events developed.",
      icon: Megaphone,
      colorClass: "bg-emerald-50 text-emerald-650",
      borderColors: "border-slate-200"
    },
    {
      id: "stat-funds",
      value: "$12.4M",
      label: "Academic & Aid Funds",
      description: "Grant proposal writing outcomes securing reliable international giving pools.",
      icon: DollarSign,
      colorClass: "bg-blue-50 text-blue-650",
      borderColors: "border-slate-200"
    },
    {
      id: "stat-volunteers",
      value: "45,000+",
      label: "Volunteers Engaged",
      description: "Recruitment copy generated directly linking volunteers with open opportunities.",
      icon: Users,
      colorClass: "bg-slate-100 text-slate-700",
      borderColors: "border-slate-200"
    }
  ];

  return (
    <section className="py-16 bg-slate-50/50 border-y border-slate-200/60" id="stats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core header explanation */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Empowering Non-profits with Real-World Growth
          </h2>
          <p className="mt-2 text-base text-slate-650 leading-relaxed text-slate-600">
            Our technology matches localized intelligence with rapid AI processing to bypass standard bureaucratic and administrative blockages.
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                id={stat.id}
                className={`p-6 bg-white border ${stat.borderColors} rounded-2xl hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 text-left flex flex-col justify-between`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl ${stat.colorClass} flex items-center justify-center mb-4 border border-slate-150`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="font-mono text-3xl font-bold tracking-tight text-slate-800">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-700 mt-1">
                    {stat.label}
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
