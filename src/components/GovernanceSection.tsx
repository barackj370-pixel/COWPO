import React from 'react';
import { Shield, Users, Award, FileText, CheckCircle, ChevronDown } from 'lucide-react';

interface GovernanceSectionProps {
  onOpenDocModal: (title: string, path: string, desc: string) => void;
}

export const GovernanceSection: React.FC<GovernanceSectionProps> = ({ onOpenDocModal }) => {
  return (
    <section id="governance" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Users className="w-4 h-4 text-emerald-800" />
            Governance & Structure
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Transparent Leadership & Organizational Organogram
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            CPWPO is governed by its members through a General Assembly and Executive Committee, ensuring rigorous accountability, transparent financial records, and community ownership.
          </p>
        </div>

        {/* Clean Light Organogram Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-xl mb-16">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div>
              <span className="text-xs text-emerald-800 font-bold uppercase tracking-wider">Apex Decision Making Body</span>
              <div className="mt-2 bg-emerald-50 border-2 border-emerald-700 rounded-2xl p-4 shadow-md">
                <h4 className="text-lg sm:text-xl font-black text-emerald-950">GENERAL ASSEMBLY</h4>
                <p className="text-xs text-emerald-800 mt-1">All registered members of CPWPO (200 members)</p>
              </div>
            </div>

            <div className="flex justify-center">
              <ChevronDown className="w-6 h-6 text-emerald-700 animate-bounce" />
            </div>

            <div>
              <span className="text-xs text-emerald-800 font-bold uppercase tracking-wider">Strategic Oversight & Policy Direction</span>
              <div className="mt-2 bg-emerald-50 border-2 border-emerald-600 rounded-2xl p-4 shadow-md">
                <h4 className="text-lg sm:text-xl font-bold text-emerald-950">BOARD OF GOVERNANCE / MANAGEMENT COMMITTEE</h4>
                <p className="text-xs text-emerald-800 mt-1">Provides oversight, policy direction and strategic guidance</p>
              </div>
            </div>

            <div className="flex justify-center">
              <ChevronDown className="w-6 h-6 text-emerald-700 animate-bounce" />
            </div>

            <div>
              <span className="text-xs text-amber-800 font-bold uppercase tracking-wider">Executive Management</span>
              <div className="mt-2 bg-amber-50 border-2 border-amber-500 rounded-2xl p-4 shadow-md">
                <h4 className="text-lg sm:text-xl font-black text-amber-950">EXECUTIVE DIRECTOR / COORDINATOR</h4>
                <p className="text-xs text-amber-900 mt-1">Leads day-to-day operations and implements governing committee decisions</p>
              </div>
            </div>

            <div className="flex justify-center">
              <ChevronDown className="w-6 h-6 text-amber-600 animate-bounce" />
            </div>

            {/* Department Heads Grid */}
            <div>
              <span className="text-xs text-stone-700 font-bold uppercase tracking-wider">Technical & Program Departments</span>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-sm text-emerald-900">Peacebuilding Officer</div>
                  <div className="text-xs text-stone-600 mt-1">Coordinates dialogue, mediation, conflict prevention & cross-border peace work.</div>
                </div>
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-sm text-emerald-900">Women & Child Protection</div>
                  <div className="text-xs text-stone-600 mt-1">Leads awareness and safe referrals on FGM, GBV, early marriage & safeguarding.</div>
                </div>
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-sm text-emerald-900">Livelihoods Officer</div>
                  <div className="text-xs text-stone-600 mt-1">Coordinates livestock, beekeeping, climate resilience & women's economic activities.</div>
                </div>
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-sm text-emerald-900">Programs & Project Officer</div>
                  <div className="text-xs text-stone-600 mt-1">Coordinates project planning, implementation and partner reports.</div>
                </div>
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-sm text-emerald-900">Finance & Admin Officer</div>
                  <div className="text-xs text-stone-600 mt-1">Manages budgets, financial records, procurement and administration.</div>
                </div>
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 shadow-sm">
                  <div className="font-bold text-sm text-emerald-900">M&E Officer</div>
                  <div className="text-xs text-stone-600 mt-1">Tracks activities, results, learning, data and project performance.</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <ChevronDown className="w-6 h-6 text-stone-400 animate-bounce" />
            </div>

            <div>
              <span className="text-xs text-stone-700 font-bold uppercase tracking-wider">Grassroots Execution</span>
              <div className="mt-2 bg-stone-100 border border-stone-300 rounded-2xl p-4 shadow-sm">
                <h4 className="text-base font-bold text-stone-900">COMMUNITY FIELD VOLUNTEERS & LOCAL PEACE COMMITTEES</h4>
                <p className="text-xs text-stone-600 mt-1">Community-level coordination in Kacheliba, Alale and approved operational areas</p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-stone-200 flex flex-wrap justify-between items-center gap-4">
            <div className="text-xs text-stone-500">
              Approved structure supporting transparent decision-making, effective project delivery, and donor accountability.
            </div>
            <button
              onClick={() =>
                onOpenDocModal(
                  'Proposed Organizational Structure',
                  '/public/assets/aistudio/CPWPO_Organizational_Structure_c6c4fa64.pdf',
                  'Full organizational structure document including governance positions, department mandates, and approval sign-off.'
                )
              }
              className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors inline-flex items-center gap-2 shadow"
            >
              <FileText className="w-4 h-4" /> View Full Structure PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
