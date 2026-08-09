import React, { useState } from 'react';
import { 
  Cpu, 
  Search, 
  Layout, 
  Server, 
  Cloud, 
  CheckCircle2, 
  Code2, 
  Sliders 
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...skillCategories.map(c => c.title)];

  const filteredCategories = skillCategories.map(cat => {
    const isCategoryMatched = selectedCategory === 'All' || cat.title === selectedCategory;
    if (!isCategoryMatched) return null;

    const matchedSkills = cat.skills.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.description && s.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    if (matchedSkills.length === 0) return null;

    return {
      ...cat,
      skills: matchedSkills
    };
  }).filter(Boolean);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-medium mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // SKILL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Competencies & <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">Core Stack</span>
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-xl text-sm sm:text-base">
            Modern toolsets and frameworks I utilize to build end-to-end resilient applications.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200 dark:border-slate-800">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill, e.g. React, Docker..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

        </div>

        {/* Skills Grid */}
        <div className="space-y-10">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-12 text-slate-500 dark:text-slate-400 font-mono text-sm">
              No matching skills found for "{searchQuery}".
            </div>
          ) : (
            filteredCategories.map((cat, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-wide">
                    {cat?.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat?.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="glass-card p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-sky-500/40 transition-all group"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-semibold text-slate-900 dark:text-white text-sm group-hover:text-sky-500 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                        <div
                          className="bg-gradient-to-r from-sky-500 to-indigo-500 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>

                      {skill.description && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};
