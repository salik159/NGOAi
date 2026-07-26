import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatusMsg({ type: 'err', text: 'Please complete all form inputs.' });
      return;
    }

    setIsSubmitting(true);
    setStatusMsg(null);

    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setStatusMsg({ type: 'ok', text: data.message || 'Support request recorded! Our team will contact you shortly.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatusMsg({ type: 'err', text: data.error || 'Unable to register support card. Please try again.' });
      }
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'err', text: 'Error contacting Express backend router.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-slate-50/50 text-left border-y border-slate-200/60" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-1">
            Let's Amplify Your Impact Together
          </h2>
          <p className="mt-4 text-base text-slate-650 leading-relaxed text-slate-600">
            Have questions about regional security rules, customized AI integrations, or special licensing tiers? Drop us a line.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information & Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight">Organization Coordinates</h3>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono">Outreach Support</h4>
                  <a href="mailto:support@ngoai.org" className="text-sm font-semibold text-slate-800 hover:text-blue-650 transition-colors">support@ngoai.org</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono">Hotline Support</h4>
                  <a href="tel:+15558900192" className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors">+1 (555) 890-0192</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono">Headquarters Location</h4>
                  <span className="text-sm font-semibold text-slate-800">100 Silicon Boulevard, Google Cloud District, CA 94043</span>
                </div>
              </div>
            </div>

            {/* Custom Google Maps Visual Representation */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200">
              <h4 className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase mb-3 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-600 animate-bounce" /> Headquarter Google Map Tracker
              </h4>
              <div className="relative w-full h-[150px] bg-slate-50 rounded-xl border border-slate-150 overflow-hidden flex items-center justify-center">
                
                {/* Simulated styling for Google Maps coordinate visualization */}
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#ccc_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="absolute w-[60px] h-[60px] bg-blue-500/15 border border-blue-500/30 rounded-full animate-ping" />
                
                {/* SVG representing office building block maps routing */}
                <svg className="absolute inset-0 w-full h-full text-slate-350" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 50 L 400 120 M 150 0 L 150 150 M 20 L 0 L 40 L 100 L 120" stroke="#cbd5e1" strokeWidth="3" />
                  <rect x="75" y="45" width="25" height="25" rx="3" fill="#94a3b8" />
                  <rect x="220" y="80" width="35" height="25" rx="3" fill="#94a3b8" />
                  <rect x="180" y="20" width="20" height="35" rx="3" fill="#94a3b8" />
                </svg>

                {/* Simulated Maps Marker Card */}
                <div className="absolute flex flex-col items-center gap-1.5 p-2 bg-white/95 border border-blue-500/30 rounded-lg shadow-lg">
                  <MapPin className="w-5 h-5 text-blue-600 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-slate-800 leading-none">NGOAI HQ</span>
                </div>
                
                <div className="absolute bottom-2 left-2 z-10 text-[9px] font-mono text-slate-400 bg-white/80 px-1 rounded">
                  Google Maps Platform Grounding © 2026
                </div>
              </div>
            </div>
          </div>

          {/* Contact Input Form Card Column */}
          <div className="lg:col-span-7 bg-white p-8 border border-slate-200 rounded-3xl shadow-xl shadow-slate-100/40">
            <h3 className="text-xl font-bold text-slate-800 tracking-tight mb-4">Send a General Inquiry</h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              We generally respond within 4 business hours. Let us explain our security practices or answer technical questions directly.
            </p>

            <form onSubmit={handleSubmitContact} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase tracking-widest font-mono mb-1.5">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="E.g. Sarah Connor"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 uppercase tracking-widest font-mono mb-1.5">Direct Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="E.g. sarah@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 uppercase tracking-widest font-mono mb-1.5">Inquiry Details</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                  placeholder="Tell us what automated AI services we can customize for your NGO team..."
                />
              </div>

              {/* Status Banner */}
              {statusMsg && (
                <div className={`p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                  statusMsg.type === 'ok'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}>
                  {statusMsg.type === 'ok' ? (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <HelpCircle className="w-5 h-5 text-red-650 shrink-0" />
                  )}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="contact-submit-btn"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-transparent rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/10 cursor-pointer disabled:opacity-50 transition-all font-sans"
                >
                  {isSubmitting ? (
                    <>Completing Submission...</>
                  ) : (
                    <>
                      Send Inquiry
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
