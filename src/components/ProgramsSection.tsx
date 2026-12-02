import React from 'react';
import { Shield, Heart, TrendingUp, BookOpen, Building2, CheckCircle, ArrowRight } from 'lucide-react';
import { CPWPO_PROGRAMS } from '../data/cpwpoData';

interface ProgramsSectionProps {
  onOpenDonate: () => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onOpenDonate }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-6 h-6 text-amber-600" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-rose-600" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-emerald-600" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-blue-600" />;
      default:
        return <Building2 className="w-6 h-6 text-emerald-800" />;
    }
  };

  return (
    <section id="programs" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Shield className="w-4 h-4 text-emerald-800" />
            Core Areas of Work
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Comprehensive Programs Driving Community Transformation
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            CPWPO implements targeted, grassroots-driven interventions addressing peace, protection, climate resilience, and sustainable livelihoods in West Pokot County.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {CPWPO_PROGRAMS.map((prog) => (
            <div
              key={prog.id}
              className="bg-white rounded-3xl p-8 shadow-lg border border-stone-200 flex flex-col justify-between hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
                    {getIcon(prog.iconName)}
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    Active Program
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-stone-900 group-hover:text-emerald-900 transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                    {prog.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <div className="text-xs font-bold text-stone-800 uppercase tracking-wider">Key Objectives:</div>
                  <ul className="space-y-1.5 text-xs text-stone-600">
                    {prog.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {prog.achievements && (
                <div className="mt-6 pt-4 border-t border-stone-100 bg-emerald-50/50 -mx-8 -mb-8 p-6 rounded-b-3xl">
                  <div className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider">Impact Highlight:</div>
                  <div className="text-xs text-emerald-800 font-medium mt-1">{prog.achievements}</div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Partner CTA Box */}
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-300">
              Support Our Community Programs
            </h3>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              We welcome collaboration with foundations, government institutions, civil society organizations, and donors to scale our peacebuilding, anti-FGM protection, and beekeeping livelihood initiatives.
            </p>
          </div>
          <button
            onClick={onOpenDonate}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl shadow-xl transition-all whitespace-nowrap flex items-center gap-3 text-base"
          >
            Partner With Us Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
