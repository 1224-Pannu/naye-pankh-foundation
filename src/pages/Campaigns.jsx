import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiHeart, FiClock, FiUsers, FiCheckCircle, FiFileText } from 'react-icons/fi';

const Campaigns = () => {
  const { campaigns } = useApp();

  const activeCampaigns = campaigns.filter((c) => !c.completed);
  const completedCampaigns = campaigns.filter((c) => c.completed);

  const calculateProgress = (raised, goal) => {
    return Math.min(Math.round((raised / goal) * 100), 100);
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80"
            alt="Campaigns Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Crowdfunding Campaigns
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Active Fundraisers & Causes
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            Support our time-critical campaigns. 100% of these crowd-raised funds go directly toward purchasing supplies, books, and hot cooked food.
          </p>
        </div>
      </section>

      {/* Active Campaigns */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-slate-850 dark:text-slate-100 mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-primary">
            Active Campaigns ({activeCampaigns.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeCampaigns.map((camp) => {
              const progress = calculateProgress(camp.raised, camp.goal);
              return (
                <div
                  key={camp.id}
                  className="rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                  data-aos="fade-up"
                >
                  <div className="h-52 overflow-hidden relative">
                    <img src={camp.image} alt={camp.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-3 py-1 bg-primary/95 text-white text-[9px] font-bold tracking-widest uppercase rounded-full">
                      {camp.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-grow gap-4">
                    <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-150 leading-snug line-clamp-2">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {camp.description}
                    </p>

                    {/* Progress Bar Container */}
                    <div>
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        <span>₹{camp.raised.toLocaleString()} raised</span>
                        <span className="text-primary dark:text-secondary">{progress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-slate-450 mt-1 font-semibold text-right">
                        Goal: ₹{camp.goal.toLocaleString()}
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-450 border-y border-slate-100 dark:border-slate-800/80 py-3 mt-1">
                      <div className="flex items-center gap-1.5 justify-center">
                        <FiClock className="w-4 h-4 text-accent" />
                        <span>{camp.daysLeft} Days Left</span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-center border-l border-slate-100 dark:border-slate-800/80">
                        <FiUsers className="w-4 h-4 text-primary" />
                        <span>{camp.volunteers} joined</span>
                      </div>
                    </div>

                    <div className="mt-2">
                      <Link
                        to={`/donate?program=${encodeURIComponent(camp.category)}&amount=${camp.goal - camp.raised > 1000 ? 1000 : camp.goal - camp.raised}`}
                        className="w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/10 transition-all hover:scale-102"
                      >
                        <FiHeart className="w-4 h-4 fill-white" />
                        <span>Contribute Now</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Completed Campaigns */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-slate-850 dark:text-slate-100 mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-emerald-500">
            Completed Campaigns ({completedCampaigns.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {completedCampaigns.map((camp) => (
              <div
                key={camp.id}
                className="rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900 overflow-hidden shadow-sm flex flex-col h-full opacity-85"
                data-aos="fade-up"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={camp.image} alt={camp.title} className="w-full h-full object-cover filter grayscale-[40%]" />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-emerald-500 text-white text-[9px] font-bold tracking-widest uppercase rounded-full flex items-center gap-1 shadow-sm">
                    <FiCheckCircle className="w-3 h-3" /> Successfully Funded
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow gap-4 justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-150 leading-snug line-clamp-1">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 mt-2">
                      {camp.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {/* Goal met bar */}
                    <div className="p-3 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-[11px] text-emerald-600 dark:text-emerald-450 font-extrabold flex justify-between items-center">
                      <span>Funded 100% (₹{camp.goal.toLocaleString()})</span>
                      <span>{camp.volunteers} Volunteers</span>
                    </div>

                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); alert(`Mock PDF: Impact Report for ${camp.title} download started.`); }}
                      className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-350 hover:bg-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <FiFileText className="w-3.5 h-3.5 text-primary" />
                      <span>Download Campaign Report</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Campaigns;
