import React, { useState } from 'react';
import { Heart, Handshake, CheckCircle, Shield, Award, Sparkles, Send, DollarSign, Users } from 'lucide-react';
import { PROJECT_PRIORITIES } from '../data/cpwpoData';

interface DonatePartnerSectionProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const DonatePartnerSection: React.FC<DonatePartnerSectionProps> = ({ isOpenModal, onCloseModal }) => {
  const [selectedProject, setSelectedProject] = useState<string>(PROJECT_PRIORITIES[0].id);
  const [amount, setAmount] = useState<string>('5000');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [partnerType, setPartnerType] = useState<string>('Foundation / Institutional Donor');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const content = (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
          <Heart className="w-4 h-4 text-amber-700" />
          Partner With Us & Support
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
          Invest in Peace, Protection & Sustainable Livelihoods
        </h2>
        <p className="text-stone-600 text-base sm:text-lg">
          CPWPO welcomes foundations, development agencies, government institutions, and private partners to collaborate on high-impact pastoralist community initiatives in West Pokot.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Project Funding Priorities */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-600" />
            Current Priority Projects for Funding
          </h3>
          <p className="text-stone-600 text-sm">
            Select a project to support or partner with CPWPO in advancing community-led transformation.
          </p>

          <div className="space-y-4">
            {PROJECT_PRIORITIES.map((proj) => {
              const progress = Math.round((proj.raisedAmount / proj.targetAmount) * 100);
              const isSelected = selectedProject === proj.id;
              return (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProject(proj.id)}
                  className={`bg-white rounded-3xl p-6 border-2 transition-all cursor-pointer shadow-md ${
                    isSelected ? 'border-emerald-800 ring-2 ring-emerald-800/20 shadow-xl' : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <div>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                        {proj.category}
                      </span>
                      <h4 className="text-lg font-bold text-stone-900 mt-2">{proj.title}</h4>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-extrabold text-amber-800">
                        KES {proj.raisedAmount.toLocaleString()}
                      </div>
                      <div className="text-xs text-stone-500">of KES {proj.targetAmount.toLocaleString()}</div>
                    </div>
                  </div>

                  <p className="text-stone-600 text-xs sm:text-sm mb-4 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-stone-500">Beneficiaries: {proj.beneficiaries}</span>
                      <span className="text-emerald-900">{progress}% Funded</span>
                    </div>
                    <div className="w-full bg-stone-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-emerald-800 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Pledge & Partnership Form */}
        <div className="lg:col-span-5 bg-emerald-950 text-white rounded-3xl p-8 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-900/30 rounded-bl-full pointer-events-none" />

          {submitted ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 bg-amber-500 text-white rounded-full flex items-center justify-center mx-auto shadow-xl">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-white">Pledge Recorded Successfully!</h3>
              <p className="text-emerald-100 text-sm leading-relaxed">
                Your partnership inquiry and pledge have been logged. You can instantly notify the CPWPO Secretariat (Susan Alukulem) via Email or WhatsApp below:
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <a
                  href={`mailto:communitypastrolistwomen@gmail.com?subject=Donation%20Pledge%20-${encodeURIComponent(donorName)}&body=Partner%20Type:%20${encodeURIComponent(partnerType)}%0AAmount:%20KES%20${encodeURIComponent(amount || customAmount)}%0AName:%20${encodeURIComponent(donorName)}%0AContact:%20${encodeURIComponent(donorEmail)}`}
                  className="px-5 py-3 bg-emerald-800 hover:bg-emerald-700 text-amber-300 font-bold rounded-xl text-xs transition-colors shadow inline-flex items-center justify-center gap-2"
                >
                  ✉️ Send Details via Email
                </a>
                <a
                  href={`https://wa.me/254706414853?text=Hello%20CPWPO,%20I%20pledged%20KES%20${encodeURIComponent(amount || customAmount)}.%20Name:%20${encodeURIComponent(donorName)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs transition-colors shadow inline-flex items-center justify-center gap-2"
                >
                  💬 Send via WhatsApp
                </a>
              </div>
              <div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    if (onCloseModal) onCloseModal();
                  }}
                  className="px-8 py-2.5 bg-stone-700 hover:bg-stone-600 text-stone-200 font-medium rounded-xl text-xs transition-colors"
                >
                  Close & Return
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePledgeSubmit} className="space-y-6">
              <div>
                <h3 className="text-2xl font-black text-white">Partner / Donation Pledge</h3>
                <p className="text-xs text-emerald-200 mt-1">
                  Support CPWPO in Kacheliba & West Pokot County
                </p>
              </div>

              {/* Partnership Type */}
              <div>
                <label className="block text-xs font-bold text-amber-300 uppercase mb-2">Partnership Type</label>
                <select
                  value={partnerType}
                  onChange={(e) => setPartnerType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-emerald-900 text-white border border-emerald-700 focus:ring-2 focus:ring-amber-400 focus:outline-none text-sm"
                >
                  <option value="Foundation / Institutional Donor">Foundation / Institutional Donor</option>
                  <option value="Government / Civil Society Agency">Government / Civil Society Agency</option>
                  <option value="Corporate / Private Sector Partner">Corporate / Private Sector Partner</option>
                  <option value="Individual Philanthropist / Supporter">Individual Philanthropist / Supporter</option>
                </select>
              </div>

              {/* Amount Selection */}
              <div>
                <label className="block text-xs font-bold text-amber-300 uppercase mb-2">Select Contribution (KES)</label>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  {['2500', '5000', '10000', '25000', '50000', '100000'].map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => {
                        setAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2.5 rounded-xl text-sm font-bold border transition-all ${
                        amount === amt && !customAmount
                          ? 'bg-amber-600 text-white border-amber-500 shadow-md'
                          : 'bg-emerald-900/60 text-emerald-100 border-emerald-700 hover:bg-emerald-900'
                      }`}
                    >
                      KES {Number(amt).toLocaleString()}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  placeholder="Or enter custom amount in KES..."
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setAmount('');
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-emerald-900 text-white border border-emerald-700 focus:ring-2 focus:ring-amber-400 focus:outline-none text-sm placeholder:text-emerald-400"
                />
              </div>

              {/* Donor Contact Details */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-amber-300 uppercase mb-1">Full Name / Organization Name</label>
                  <input
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Hope Foundation Africa"
                    className="w-full px-4 py-3 rounded-xl bg-emerald-900 text-white border border-emerald-700 focus:ring-2 focus:ring-amber-400 focus:outline-none text-sm placeholder:text-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-300 uppercase mb-1">Email Address / Phone Number</label>
                  <input
                    type="text"
                    required
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="contact@foundation.org / +254 700..."
                    className="w-full px-4 py-3 rounded-xl bg-emerald-900 text-white border border-emerald-700 focus:ring-2 focus:ring-amber-400 focus:outline-none text-sm placeholder:text-emerald-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-white font-extrabold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 text-base"
              >
                <Heart className="w-5 h-5 fill-white" />
                Submit Pledge / Partnership Inquiry
              </button>

              <div className="text-[11px] text-emerald-300 text-center">
                For direct bank transfer or M-Pesa partnership arrangements, please contact Susan Alukulem on 0706 414853.
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );

  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn overflow-y-auto">
        <div className="bg-stone-50 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl my-8">
          <div className="sticky top-0 z-20 bg-emerald-950 text-white px-6 py-4 flex items-center justify-between shadow-md">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Heart className="w-6 h-6 text-amber-400 fill-amber-400" />
              CPWPO Donor & Partnership Portal
            </h3>
            {onCloseModal && (
              <button
                onClick={onCloseModal}
                className="p-2 hover:bg-emerald-900 rounded-full text-emerald-200 hover:text-white transition-colors"
              >
                ✕
              </button>
            )}
          </div>
          <div className="py-12">{content}</div>
        </div>
      </div>
    );
  }

  return (
    <section id="donate" className="py-20 bg-white">
      {content}
    </section>
  );
};
