import React, { useState } from 'react';
import { FiX, FiZoomIn, FiFilter } from 'react-icons/fi';

const Gallery = () => {
  const categories = ['All', 'Education', 'Food Drives', 'Events', 'Women Empowerment', 'Healthcare'];
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const images = [
    { id: 1, category: 'Education', title: 'Sunday Study Circle', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-square' },
    { id: 2, category: 'Food Drives', title: 'Meal Packaging Drive', url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-video' },
    { id: 3, category: 'Women Empowerment', title: 'Hygiene Kit Distribution', url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-[3/4]' },
    { id: 4, category: 'Events', title: 'Sapling Plantation Campaign', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-[4/3]' },
    { id: 5, category: 'Healthcare', title: 'Dental Screening Center', url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-square' },
    { id: 6, category: 'Education', title: 'Distribution of Bags', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-[3/4]' },
    { id: 7, category: 'Food Drives', title: 'Slum Grocery Kits', url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-video' },
    { id: 8, category: 'Women Empowerment', title: 'Sewing Class Group', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-square' },
    { id: 9, category: 'Events', title: 'Clean Water Awareness', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80', aspect: 'aspect-[4/5]' },
  ];

  const filteredImages = activeCategory === 'All'
    ? images
    : images.filter((img) => img.category === activeCategory);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
            alt="Gallery Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Media Archives
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Campaign Photo Gallery
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            A visual report of our operations. Explore photos from our teaching classes, hunger drives, health clinics, and environmental works.
          </p>
        </div>
      </section>

      {/* Filterable Masonry Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <FiFilter className="text-slate-450 mr-1 hidden sm:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm border ${
                  activeCategory === cat
                    ? 'bg-primary border-primary text-white scale-102 shadow-primary/10'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Columns Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((img) => (
              <div
                key={img.id}
                onClick={() => setLightboxImg(img)}
                className="break-inside-avoid relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl group cursor-pointer border border-slate-100 dark:border-slate-850 bg-white dark:bg-slate-900 transition-all duration-300"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <span className="px-2 py-0.5 rounded bg-primary/95 text-[9px] font-bold uppercase w-max tracking-widest mb-1.5">
                    {img.category}
                  </span>
                  <h4 className="font-extrabold text-sm flex items-center justify-between">
                    <span>{img.title}</span>
                    <FiZoomIn className="w-4 h-4 text-secondary" />
                  </h4>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12 text-slate-455">
              No images found in this category.
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Preview Modal */}
      {lightboxImg && (
        <div className="fixed inset-0 bg-slate-950/90 z-50 flex items-center justify-center p-4">
          {/* Close button */}
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-3.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            aria-label="Close Preview"
          >
            <FiX className="w-5 h-5" />
          </button>

          {/* Image & details */}
          <div className="max-w-4xl w-full flex flex-col items-center gap-4">
            <div className="max-h-[75vh] overflow-hidden rounded-3xl shadow-2xl border border-slate-800">
              <img
                src={lightboxImg.url}
                alt={lightboxImg.title}
                className="object-contain max-h-[75vh] w-auto mx-auto"
              />
            </div>
            <div className="text-center text-white">
              <span className="px-3 py-1 bg-primary text-[10px] font-bold uppercase rounded-full tracking-widest">
                {lightboxImg.category}
              </span>
              <h3 className="text-xl font-bold mt-2">{lightboxImg.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
