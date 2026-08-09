import React, { useState, useEffect } from 'react';
import { ThemeMode } from './types';
import { developerProfile } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TerminalWidget } from './components/TerminalWidget';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('portfolio-theme') as ThemeMode;
      if (savedTheme) return savedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-sky-500 selection:text-white font-sans antialiased">
      
      {/* Navigation */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        profile={developerProfile}
      />

      {/* Main Sections */}
      <main>
        <HeroSection
          profile={developerProfile}
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <AboutSection
          profile={developerProfile}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <SkillsSection />

        <ProjectsSection />

        <ExperienceSection />

        <ContactSection profile={developerProfile} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Developer Terminal Modal */}
      {isTerminalOpen && (
        <TerminalWidget
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
          isEmbedded={false}
        />
      )}

      {/* Resume Document Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
