import React, { useState, useEffect } from 'react';
import { Shield, Heart, FileText, ChevronRight, MapPin, Users, Award, CheckCircle, ChevronLeft } from 'lucide-react';
import { CPWPO_INFO } from '../data/cpwpoData';

interface HeroProps {
  onOpenDonate: () => void;
  onExplorePrograms: () => void;
  onOpenDocModal: (title: string, path: string, desc: string) => void;
}

const carouselImages = [
  {
    url: "/assets/aistudio/IMG-20261129-WA0019_4260cffc.jpg",
    caption: "Climate-Smart Kitchen Gardens & Banana Farming in Kacheliba"
  },
  {
    url: "/assets/aistudio/IMG-20261129-WA0006_d78a1b12.jpg",
    caption: "CPWPO Women Leaders & Members Community Gathering"
  },
  {
    url: "/assets/aistudio/IMG-20261129-WA0020_215124db.jpg",
    caption: "Pastoralist Livestock Keeping & Resilience in West Pokot County"
  }
];

export const Hero: React.FC<HeroProps> = ({
  onOpenDonate,
  onExplorePrograms,
  onOpenDocModal,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  return (
    <section id="home" className="relative bg-white text-stone-900 overflow-hidden py-16 lg:py-24">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* UPPER PART: Prominent Image Carousel Banner */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-400/60 bg-stone-100 h-64 sm:h-96 group">
            {carouselImages.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                } transition-all duration-700`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between">
                  <span className="bg-white/95 text-emerald-950 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-lg border border-stone-200 backdrop-blur-md">
                    {img.caption}
                  </span>
                  <span className="bg-amber-600 text-white px-3 py-1 rounded-lg text-xs font-bold shadow">
                    {idx + 1} / {carouselImages.length}
                  </span>
                </div>
              </div>
            ))}

            {/* Carousel Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors shadow-lg opacity-80 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors shadow-lg opacity-80 group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center items-center gap-2 mt-4">
            {carouselImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide ? 'w-8 bg-amber-600' : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* LOWER PART: Headline, CTAs, and Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4">
          {/* Left Column: Headline and CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold tracking-wide uppercase shadow-sm">
              <img
                src="/assets/aistudio/Screenshot_20261202_065209_Copilot_aac99c90.jpg"
                alt="CPWPO Logo"
                className="w-5 h-5 rounded-full object-cover border border-amber-400 shrink-0"
              />
              Community-Based Organization • Kacheliba, West Pokot
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900 leading-tight">
              Peace, Empowerment & <span className="text-emerald-800">Better Livelihoods</span>
            </h1>

            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl leading-relaxed">
              Empowering pastoralist women and vulnerable communities through community peacebuilding, protection, education, advocacy, and sustainable household resilience.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onOpenDonate}
                className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center gap-3 text-base"
              >
                <Heart className="w-5 h-5 fill-white" />
                Partner With Us / Donate
              </button>
              <button
                onClick={onExplorePrograms}
                className="px-8 py-4 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-md transition-all flex items-center gap-2 text-base"
              >
                Explore Core Programs
                <ChevronRight className="w-5 h-5 text-amber-300" />
              </button>
            </div>

            {/* Quick Document Access Pills */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-xs text-stone-600">
              <span className="font-bold text-stone-900">Official Documents:</span>
              <button
                onClick={() =>
                  onOpenDocModal(
                    'CPWPO Organization Profile',
                    '/public/assets/aistudio/CPWPO_Organization_Profile_with_Logo_fb3f0958.pdf',
                    'Comprehensive organizational profile detailing our mission, vision, core departments, experience, and partnership priorities.'
                  )
                }
                className="underline hover:text-emerald-800 transition-colors inline-flex items-center gap-1 font-medium"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-800" /> Organization Profile PDF
              </button>
              <span>•</span>
              <button
                onClick={() =>
                  onOpenDocModal(
                    'Proposed Organizational Structure',
                    '/public/assets/aistudio/CPWPO_Organizational_Structure_c6c4fa64.pdf',
                    'Governance organogram, management structure, departmental responsibilities, and leadership positions.'
                  )
                }
                className="underline hover:text-emerald-800 transition-colors inline-flex items-center gap-1 font-medium"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-800" /> Organizational Structure PDF
              </button>
            </div>
          </div>

          {/* Right Column: Key Stats Card */}
          <div className="lg:col-span-5">
            <div className="bg-stone-50 backdrop-blur-md rounded-3xl p-8 border border-stone-200 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-stone-900">CPWPO at a Glance</h3>
                  <p className="text-xs text-stone-500">Established 2022 • West Pokot County</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 border border-amber-200">
                  <Award className="w-6 h-6" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {CPWPO_INFO.impacts.map((imp, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm">
                    <div className="text-2xl sm:text-3xl font-black text-amber-700">{imp.value}</div>
                    <div className="text-xs font-semibold text-stone-900 mt-1">{imp.label}</div>
                    <div className="text-[11px] text-stone-500 mt-1 line-clamp-2">{imp.description}</div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-stone-700">
                  <span className="font-bold text-stone-900">Active Operational Focus:</span> Kacheliba, Alale, and cross-border pastoralist corridors promoting peace and safeguarding.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
