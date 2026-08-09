import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  Check, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Code 
} from 'lucide-react';
import { developerProfile, experiencesData, educationData, skillCategories } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadSimulation = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl my-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Control Bar */}
        <div className="p-4 bg-slate-100 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-sky-500" />
            <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
              Alex_Morgan_Resume_2026.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print CV</span>
            </button>

            <button
              onClick={handleDownloadSimulation}
              className="px-3.5 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
              <span>{downloaded ? 'Downloaded PDF' : 'Download PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close Resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document View */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans">
          
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {developerProfile.name}
              </h1>
              <p className="text-sky-600 dark:text-sky-400 font-semibold text-base mt-0.5">
                {developerProfile.role}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-xl">
                {developerProfile.headline}
              </p>
            </div>

            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 space-y-1 sm:text-right">
              <p>Email: {developerProfile.email}</p>
              <p>Location: {developerProfile.location}</p>
              <p>GitHub: {developerProfile.github}</p>
              <p>LinkedIn: {developerProfile.linkedin}</p>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
              <Briefcase className="w-4 h-4" />
              <span>Work History</span>
            </h2>

            <div className="space-y-6">
              {experiencesData.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {exp.role} <span className="text-sky-500 font-normal">@ {exp.company}</span>
                    </h3>
                    <span className="text-xs font-mono text-slate-500">{exp.period} | {exp.location}</span>
                  </div>

                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {exp.technologies.map(t => (
                      <span key={t} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-[10px] font-mono rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Stack */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
              <Code className="w-4 h-4" />
              <span>Technical Skills</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {skillCategories.map((cat, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="font-bold text-slate-900 dark:text-white font-mono">{cat.title}:</span>
                  <p className="text-slate-600 dark:text-slate-400">
                    {cat.skills.map(s => s.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h2>

            {educationData.map((edu) => (
              <div key={edu.id} className="text-xs space-y-1">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>{edu.degree} — {edu.institution}</span>
                  <span className="font-mono text-slate-500">{edu.period}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">{edu.details}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
