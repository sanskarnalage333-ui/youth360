import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { YouthPowerModule } from './components/YouthPowerModule';
import { ThreatsModule } from './components/ThreatsModule';
import { RootCauseEngine } from './components/RootCauseEngine';
import { SolutionCenter } from './components/SolutionCenter';
import { CareerGuidance } from './components/CareerGuidance';
import { ResearchLibrary } from './components/ResearchLibrary';
import { AiAssistant } from './components/AiAssistant';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ReflectionModule } from './components/ReflectionModule';
import { FutureVision } from './components/FutureVision';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'dashboard') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      const headerOffset = 70;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Intersection observer to sync active nav link as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['dashboard', 'power', 'threats', 'careers', 'root-causes', 'solutions', 'analytics', 'library', 'assistant', 'reflection', 'future'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        if (sectionId === 'dashboard') {
          if (window.scrollY < 300) {
            setActiveSection('dashboard');
            return;
          }
        }
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#070d18] text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Top Navigation */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Dashboard Landing & Hero */}
        <div id="dashboard">
          <Hero onNavigate={handleNavigate} />
        </div>

        {/* Module 1: India's Youth Power */}
        <YouthPowerModule />

        {/* Module 2: The Six Major Threats */}
        <ThreatsModule />

        {/* Module 3: The Root Cause Analysis Engine */}
        <RootCauseEngine />

        {/* Module 4: The Solution Centre */}
        <SolutionCenter />

        {/* Career Guidance & Category Job Search Portal */}
        <CareerGuidance />

        {/* Module 7: Interactive Analytics & Charts */}
        <AnalyticsDashboard />

        {/* Module 5: Official Data and Research Library */}
        <ResearchLibrary />

        {/* Module 6: AI Research Assistant (YOUTH360 Intelligence) */}
        <AiAssistant />

        {/* Module 8: Guided Reflection & Awareness */}
        <ReflectionModule />

        {/* Module 9: India's Future & National Declaration */}
        <FutureVision />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
