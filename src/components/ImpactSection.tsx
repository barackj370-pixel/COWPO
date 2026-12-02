import React from 'react';
import { Award, Shield, Heart, Users, CheckCircle, Sparkles, FileText } from 'lucide-react';
import { CPWPO_INFO } from '../data/cpwpoData';

interface ImpactSectionProps {
  onOpenDocModal: (title: string, path: string, desc: string) => void;
}

export const ImpactSection: React.FC<ImpactSectionProps> = ({ onOpenDocModal }) => {
  return (
    <section id="impact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-700" />
            Impact & Community Contribution
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Measurable Results & Grassroots Safeguarding
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Since established in 2022, CPWPO has been at the forefront of community protection, women empowerment, and peaceful coexistence in West Pokot County.
          </p>
        </div>

        {/* Impact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200 shadow-md space-y-4 hover:border-emerald-600 transition-colors">
            <div className="w-14 h-14 bg-rose-100 text-rose-700 rounded-2xl flex items-center justify-center font-bold text-xl shadow">
              7
            </div>
            <h3 className="text-xl font-bold text-stone-900">Girls Rescued from FGM Risk</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              CPWPO has supported the rescue of seven girls from FGM-related risk. All identifiable case information remains strictly confidential with informed consent safeguarding.
            </p>
            <div className="pt-2 text-xs font-semibold text-rose-700 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4" /> Safe Referral & Education Integration
            </div>
          </div>

          <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200 shadow-md space-y-4 hover:border-emerald-600 transition-colors">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold text-xl shadow">
              20+
            </div>
            <h3 className="text-xl font-bold text-stone-900">Women & Leaders Trained</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              The organization has conducted specialized leadership, rights, and economic livelihood training for women in Kacheliba and Alale operational areas.
            </p>
            <div className="pt-2 text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4" /> Attendance & Training Records Kept
            </div>
          </div>

          <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200 shadow-md space-y-4 hover:border-emerald-600 transition-colors">
            <div className="w-14 h-14 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold text-xl shadow">
              200
            </div>
            <h3 className="text-xl font-bold text-stone-900">Active Member Network</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              200 registered members actively participating in General Assembly meetings, community peace committees, and grassroots mobilization.
            </p>
            <div className="pt-2 text-xs font-semibold text-amber-800 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4" /> Signed Membership Register
            </div>
          </div>
        </div>

        {/* FGM Declarations & Community Action Banner */}
        <div className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10">
            <Shield className="w-96 h-96 text-white" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900 text-amber-300 text-xs font-bold uppercase tracking-wider border border-emerald-700">
              <Sparkles className="w-4 h-4" /> Community Declarations Against FGM
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Spearheading Grassroots Declarations & Cultural Transformation
            </h3>

            <p className="text-emerald-100 text-base leading-relaxed">
              CPWPO has successfully championed and supported community declarations against Female Genital Mutilation (FGM) in locations where members operate. Signed declarations and meeting records are maintained with appropriate confidentiality and verified for donor and partner transparency.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() =>
                  onOpenDocModal(
                    'CPWPO Organization Profile & Safeguarding',
                    '/public/assets/aistudio/CPWPO_Organization_Profile_with_Logo_fb3f0958.pdf',
                    'Detailed record of CPWPO safeguarding policies, anti-FGM community declarations, and member activities.'
                  )
                }
                className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm rounded-xl transition-colors inline-flex items-center gap-2 shadow"
              >
                <FileText className="w-4 h-4" /> Review Profile & Impact Summary
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
