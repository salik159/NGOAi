import React from 'react';
import { Heart, Mail, Phone, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  setActiveSection: (sec: string) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavFooter = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 text-left pb-12 border-b border-gray-800">
          
          {/* Brand/Column 1 */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavFooter('home')}>
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 text-white">
                <Heart className="w-5 h-5 fill-white/10" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white flex items-center">
                NGO<span className="text-blue-500">AI</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Connecting localized humanitarian heart with artificial intelligence. Saving hours of paperwork so non-profits can operate dynamically in the field.
            </p>
            <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 max-w-fit">
              Secure Cloud Native Workspace
            </div>
          </div>

          {/* Quick links Columns */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-200 font-mono">Navigation</h4>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => handleNavFooter('home')} className="hover:text-blue-400 cursor-pointer transition-colors">Home</button></li>
              <li><button onClick={() => handleNavFooter('about')} className="hover:text-blue-400 cursor-pointer transition-colors">About Us</button></li>
              <li><button onClick={() => handleNavFooter('services')} className="hover:text-blue-400 cursor-pointer transition-colors">Services</button></li>
              <li><button onClick={() => handleNavFooter('features')} className="hover:text-blue-400 cursor-pointer transition-colors">Features</button></li>
              <li><button onClick={() => handleNavFooter('stories')} className="hover:text-blue-400 cursor-pointer transition-colors">Stories</button></li>
            </ul>
          </div>

          {/* Service Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-200 font-mono">Automated AI Services</h4>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => handleNavFooter('services')} className="hover:text-blue-400 cursor-pointer transition-colors">AI Grant Proposal Writer</button></li>
              <li><button onClick={() => handleNavFooter('services')} className="hover:text-blue-400 cursor-pointer transition-colors">AI Campaign Strategy Planner</button></li>
              <li><button onClick={() => handleNavFooter('services')} className="hover:text-blue-400 cursor-pointer transition-colors">AI Social Post Constructor</button></li>
              <li><button onClick={() => handleNavFooter('services')} className="hover:text-blue-400 cursor-pointer transition-colors">AI Impact Reports Engine</button></li>
              <li><button onClick={() => handleNavFooter('services')} className="hover:text-blue-400 cursor-pointer transition-colors">Fundraising & Appeal Copywriter</button></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-200 font-mono">Policies & Rules</h4>
            <ul className="space-y-1.5 text-xs">
              <li><a href="#privacy" className="hover:text-blue-400 transition-colors flex items-center gap-1">Privacy Policy <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#terms" className="hover:text-blue-400 transition-colors flex items-center gap-1">Terms & Conditions <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#licensing" className="hover:text-blue-400 transition-colors flex items-center gap-1">NGO Special Licensing <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#api" className="hover:text-blue-400 transition-colors flex items-center gap-1">Developer API Gateway <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

        </div>

        {/* Outer footer block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>
            © {currentYear} NGOAI Global. Empowering NGOs Through Artificial Intelligence. All Rights Reserved.
          </span>
          <div className="flex gap-4">
            <a href="mailto:support@ngoai.org" className="hover:text-blue-400 transition-colors flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> support@ngoai.org
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
