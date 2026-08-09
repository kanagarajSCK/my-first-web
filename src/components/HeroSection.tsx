import React, { useState } from 'react';
import { 
  ArrowRight, 
  Terminal as TerminalIcon, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles, 
  Code2, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Zap,
  Copy,
  Check
} from 'lucide-react';
import { DeveloperProfile } from '../types';
import { TerminalWidget } from './TerminalWidget';

interface HeroSectionProps {
  profile: DeveloperProfile;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onOpenTerminal,
  onOpenResume
}) => {
  const [activeRightTab, setActiveRightTab] = useState<'terminal' | 'code' | 'highlights'>('terminal');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const codeExample = `// Alex Morgan - Architecture Stack 2026
interface SystemSpec {
  frontend: 'React 19' | 'Next.js' | 'Tailwind';
  backend: 'Node.js' | 'Express' | 'PostgreSQL';
  aiEngine: 'Gemini 2.5 Flash' | 'Vector DB';
  performance: 'Sub-30ms Edge Execution';
}

export const buildScalablePlatform = async (spec: SystemSpec) => {
  console.log(\`🚀 Booting high-concurrency node...\`);
  return { status: 'ONLINE', latency: '<25ms', security: 'ENCRYPTED' };
};`;

  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden bg-radial-gradient">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Hero Text & Call to Action */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 w-fit text-xs font-mono text-slate-700 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{profile.availabilityStatus}</span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="text-sky-600 dark:text-sky-400 font-semibold">{profile.location}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Architecting <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 bg-clip-text text-transparent">High-Performance</span> Web & AI Systems.
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
                Hi, I'm <strong className="text-slate-900 dark:text-white font-semibold">{profile.name}</strong> — {profile.headline}
              </p>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 py-2 my-1 max-w-lg border-y border-slate-200 dark:border-slate-800">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-sky-600 dark:text-sky-400 font-mono">
                  {profile.yearsOfExperience}+
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">
                  {profile.completedProjects}+
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Shipped Projects</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                  {profile.starsEarned}+
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">GitHub Stars</span>
              </div>
            </div>

            {/* CTAs & Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm shadow-md shadow-sky-500/25 transition-all flex items-center gap-2 hover:translate-y-[-1px] active:translate-y-[0px]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all flex items-center gap-2 shadow-xs"
              >
                <Mail className="w-4 h-4 text-sky-500" />
                <span>Contact Me</span>
              </a>

              <button
                onClick={onOpenResume}
                className="p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors shadow-xs"
                title="View Full Resume"
                aria-label="View Resume"
              >
                <FileText className="w-4 h-4" />
              </button>

              <button
                onClick={handleCopyEmail}
                className="p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors shadow-xs relative"
                title="Copy Email Address"
                aria-label="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-1 text-slate-500 dark:text-slate-400 text-xs font-mono">
              <span>Find me:</span>
              <a 
                href={profile.github} 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors flex items-center gap-1"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a 
                href={profile.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors flex items-center gap-1"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Developer Showcase Box */}
          <div className="lg:col-span-5 w-full">
            <div className="glass-card rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-800/80 flex flex-col">
              
              {/* Profile Bar & Tab Selector */}
              <div className="p-4 bg-slate-100/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src={profile.avatar} 
                    alt={profile.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-sky-500/50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                      {profile.name}
                    </span>
                    <span className="text-xs text-sky-600 dark:text-sky-400 font-mono">
                      {profile.role.split('&')[0]}
                    </span>
                  </div>
                </div>

                {/* Tab selector */}
                <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-slate-800 p-1 rounded-lg text-xs font-mono">
                  <button
                    onClick={() => setActiveRightTab('terminal')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeRightTab === 'terminal' 
                        ? 'bg-white dark:bg-slate-950 text-sky-500 dark:text-sky-400 font-semibold shadow-xs' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Terminal
                  </button>
                  <button
                    onClick={() => setActiveRightTab('code')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeRightTab === 'code' 
                        ? 'bg-white dark:bg-slate-950 text-sky-500 dark:text-sky-400 font-semibold shadow-xs' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Code
                  </button>
                  <button
                    onClick={() => setActiveRightTab('highlights')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeRightTab === 'highlights' 
                        ? 'bg-white dark:bg-slate-950 text-sky-500 dark:text-sky-400 font-semibold shadow-xs' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Metrics
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-0 bg-slate-950 text-slate-100 min-h-[380px] flex flex-col justify-center">
                {activeRightTab === 'terminal' && (
                  <TerminalWidget isEmbedded={true} />
                )}

                {activeRightTab === 'code' && (
                  <div className="p-4 font-mono text-xs text-slate-300 space-y-2 h-[380px] overflow-y-auto">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pb-2 border-b border-slate-800">
                      <span>architecture.ts</span>
                      <span className="text-emerald-400">TypeScript 5.8</span>
                    </div>
                    <pre className="text-slate-200 whitespace-pre-wrap leading-relaxed">
                      <code>{codeExample}</code>
                    </pre>
                  </div>
                )}

                {activeRightTab === 'highlights' && (
                  <div className="p-6 space-y-4 h-[380px] overflow-y-auto flex flex-col justify-center bg-slate-900/90 text-slate-200 font-sans">
                    <h3 className="text-sm font-bold font-mono text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Zap className="w-4 h-4" />
                      Technical Engineering Highlights
                    </h3>
                    
                    <div className="space-y-3 text-xs sm:text-sm">
                      <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-white">42% Load Time Reduction</p>
                          <p className="text-slate-400 text-xs">Optimized React 19 server hydration & bundle splitting across enterprise suites.</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-white">Gemini AI Stream Pipeline</p>
                          <p className="text-slate-400 text-xs">Architected multimodal telemetry insights with sub-second stream rendering.</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-white">99.99% Uptime Reliability</p>
                          <p className="text-slate-400 text-xs">Containerized microservices running on auto-scaling cloud clusters.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
