import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiCheck, FiArrowRight } from 'react-icons/fi';

const Programs = () => {
  const programsList = [
    {
      id: 'education',
      title: 'Shiksha: Education Support',
      desc: 'Providing structured learning through pathshalas in slum clusters, distribution of education kits (school bags, books, stationery), and scholarship funding for secondary schooling.',
      impacts: [
        'Enrolled 12,000+ children in regular schools.',
        'Established 15 daily pathshala tutoring centers.',
        'Distributed 45,000+ educational stationery kits.'
      ],
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
      donateTarget: 'Education Support'
    },
    {
      id: 'food',
      title: 'Har Haath Bhojan: Food Drives',
      desc: 'Battling chronic hunger and malnutrition by providing fresh hot-cooked meals to slum children daily, and supplying dry ration kits (rice, wheat, pulses, oil) to destitute families.',
      impacts: [
        'Served 980,000+ hot cooked meals to date.',
        'Supplied monthly ration bags to 5,000+ families.',
        'Zero-waste partnerships with local community wedding halls.'
      ],
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
      donateTarget: 'Food Distribution'
    },
    {
      id: 'hygiene',
      title: 'Pankh: Women Hygiene Security',
      desc: 'Empowering young girls and women in rural blocks by conducting menstrual health awareness workshops, distributing eco-friendly sanitary kits, and breaking age-old taboos.',
      impacts: [
        'Distributed 30,000+ sanitary napkin kits.',
        'Conducted health awareness campaigns in 80 villages.',
        'Built sanitary disposal units in rural girls schools.'
      ],
      image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80',
      donateTarget: 'Women Empowerment'
    },
    {
      id: 'health',
      title: 'Swasthya: Rural Healthcare Camps',
      desc: 'Organizing mobile diagnostic medical clinics in remote villages. Senior volunteering doctors offer free consultation checkups, eye testing, and basic therapeutic medicines.',
      impacts: [
        'Treated 18,000+ patients in rural checkup camps.',
        'Distributed free spectacles to 2,400+ elders.',
        'Simulated health awareness classes in primary schools.'
      ],
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
      donateTarget: 'Healthcare Camps'
    },
    {
      id: 'skills',
      title: 'Kaushal: IT Skill Development',
      desc: 'Setting up computer training classrooms to teach basic computing, coding fundamentals, typing, and digital literacy to adolescent youths, enhancing their employabilities.',
      impacts: [
        'Graduated 450+ students from computer literacy batches.',
        'Secured junior IT helpdesk roles for 80+ youths.',
        'Maintained active labs with volunteer engineering mentors.'
      ],
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      donateTarget: 'Skill Development'
    },
    {
      id: 'environment',
      title: 'Project Green: Environment Drive',
      desc: 'Leading community urban afforestation campaigns, tree planting initiatives, public park restoration cleanups, and local awareness seminars on water conservation.',
      impacts: [
        'Planted and nurtured 12,000+ local saplings.',
        'Organized 65 cleanup drives in parks and water banks.',
        'Established compost units in Noida housing complexes.'
      ],
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
      donateTarget: 'General Fund'
    }
  ];

  return (
    <div className="w-full">
      {/* Page Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80"
            alt="Programs Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Our Programs
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Transformative Social Initiatives
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            We operate year-round structured welfare programs targeting grassroots challenges. Discover our features and support our work.
          </p>
        </div>
      </section>

      {/* Programs Cards Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {programsList.map((prog) => (
              <div
                key={prog.id}
                className="rounded-3xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row items-stretch"
                data-aos="fade-up"
              >
                {/* Card Image */}
                <div className="md:w-[40%] h-60 md:h-auto relative">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/50 to-transparent pointer-events-none" />
                </div>

                {/* Card Content */}
                <div className="p-6 md:w-[60%] flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-850 dark:text-slate-150 leading-snug">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2">
                      {prog.desc}
                    </p>

                    {/* Impact Checkmarks */}
                    <div className="flex flex-col gap-2 mt-4">
                      {prog.impacts.map((imp, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-350 font-medium leading-tight">
                          <FiCheck className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{imp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/85 flex items-center justify-between gap-3">
                    <Link
                      to={`/donate?program=${encodeURIComponent(prog.donateTarget)}`}
                      className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-md shadow-primary/20 hover:scale-102 transition-all"
                    >
                      <FiHeart className="w-3.5 h-3.5 fill-white" />
                      <span>Sponsor Drive</span>
                    </Link>
                    <Link
                      to="/volunteer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-450 hover:text-secondary"
                    >
                      <span>Join as Volunteer</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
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

export default Programs;
