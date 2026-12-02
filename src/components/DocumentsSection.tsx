import React from 'react';
import { FileText, Download, ExternalLink, Shield, CheckCircle, Award } from 'lucide-react';

interface DocumentsSectionProps {
  onOpenDocModal: (title: string, path: string, desc: string) => void;
}

export const DocumentsSection: React.FC<DocumentsSectionProps> = ({ onOpenDocModal }) => {
  const documents = [
    {
      title: "CPWPO Organization Profile with Logo",
      filename: "CPWPO_Organization_Profile_with_Logo_fb3f0958.pdf",
      path: "/public/assets/aistudio/CPWPO_Organization_Profile_with_Logo_fb3f0958.pdf",
      category: "Profile & Overview",
      description: "Official organization profile including vision, mission, core areas of work, experience, geographical coverage in West Pokot, governance details, and partnership priorities."
    },
    {
      title: "Proposed Organizational Structure & Governance",
      filename: "CPWPO_Organizational_Structure_c6c4fa64.pdf",
      path: "/public/assets/aistudio/CPWPO_Organizational_Structure_c6c4fa64.pdf",
      category: "Governance & Organogram",
      description: "Complete organizational organogram from General Assembly and Board of Governance down to departmental officers (Peacebuilding, Protection, Livelihoods, M&E) and local peace committees."
    }
  ];

  return (
    <section id="documents" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4 text-emerald-800" />
            Official Organization Documents
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Transparent Governance & Donor Resources
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            We maintain complete transparency in our organizational setup, governance, and financial reporting. Prospective partners and donors can review and download our official documents below.
          </p>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {documents.map((doc, idx) => (
            <div
              key={idx}
              className="bg-stone-50 rounded-3xl p-8 border border-stone-200 shadow-lg flex flex-col justify-between hover:shadow-xl transition-all hover:border-emerald-700 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 bg-emerald-900 text-amber-300 rounded-2xl flex items-center justify-center shadow">
                    <FileText className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                    {doc.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-stone-900 group-hover:text-emerald-900 transition-colors">
                  {doc.title}
                </h3>

                <p className="text-stone-600 text-sm leading-relaxed">
                  {doc.description}
                </p>

                <div className="pt-2 flex items-center gap-2 text-xs font-medium text-emerald-800">
                  <CheckCircle className="w-4 h-4 text-amber-600" /> Verified CPWPO Official Record
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-200 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onOpenDocModal(doc.title, doc.path, doc.description)}
                  className="flex-1 py-3 bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shadow"
                >
                  <ExternalLink className="w-4 h-4" /> View / Preview PDF
                </button>
                <a
                  href={doc.path}
                  download
                  className="px-4 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shadow"
                >
                  <Download className="w-4 h-4" /> Download
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Partnership Note */}
        <div className="mt-16 bg-amber-50 border border-amber-200 rounded-3xl p-8 max-w-4xl mx-auto text-center space-y-4 shadow">
          <h4 className="text-xl font-bold text-amber-900">Looking for Specific Project Proposals or Financial Records?</h4>
          <p className="text-stone-700 text-sm max-w-2xl mx-auto">
            CPWPO welcomes collaboration with foundations, development agencies, and CSOs. We are ready to share additional activity records, project concepts, and signed registration particulars upon formal donor inquiry.
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 hover:bg-amber-600 text-white font-bold text-sm rounded-xl transition-colors shadow"
            >
              Contact CPWPO Secretariat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
