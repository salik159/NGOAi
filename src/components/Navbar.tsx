import React from 'react';
import { Heart, Activity, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  currentUser: any;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export default function Navbar({
  activeSection,
  setActiveSection,
  currentUser,
  onLogout,
  onOpenAuth
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'features', label: 'Features' },
    { id: 'stories', label: 'Success Stories' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    
    // Smooth scroll support if matching elements exist
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm" id="main-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-md shadow-blue-500/10">
              <Heart className="w-5 h-5 animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-800 flex items-center leading-none">
                NGO<span className="text-blue-600">AI</span>
              </span>
              <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase">Tech for Impact</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-55'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Account/SaaS Action area */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div 
                  className="flex flex-col items-end cursor-pointer" 
                  onClick={() => handleNavClick('dashboard')}
                >
                  <span className="text-xs font-semibold text-slate-800 leading-tight">{currentUser.name}</span>
                  <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded uppercase leading-none mt-0.5 max-w-[120px] truncate border border-slate-200">
                    {currentUser.ngoName || 'NGO Partner'}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  id="nav-logout-btn"
                  className="px-3.5 py-1.5 border border-slate-200 hover:border-red-200 text-slate-600 hover:text-red-700 rounded-lg text-xs font-medium cursor-pointer transition-colors"
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                id="nav-login-btn"
                className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-emerald-600 hover:opacity-95 shadow-md shadow-blue-500/10 cursor-pointer transition-all"
              >
                Sign In / Partner Register
              </button>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-emerald-600 hover:bg-gray-100 cursor-pointer focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-gray-100 bg-white"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-medium transition-all ${
                      active
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-4 pb-2 border-t border-slate-100 px-4">
                {currentUser ? (
                  <div className="flex flex-col gap-2">
                    <div className="text-sm font-medium text-slate-900">{currentUser.name}</div>
                    <div className="text-xs text-slate-500">{currentUser.ngoName}</div>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsOpen(false);
                      }}
                      className="w-full text-center py-2 border border-slate-200 text-slate-600 hover:text-red-650 rounded-lg text-sm cursor-pointer"
                    >
                      Log out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      onOpenAuth();
                      setIsOpen(false);
                    }}
                    className="w-full text-center py-2.5 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg text-sm font-medium shadow-md cursor-pointer"
                  >
                    Sign In / Partner Register
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
