import React from 'react';
import { 
  User, 
  Code, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Layout, 
  Sparkles, 
  Download,
  Check
} from 'lucide-react';
import { DeveloperProfile } from '../types';

interface AboutSectionProps {
  profile: DeveloperProfile;
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, onOpenResume }) => {
  const engineeringPillars = [
    {
      title: "Performance First",
      description: "Sub-50ms render cycles, optimized hydration, minimal bundle footprint, and efficient memory management.",
      icon: Zap,
      color: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    },
    {
      title: "Strict Type Safety",
      description: "End-to-end type integrity with TypeScript, robust API contracts, and defensive runtime validation.",
      icon: Code,
      color: "text-sky-500 bg-sky-500/10 border-sky-500/20"
    },
    {
      title: "AI Integration",
      description: "Seamless multimodal AI workflows with Gemini SDKs, prompt engineering, and real-time streaming LLMs.",
      icon: Cpu,
      color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      title: "Accessibility (a11y)",
      description: "WCAG AAA compliant component design, full keyboard traps navigation, and responsive touch layout.",
      icon: Layout,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-mono text-xs font-medium mb-3">
            <User className="w-3.5 h-3.5" />
            <span>01 // ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Crafting Software with <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">Precision & Purpose</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            A background in computer science, enterprise cloud systems, and modern web standards.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Bio Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-500" />
                <span>Background & Philosophy</span>
              </h3>

              {profile.detailedBio.map((paragraph, index) => (
                <p key={index} className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Strict Code Quality Standards
                  </span>
                </div>

                <button
                  onClick={onOpenResume}
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 font-semibold text-xs transition-colors flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Pillars Cards Column */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {engineeringPillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="glass-card p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-sky-500/40 transition-all hover:translate-y-[-2px] flex flex-col gap-3 group"
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${pillar.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-sky-500 transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
