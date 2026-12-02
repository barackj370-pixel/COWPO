import React from 'react';
import { Shield, Target, Eye, MapPin, Users, Award, CheckCircle, FileText } from 'lucide-react';
import { CPWPO_INFO } from '../data/cpwpoData';

interface AboutSectionProps {
  onOpenDocModal: (title: string, path: string, desc: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenDocModal }) => {
  return (
    <section id="about" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Shield className="w-4 h-4 text-emerald-800" />
            About CPWPO
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Rooted in Kacheliba, Championing Peace & Livelihoods
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Community Pastoralist Women for Peace Organization (CPWPO) is a community-based organization established in 2022 to uplift pastoralist women and vulnerable groups in West Pokot County, Kenya.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-emerald-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-shadow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform" />
            <div className="relative z-10 space-y-4">
              <div className="w-14 h-14 bg-emerald-800 text-amber-300 rounded-2xl flex items-center justify-center shadow-md">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900">Our Vision</h3>
              <p className="text-stone-700 text-lg leading-relaxed italic">
                "{CPWPO_INFO.vision}"
              </p>
            </div>
            <div className="pt-6 border-t border-stone-100 relative z-10 text-xs font-semibold text-emerald-800 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-600" /> Dignity, Opportunity & Resilience for All
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg border border-amber-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-shadow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform" />
            <div className="relative z-10 space-y-4">
              <div className="w-14 h-14 bg-amber-600 text-white rounded-2xl flex items-center justify-center shadow-md">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900">Our Mission</h3>
              <p className="text-stone-700 text-lg leading-relaxed italic">
                "{CPWPO_INFO.mission}"
              </p>
            </div>
            <div className="pt-6 border-t border-stone-100 relative z-10 text-xs font-semibold text-amber-800 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700" /> Peacebuilding • Protection • Education • Livelihoods
            </div>
          </div>
        </div>

        {/* Details & Geographical Coverage */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-stone-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-stone-900">
              Operational Context & Background
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Based in <span className="font-semibold text-emerald-900">Kacheliba, West Pokot County</span>, CPWPO operates in regions characterized by pastoralist livelihoods and cross-border dynamics. With a dedicated membership of <span className="font-semibold text-emerald-900">200 active members</span>, the organization bridges grassroots community needs with sustainable peace and development initiatives.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <div className="text-xs text-stone-500 font-medium">Head Office</div>
                <div className="text-stone-900 font-bold mt-1">Kacheliba, West Pokot County, Kenya</div>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <div className="text-xs text-stone-500 font-medium">Core Operating Areas</div>
                <div className="text-stone-900 font-bold mt-1">Kacheliba, Alale & Border Wards</div>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <div className="text-xs text-stone-500 font-medium">Postal Address</div>
                <div className="text-stone-900 font-bold mt-1">P.O. Box 8, Kacheliba, Kenya</div>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <div className="text-xs text-stone-500 font-medium">Official Contact</div>
                <div className="text-stone-900 font-bold mt-1">Susan Alukulem (Chairperson)</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-emerald-900 rounded-2xl p-6 text-white space-y-6 shadow-inner">
            <h4 className="text-xl font-bold text-amber-300">Official Profile Verification</h4>
            <p className="text-sm text-emerald-100 leading-relaxed">
              All governance structures, member registers, financial records, and operational policies are documented and available for prospective partners, foundations, and donors.
            </p>
            <div className="space-y-3 pt-2">
              <button
                onClick={() =>
                  onOpenDocModal(
                    'CPWPO Organization Profile',
                    '/public/assets/aistudio/CPWPO_Organization_Profile_with_Logo_fb3f0958.pdf',
                    'Full organizational profile including vision, mission, core areas of work, governance, and funding priorities.'
                  )
                }
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-700 text-amber-300 font-semibold rounded-xl border border-emerald-700 flex items-center justify-center gap-2 transition-colors shadow"
              >
                <FileText className="w-4 h-4" /> View Organization Profile PDF
              </button>
              <button
                onClick={() =>
                  onOpenDocModal(
                    'Proposed Organizational Structure',
                    '/public/assets/aistudio/CPWPO_Organizational_Structure_c6c4fa64.pdf',
                    'Governance organogram, management structure, departmental responsibilities, and leadership positions.'
                  )
                }
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow"
              >
                <FileText className="w-4 h-4" /> View Organizational Structure PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
