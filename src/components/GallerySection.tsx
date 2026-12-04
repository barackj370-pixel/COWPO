import React, { useState } from 'react';
import { ImageIcon, Search, Plus, X, Calendar, Tag, ExternalLink } from 'lucide-react';
import { INITIAL_GALLERY } from '../data/cpwpoData';
import { GalleryPhoto } from '../types';

export const GallerySection: React.FC = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(INITIAL_GALLERY);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState<boolean>(false);

  // New photo form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Peacebuilding' | 'Livelihoods' | 'Climate Change' | 'Women Empowerment' | 'Community Meetings' | 'Education'>('Peacebuilding');
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const categories = ['All', 'Peacebuilding', 'Livelihoods', 'Climate Change', 'Women Empowerment', 'Community Meetings', 'Education'];

  const filteredPhotos = selectedCategory === 'All'
    ? photos
    : photos.filter(p => p.category === selectedCategory);

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    const fallbackImages = [
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80"
    ];

    const newPhoto: GalleryPhoto = {
      id: `custom-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      url: newUrl.trim() || fallbackImages[Math.floor(Math.random() * fallbackImages.length)],
      description: newDesc,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    };

    setPhotos([newPhoto, ...photos]);
    setNewTitle('');
    setNewUrl('');
    setNewDesc('');
    setUploadModalOpen(false);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <ImageIcon className="w-4 h-4 text-emerald-800" />
              Community Photo Gallery
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Moments of Peace, Resilience & Action
            </h2>
            <p className="text-stone-600 text-base">
              Explore photographs capturing our grassroots peace meetings, women's beekeeping and livelihoods, anti-FGM awareness, climate change adaptation, and community assemblies in West Pokot.
            </p>
          </div>

          <button
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-900 hover:bg-emerald-800 text-white font-bold rounded-2xl shadow-md transition-colors whitespace-nowrap self-start md:self-auto"
          >
            <Plus className="w-5 h-5 text-amber-300" />
            Upload Gallery Photo
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-900 text-amber-300 shadow-md'
                  : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-stone-200 group cursor-pointer hover:shadow-2xl transition-all flex flex-col"
            >
              <div className="relative h-64 overflow-hidden bg-stone-200">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-emerald-900/90 text-amber-300 text-xs font-bold px-3 py-1 rounded-full shadow backdrop-blur-sm">
                  {photo.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-900 transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-stone-600 text-sm mt-1 line-clamp-2">
                    {photo.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    {photo.date}
                  </span>
                  <span className="text-emerald-800 font-semibold group-hover:underline">
                    View Photo →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="h-80 sm:h-96 bg-stone-900">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                  {activePhoto.category}
                </span>
                <span className="text-xs text-stone-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  {activePhoto.date}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-stone-900">{activePhoto.title}</h3>
              <p className="text-stone-700 text-base leading-relaxed">{activePhoto.description}</p>
              <div className="pt-4 border-t border-stone-200 flex justify-end">
                <button
                  onClick={() => setActivePhoto(null)}
                  className="px-6 py-2 bg-stone-800 hover:bg-stone-900 text-white font-medium rounded-xl text-sm"
                >
                  Close Viewer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Photo Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl">
            <div className="bg-emerald-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">Add New Gallery Photo</h3>
              <button
                onClick={() => setUploadModalOpen(false)}
                className="p-1 hover:bg-emerald-800 rounded-full text-emerald-200 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAddPhoto} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Photo Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Women Beekeeping Harvest in Kacheliba"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm bg-white"
                >
                  <option value="Peacebuilding">Peacebuilding</option>
                  <option value="Livelihoods">Livelihoods</option>
                  <option value="Climate Change">Climate Change</option>
                  <option value="Women Empowerment">Women Empowerment</option>
                  <option value="Community Meetings">Community Meetings</option>
                  <option value="Education">Education</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Image URL (Optional)</label>
                <input
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/... (leave blank for default)"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                />
                <p className="text-[11px] text-stone-500 mt-1">Leave blank to use a curated pastoralist community stock photo.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Description</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Briefly describe what is happening in this photograph..."
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-800 focus:outline-none text-sm"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setUploadModalOpen(false)}
                  className="px-5 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-800 font-medium rounded-xl text-sm transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-900 hover:bg-emerald-800 text-white font-bold rounded-xl text-sm shadow transition-colors"
                >
                  Add to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
