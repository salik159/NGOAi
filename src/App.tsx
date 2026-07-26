import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.js';
import Hero from './components/Hero.js';
import Stats from './components/Stats.js';
import About from './components/About.js';
import Services from './components/Services.js';
import Features from './components/Features.js';
import SuccessStories from './components/SuccessStories.js';
import Contact from './components/Contact.js';
import Footer from './components/Footer.js';
import Dashboard from './components/Dashboard.js';
import { User } from './types.js';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);

  // Read authenticated session state from localStorage on startup
  useEffect(() => {
    const savedUser = localStorage.getItem('ngoai_session');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('ngoai_session');
      }
    } else {
      // Auto login a default beautiful partner account on the very first visit
      // so the user can immediately experience the live AI dashboards without typing!
      const defaultUser: User = {
        id: 'u2',
        email: 'education@all.org',
        name: 'David Carter',
        role: 'user',
        ngoId: 'ngo2',
        ngoName: 'Education For All'
      };
      setCurrentUser(defaultUser);
      localStorage.setItem('ngoai_session', JSON.stringify(defaultUser));
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ngoai_session', JSON.stringify(user));
    setActiveSection('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ngoai_session');
    setActiveSection('home');
  };

  const handleSelectServiceFromLanding = (toolId: string) => {
    setSelectedToolId(toolId);
    setActiveSection('dashboard');
  };

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      {/* 
        Unified Header Navbar
      */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuth={() => {
          setCurrentUser(null);
          localStorage.removeItem('ngoai_session');
          setActiveSection('dashboard');
        }}
      />

      {/* 
        Single Screen View Swapper
      */}
      {activeSection === 'dashboard' ? (
        <Dashboard
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
          selectedToolId={selectedToolId}
          setSelectedToolId={setSelectedToolId}
        />
      ) : (
        <main className="animate-fade-in">
          {/* Hero Landing Header */}
          <Hero
            onGetStarted={() => setActiveSection('dashboard')}
            onExploreFeatures={() => {
              setActiveSection('features');
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* Social Impact Statistics */}
          <Stats />

          {/* Detailed About & Mission Timeline */}
          <About />

          {/* Core AI automated Services Cards */}
          <Services onSelectService={handleSelectServiceFromLanding} />

          {/* 10 strategic AI features list */}
          <Features />

          {/* Live numbers & case studies with interactive tracking charts */}
          <SuccessStories />

          {/* Working contact form communicating with support routes */}
          <Contact />
        </main>
      )}

      {/* 
        Global supportive non-profit footer
      */}
      <Footer setActiveSection={setActiveSection} />
    </div>
  );
}
