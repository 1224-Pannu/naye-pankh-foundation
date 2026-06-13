import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiSearch, FiCalendar, FiUser, FiEye, FiArrowRight, FiX } from 'react-icons/fi';

const Blog = () => {
  const { blogs } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedBlog, setSelectedBlog] = useState(null);

  const categories = ['All', 'Education', 'Women Empowerment', 'Events', 'General'];

  // Filter Blogs
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      activeCategory === 'All' || blog.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const getRelatedPosts = (currentBlog) => {
    return blogs.filter((b) => b.id !== currentBlog.id && b.category === currentBlog.category).slice(0, 2);
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1200&q=80"
            alt="Blog Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            NGO Insights
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Insights, Stories & Reports
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            Read perspectives from our field volunteers, study center reports, and updates on menstrual hygiene awareness campaigns.
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search and Category Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, tags (e.g. hygiene)..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-sm shadow-slate-100"
              />
              <FiSearch className="absolute left-4 top-3.5 text-slate-400 w-4.5 h-4.5" />
            </div>

            {/* Horizontal Category Buttons */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-1 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm border whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-primary border-primary text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Blogs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                onClick={() => setSelectedBlog(blog)}
                className="rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer group"
                data-aos="fade-up"
              >
                {/* Image */}
                <div className="h-52 overflow-hidden relative">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-slate-900/80 text-white text-[9px] font-bold tracking-widest uppercase rounded-full backdrop-blur-sm">
                    {blog.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase mb-2">
                      <span className="flex items-center gap-1"><FiCalendar className="w-3.5 h-3.5" /> {blog.date}</span>
                      <span className="flex items-center gap-1"><FiEye className="w-3.5 h-3.5" /> {blog.views} views</span>
                    </div>
                    <h3 className="font-extrabold text-base text-slate-850 dark:text-slate-150 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed mt-2 line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>

                  {/* Tags & Arrow */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {blog.tags.slice(0, 2).map((t, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[9px] font-bold">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <span className="text-primary hover:text-primary-dark font-bold text-xs flex items-center gap-0.5">
                      <span>Read</span>
                      <FiArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              No matching articles found. Try another search query.
            </div>
          )}
        </div>
      </section>

      {/* Full Article Overlay Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-100 dark:border-slate-800 shadow-2xl relative" data-aos="zoom-in">
            {/* Close Button */}
            <button
              onClick={() => setSelectedBlog(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350 transition-colors"
              aria-label="Close article"
            >
              <FiX className="w-5 h-5" />
            </button>

            {/* Modal Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
              
              {/* Main Article Content (Col 8) */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <span className="px-3 py-1 bg-primary text-white text-[9px] font-bold tracking-widest uppercase rounded-full w-max">
                  {selectedBlog.category}
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 leading-tight">
                  {selectedBlog.title}
                </h2>
                
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-bold border-y border-slate-50 dark:border-slate-800/80 py-2.5">
                  <span className="flex items-center gap-1.5"><FiUser className="w-4 h-4" /> {selectedBlog.author}</span>
                  <span className="flex items-center gap-1.5"><FiCalendar className="w-4 h-4" /> {selectedBlog.date}</span>
                </div>

                <div className="h-56 md:h-64 rounded-2xl overflow-hidden shadow-sm">
                  <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-full object-cover" />
                </div>

                <p className="text-xs md:text-sm leading-relaxed text-slate-650 dark:text-slate-350 mt-2 whitespace-pre-line">
                  {selectedBlog.content}
                </p>
              </div>

              {/* Related Posts Sidebar (Col 4) */}
              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800/80 pt-6 lg:pt-0 lg:pl-6 flex flex-col gap-6">
                <h4 className="font-extrabold text-sm uppercase tracking-wider text-slate-450 border-b border-slate-50 dark:border-slate-800 pb-2">
                  Related Posts
                </h4>

                <div className="flex flex-col gap-4">
                  {getRelatedPosts(selectedBlog).map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => setSelectedBlog(rel)}
                      className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/60 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-xl cursor-pointer flex flex-col gap-1.5"
                    >
                      <span className="text-[9px] text-primary dark:text-secondary uppercase font-bold tracking-wider">{rel.category}</span>
                      <h5 className="font-bold text-xs text-slate-750 dark:text-slate-200 leading-snug line-clamp-2">
                        {rel.title}
                      </h5>
                    </div>
                  ))}

                  {getRelatedPosts(selectedBlog).length === 0 && (
                    <span className="text-[10px] text-slate-400 italic">No related articles found.</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
