import React from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  docTitle: string;
  docPath: string;
  docDescription: string;
}

export const DocumentModal: React.FC<DocumentModalProps> = ({
  isOpen,
  onClose,
  docTitle,
  docPath,
  docDescription,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-emerald-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-800 rounded-lg">
              <FileText className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h3 className="text-lg font-bold">{docTitle}</h3>
              <p className="text-xs text-emerald-200">Official CPWPO Approved Document</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-emerald-800 rounded-full transition-colors text-emerald-200 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 bg-stone-50">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 text-sm">
            <p className="font-medium mb-1">Document Overview:</p>
            <p>{docDescription}</p>
          </div>

          <div className="border-2 border-dashed border-stone-300 rounded-2xl p-8 text-center bg-white shadow-inner">
            <div className="max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow">
                <FileText className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-stone-900">{docTitle}</h4>
              <p className="text-sm text-stone-600">
                You can view this PDF directly in your browser or download it for your records and donor review.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={docPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-800 text-white font-medium rounded-xl hover:bg-emerald-700 transition-colors shadow"
                >
                  <ExternalLink className="w-4 h-4" /> Open PDF in New Tab
                </a>
                <a
                  href={docPath}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-500 transition-colors shadow"
                >
                  <Download className="w-4 h-4" /> Download PDF File
                </a>
              </div>
            </div>
          </div>

          {/* Embedded PDF iframe fallback */}
          <div className="mt-4 rounded-xl overflow-hidden border border-stone-200 bg-white h-[400px]">
            <iframe
              src={docPath}
              title={docTitle}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-stone-100 border-t border-stone-200 flex justify-between items-center text-xs text-stone-500">
          <span>CPWPO • Kacheliba, West Pokot County, Kenya</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-stone-200 hover:bg-stone-300 text-stone-800 font-medium rounded-lg transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
