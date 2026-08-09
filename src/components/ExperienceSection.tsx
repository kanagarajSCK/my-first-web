import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ExternalLink, 
  Building2 
} from 'lucide-react';
import { experiencesData, educationData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-medium mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>04 // CAREER JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Work Experience & <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">Academic Background</span>
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-xl text-sm sm:text-base">
            6+ years of building scalable software across high-growth engineering teams.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('experience')}
              className={`px-5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'experience'
                  ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Work Experience ({experiencesData.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('education')}
              className={`px-5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'education'
                  ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Education & Honors</span>
            </button>
          </div>
        </div>

        {/* Content View */}
        {activeTab === 'experience' ? (
          /* Experience Timeline */
          <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-12">
            {experiencesData.map((exp) => (
              <div key={exp.id} className="relative pl-6 md:pl-8 group">
                
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-sky-500 border-4 border-white dark:border-slate-950 group-hover:scale-125 transition-transform" />

                {/* Period Label on Large Screens */}
                <div className="hidden md:block absolute -left-36 top-1 text-xs font-mono text-slate-500 dark:text-slate-400 text-right w-28 font-medium">
                  {exp.period}
                </div>

                <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-sky-500/40 transition-all space-y-4">
                  
                  {/* Role Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800/80 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {exp.role}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold">
                          {exp.type}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                        <span className="flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
                          <Building2 className="w-3.5 h-3.5 text-sky-500" />
                          {exp.company}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="md:hidden text-xs font-mono text-sky-600 dark:text-sky-400 font-medium">
                      {exp.period}
                    </div>
                  </div>

                  {/* Key Achievements Bullet Points */}
                  <div className="space-y-2">
                    {exp.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Education Cards */
          <div className="max-w-3xl mx-auto space-y-6">
            {educationData.map((edu) => (
              <div key={edu.id} className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-sky-600 dark:text-sky-400 mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {edu.period} | {edu.location}
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
