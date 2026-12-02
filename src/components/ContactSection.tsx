import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, Shield, Building2 } from 'lucide-react';
import { CPWPO_INFO } from '../data/cpwpoData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Phone className="w-4 h-4 text-emerald-800" />
            Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Connect With CPWPO Secretariat
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            We welcome inquiries from partners, donors, government agencies, and community members. Reach out to our leadership team in Kacheliba, West Pokot County.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-emerald-950 text-white rounded-3xl p-8 shadow-xl space-y-8">
              <div>
                <h3 className="text-xl font-bold text-amber-300">Headquarters & Contacts</h3>
                <p className="text-xs text-emerald-200 mt-1">Community Pastoralist Women for Peace Organization</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-900 flex items-center justify-center text-amber-300 shrink-0 border border-emerald-700">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-emerald-300 font-semibold uppercase">Head Office</div>
                    <div className="text-white font-bold mt-1">Kacheliba, West Pokot County, Kenya</div>
                    <div className="text-xs text-emerald-200 mt-0.5">P.O. Box 8, Kacheliba, Kenya</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-900 flex items-center justify-center text-amber-300 shrink-0 border border-emerald-700">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-emerald-300 font-semibold uppercase">Direct Contacts</div>
                    <div className="text-white font-bold mt-1">Susan Alukulem (Chairperson): 0706 414853</div>
                    <div className="text-white font-bold mt-1">Lomeri Poghisio: 0704 166250</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-900 flex items-center justify-center text-amber-300 shrink-0 border border-emerald-700">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-emerald-300 font-semibold uppercase">Official Email</div>
                    <div className="text-white font-bold mt-1 break-all">communitypastrolistwomen@gmail.com</div>
                    <div className="text-white font-bold mt-0.5 break-all">poghisiog@gmail.com</div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-emerald-900">
                <div className="text-xs text-emerald-300">
                  <span className="font-bold text-amber-300">Operational Areas:</span> West Pokot County, with Kacheliba and Alale as key areas of focus.
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-stone-200">
            {sent ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">Message Sent Successfully!</h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to CPWPO. Our secretariat team has received your message and will respond via email or phone shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-8 py-3 bg-emerald-900 text-white font-bold rounded-xl text-sm shadow hover:bg-emerald-800 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Send Us a Message</h3>
                  <p className="text-stone-600 text-xs sm:text-sm mt-1">
                    Fill out the form below for partnerships, inquiries, or community support.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. Jane Wanjiru"
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. jane@organization.org"
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+254 700 000000"
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Subject / Inquiry Type</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Partnership / Peacebuilding / Donation"
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Your Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message or proposal details here..."
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-900 hover:bg-emerald-800 text-white font-extrabold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 text-base"
                >
                  <Send className="w-5 h-5 text-amber-300" />
                  Send Message to CPWPO Secretariat
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
