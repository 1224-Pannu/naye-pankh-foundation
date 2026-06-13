import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Legend } from 'recharts';
import ImpactMap from '../components/ImpactMap';
import { FiTrendingUp, FiAward, FiHeart, FiFileText } from 'react-icons/fi';

const Impact = () => {
  // Recharts Mock Data
  const growthData = [
    { year: '2018', childrenTaught: 500, mealsServed: 2000 },
    { year: '2020', childrenTaught: 12000, mealsServed: 150000 },
    { year: '2022', childrenTaught: 38000, mealsServed: 320000 },
    { year: '2024', childrenTaught: 85000, mealsServed: 650000 },
    { year: '2026', childrenTaught: 110000, mealsServed: 980000 },
  ];

  const programAllocation = [
    { name: 'Education', percentage: 40, budget: 1200000 },
    { name: 'Food Drives', percentage: 30, budget: 900000 },
    { name: 'Women Hygiene', percentage: 15, budget: 450000 },
    { name: 'Health Camps', percentage: 10, budget: 300000 },
    { name: 'Environment', percentage: 5, budget: 150000 },
  ];

  const impactStories = [
    {
      title: 'A New Lease on Life for Pinky',
      text: 'Pinky, an 8-year-old girl in Noida slums, could not read a single alphabet. Thanks to Sunday Pathshala classes and an educational kits scholarship, she successfully passed government school entry exams and is now attending 3rd grade.',
      tag: 'Education',
    },
    {
      title: 'Economic Dignity for Meena',
      text: 'Meena was struggle-prone after losing her job. Through our skill development program, she trained in sewing. Today, she sews local uniforms, earning a secure monthly income to feed her family.',
      tag: 'Skill Training',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80"
            alt="Impact Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Our Impact
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Making Every Effort Count
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            We track our progress with metrics, charts, and detailed audits. See how your contributions translate to lives impacted across cities.
          </p>
        </div>
      </section>

      {/* Recharts Analytics Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            {/* Chart 1: Beneficiary Growth */}
            <div className="glass-premium rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2">
                  <FiTrendingUp className="text-primary" />
                  <span>Beneficiary & Nutrition Reach Growth</span>
                </h3>
                <p className="text-xs text-slate-450 mt-1 mb-4">
                  Growth in children taught (Pathshalas) & meals served over time.
                </p>
              </div>

              <div className="h-64 md:h-72 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTeach" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:hidden" />
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" className="hidden dark:block" />
                    <XAxis dataKey="year" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ borderRadius: '12px' }} />
                    <Legend />
                    <Area type="monotone" dataKey="childrenTaught" name="Students Taught" stroke="#2563EB" fillOpacity={1} fill="url(#colorTeach)" strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Program Allocation */}
            <div className="glass-premium rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2">
                  <FiAward className="text-accent" />
                  <span>Program Fund Allocation</span>
                </h3>
                <p className="text-xs text-slate-450 mt-1 mb-4">
                  Budget distribution across our focus program areas (in ₹ INR).
                </p>
              </div>

              <div className="h-64 md:h-72 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={programAllocation} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:hidden" />
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" className="hidden dark:block" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ borderRadius: '12px' }} />
                    <Bar dataKey="budget" name="Budget allocated (₹)" fill="#0EA5E9" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Geographic Reach Map Component */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">MAP VIEW</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Our Geographical Footprint
            </h2>
            <p className="text-sm text-slate-450 mt-2 leading-relaxed">
              We operate across key urban slums and neighboring rural belts. Interact with the active hotspots below.
            </p>
          </div>

          {/* Load Interactive India Map Component */}
          <ImpactMap />
        </div>
      </section>

      {/* Beneficiary Stories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">TESTIMONIES</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Recent Beneficiary Stories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {impactStories.map((story, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col gap-3"
              >
                <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase w-max">
                  {story.tag}
                </span>
                <h4 className="font-bold text-base text-slate-800 dark:text-slate-200">{story.title}</h4>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic">
                  "{story.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audits and Annual Reports Section */}
      <section className="py-20 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <FiFileText className="w-12 h-12 text-primary animate-pulse" />
          <h2 className="text-3xl font-extrabold">Annual Report & Transparency</h2>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Transparency is our key value. Every rupee donated is audited by a third-party charter accountant and submitted in our annual compliance forms to the Ministry of Corporate Affairs.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Mock PDF: annual_report_2025.pdf download triggered."); }}
              className="px-6 py-3 bg-primary hover:bg-primary-dark text-white text-xs font-bold rounded-xl shadow-md transition-colors"
            >
              📄 Download Annual Report (FY 2025-26)
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Mock PDF: financial_audits_2025.pdf download triggered."); }}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl shadow-md transition-colors"
            >
              📊 Download Financial Audits (FY 2024-25)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
