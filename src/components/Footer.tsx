import React from 'react';
import { Shield, Heart, FileText, MapPin, Phone, Mail } from 'lucide-react';
import { CPWPO_INFO } from '../data/cpwpoData';

interface FooterProps {
  onOpenDonate: () => void;
  onOpenDocModal: (title: string, path: string, desc: string) => void;
  setActiveSection: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDonate,
  onOpenDocModal,
  setActiveSection,
}) => {
  const handleNavClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-emerald-950 text-emerald-100 pt-16 pb-12 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-emerald-900">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400 shadow bg-emerald-900 shrink-0">
                <img
                  src="/assets/aistudio/Screenshot_20261202_065209_Copilot_aac99c90.jpg"
                  alt="CPWPO Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-extrabold text-white text-lg tracking-tight">CPWPO</div>
                <div className="text-[11px] font-medium text-amber-300 uppercase">Peace • Empowerment</div>
              </div>
            </div>
            <p className="text-emerald-200 text-xs sm:text-sm leading-relaxed">
              Community Pastoralist Women for Peace Organization (CPWPO) is a CBO based in Kacheliba, West Pokot County, Kenya, empowering pastoralist women and communities since 2022.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-amber-300 uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-amber-300 transition-colors">
                  About Our Organization
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('governance')} className="hover:text-amber-300 transition-colors">
                  Governance & Organogram
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('programs')} className="hover:text-amber-300 transition-colors">
                  Core Programs of Work
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('impact')} className="hover:text-amber-300 transition-colors">
                  Impact & Success Stories
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('gallery')} className="hover:text-amber-300 transition-colors">
                  Community Photo Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Documents */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-amber-300 uppercase tracking-wider">Official Documents</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() =>
                    onOpenDocModal(
                      'CPWPO Organization Profile',
                      '/public/assets/aistudio/CPWPO_Organization_Profile_with_Logo_fb3f0958.pdf',
                      'Official organization profile including vision, mission, core areas of work, governance, and funding priorities.'
                    )
                  }
                  className="hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Organization Profile PDF
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onOpenDocModal(
                      'Proposed Organizational Structure',
                      '/public/assets/aistudio/CPWPO_Organizational_Structure_c6c4fa64.pdf',
                      'Governance organogram, management structure, departmental responsibilities, and leadership positions.'
                    )
                  }
                  className="hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Organizational Structure PDF
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('documents')} className="hover:text-amber-300 transition-colors">
                  Download All Resources
                </button>
              </li>
              <li>
                <button onClick={onOpenDonate} className="text-amber-300 font-semibold hover:underline inline-flex items-center gap-1 pt-1">
                  <Heart className="w-3.5 h-3.5 fill-amber-300" /> Partner / Donate Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Secretariat */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-amber-300 uppercase tracking-wider">Secretariat Contact</h4>
            <div className="space-y-3 text-xs sm:text-sm text-emerald-200">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Kacheliba, West Pokot County, Kenya (P.O. Box 8)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>0706 414853 / 0704 166250</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="break-all">communitypastrolistwomen@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300 gap-4">
          <div>
            © {new Date().getFullYear()} Community Pastoralist Women for Peace Organization (CPWPO). All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Kacheliba, West Pokot County, Kenya</span>
            <span>•</span>
            <span className="text-amber-300 font-medium">Peace • Empowerment • Better Livelihoods</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
