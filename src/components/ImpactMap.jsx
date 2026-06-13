import React, { useState } from 'react';
import { FiMapPin, FiUsers, FiActivity, FiSmile } from 'react-icons/fi';

const ImpactMap = () => {
  const locations = [
    {
      id: 'delhi',
      name: 'New Delhi',
      lives: '85,000+',
      volunteers: '4,200+',
      events: '180+',
      description: 'Main administrative hub, daily pathshalas in 12 slums, weekly mega food drives.',
      x: '38%',
      y: '30%',
    },
    {
      id: 'noida',
      name: 'Noida & Greater Noida',
      lives: '75,000+',
      volunteers: '3,800+',
      events: '160+',
      description: 'Primary location of hygiene kit distribution campaigns and smart computer training center.',
      x: '43%',
      y: '33%',
    },
    {
      id: 'mumbai',
      name: 'Mumbai',
      lives: '25,000+',
      volunteers: '1,100+',
      events: '45+',
      description: 'Slum education drives, healthcare checkup camps in Dharavi, beach cleanup campaigns.',
      x: '20%',
      y: '60%',
    },
    {
      id: 'bengaluru',
      name: 'Bengaluru',
      lives: '18,000+',
      volunteers: '850+',
      events: '30+',
      description: 'E-learning support for government school children, tree plantation projects.',
      x: '30%',
      y: '80%',
    },
    {
      id: 'lucknow',
      name: 'Lucknow',
      lives: '22,000+',
      volunteers: '750+',
      events: '35+',
      description: 'Women empowerment training centers, clothing distribution drives in rural areas.',
      x: '52%',
      y: '36%',
    },
    {
      id: 'jaipur',
      name: 'Jaipur',
      lives: '15,000+',
      volunteers: '500+',
      events: '20+',
      description: 'Water conservation awareness, primary school stationery distribution.',
      x: '30%',
      y: '36%',
    },
  ];

  const [activeLoc, setActiveLoc] = useState(locations[0]);

  return (
    <div className="glass-premium rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Map Graphic Panel */}
      <div className="lg:col-span-7 flex justify-center relative w-full h-[350px] md:h-[450px] bg-slate-900/5 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
        {/* Abstract India Grid Outline (Simplified Vector Map representation) */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full max-h-[400px] text-slate-200 dark:text-slate-800 fill-none opacity-80 mt-4"
        >
          {/* Stylized shape of India */}
          <path
            d="M 33 15 L 43 15 L 43 25 L 50 22 L 53 28 L 51 35 L 60 35 L 68 40 L 70 35 L 75 42 L 67 45 L 65 52 L 57 51 L 53 58 L 47 62 L 40 68 L 38 78 L 36 88 L 34 88 L 32 80 L 26 72 L 28 62 L 18 58 L 22 50 L 28 50 L 30 42 L 25 35 L 26 28 L 33 22 Z"
            className="stroke-slate-300 dark:stroke-slate-700 fill-slate-100/40 dark:fill-slate-900/30"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          {/* Major rivers for map details */}
          <path
            d="M 38 30 Q 45 35 55 35 Q 60 38 67 45"
            className="stroke-blue-200 dark:stroke-blue-900"
            strokeWidth="0.4"
          />
        </svg>

        {/* Floating Active Points */}
        {locations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setActiveLoc(loc)}
            className="absolute group z-10 transform -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            style={{ left: loc.x, top: loc.y }}
          >
            {/* Outer pulse */}
            <span className="absolute inline-flex h-7 w-7 rounded-full bg-primary/30 animate-ping opacity-75" />
            {/* Core dot */}
            <span
              className={`relative flex items-center justify-center h-4.5 w-4.5 rounded-full border border-white shadow-md transition-all duration-300 ${
                activeLoc.id === loc.id
                  ? 'bg-accent scale-120'
                  : 'bg-primary group-hover:bg-accent group-hover:scale-110'
              }`}
            >
              <FiMapPin className="w-2.5 h-2.5 text-white" />
            </span>

            {/* Hover Tooltip */}
            <span className="absolute bottom-6 left-1/2 transform -translate-x-1/2 scale-0 group-hover:scale-100 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap transition-transform duration-200 z-20">
              {loc.name}
            </span>
          </button>
        ))}
      </div>

      {/* Info Card Panel */}
      <div className="lg:col-span-5 flex flex-col justify-center gap-6">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary dark:bg-primary/20 dark:text-secondary inline-block mb-3">
            GEOGRAPHIC IMPACT
          </span>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <FiMapPin className="text-accent" />
            <span>{activeLoc.name} Center</span>
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            {activeLoc.description}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-1">
              <FiSmile className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-sm text-slate-800 dark:text-slate-200">{activeLoc.lives}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Impacted</div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mx-auto mb-1">
              <FiUsers className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-sm text-slate-800 dark:text-slate-200">{activeLoc.volunteers}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Volunteers</div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
            <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center mx-auto mb-1">
              <FiActivity className="w-4 h-4" />
            </div>
            <div className="font-extrabold text-sm text-slate-800 dark:text-slate-200">{activeLoc.events}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Events</div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-550/10 dark:bg-slate-850/10 text-xs text-slate-400 leading-relaxed">
          💡 <strong>Tip:</strong> Hover or click on the map pin-points on the left to see our region-wise volunteer network and localized impact stats.
        </div>
      </div>
    </div>
  );
};

export default ImpactMap;
