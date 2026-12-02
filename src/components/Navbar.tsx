import React, { useState } from 'react';
import { Shield, Menu, X, Phone, Mail, MapPin, Heart, ChevronRight, FileText } from 'lucide-react';

interface NavbarProps {
  onOpenDonate: () => void;
  onOpenDocModal: (title: string, path: string, desc: string) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDonate,
  onOpenDocModal,
  activeSection,
  setActiveSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'governance', label: 'Governance & Structure' },
    { id: 'programs', label: 'Core Programs' },
    { id: 'impact', label: 'Impact & Stories' },
    { id: 'gallery', label: 'Photo Gallery' },
    { id: 'documents', label: 'Official Documents' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      {/* Top Banner Contact Information */}
      <div className="bg-stone-100 text-stone-700 border-b border-stone-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Kacheliba, West Pokot County, Kenya
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              0706 414853 / 0704 166250
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              communitypastrolistwomen@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-800 font-bold">Est. 2022 • CBO</span>
            <button
              onClick={() =>
                onOpenDocModal(
                  'CPWPO Organization Profile',
                  '/public/assets/aistudio/CPWPO_Organization_Profile_with_Logo_fb3f0958.pdf',
                  'Official organizational profile including vision, mission, core areas of work, governance, and funding priorities.'
                )
              }
              className="text-xs bg-emerald-800 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg transition-colors inline-flex items-center gap-1 shadow-sm"
            >
              <FileText className="w-3 h-3 text-amber-300" /> Profile PDF
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Title */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400 shadow-md group-hover:scale-105 transition-transform bg-amber-50 shrink-0">
              <img
                src="/assets/aistudio/Screenshot_20261202_065209_Copilot_aac99c90.jpg"
                alt="CPWPO Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-extrabold text-emerald-900 text-base sm:text-lg tracking-tight leading-tight">
                CPWPO
              </div>
              <div className="text-[11px] font-medium text-amber-800 uppercase tracking-wider">
                Community Pastoralist Women for Peace
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-emerald-100 text-emerald-900 font-semibold'
                    : 'text-stone-700 hover:text-emerald-800 hover:bg-stone-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right CTA / Donate Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenDonate}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Heart className="w-4 h-4 fill-white" />
              Partner / Donate
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              onClick={onOpenDonate}
              className="sm:hidden inline-flex items-center gap-1.5 px-3 py-2 bg-amber-600 text-white text-xs font-bold rounded-lg shadow"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              Donate
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-stone-700 hover:text-emerald-900 hover:bg-stone-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-stone-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                activeSection === link.id
                  ? 'bg-emerald-100 text-emerald-900 font-semibold'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span>{link.label}</span>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </button>
          ))}
          <div className="pt-3 border-t border-stone-200">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonate();
              }}
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-white" />
              Partner With Us & Donate
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
