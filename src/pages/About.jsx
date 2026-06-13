import React from 'react';
import { FiUsers, FiAward, FiEye, FiTarget, FiHeart, FiClock } from 'react-icons/fi';
import { FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const About = () => {
  const values = [
    { title: 'Transparency', icon: <FiEye className="w-6 h-6 text-primary" />, desc: 'We verify and publish audited financial lists, item-wise campaign budgets, and progress PDFs.' },
    { title: 'Youth Leadership', icon: <FiUsers className="w-6 h-6 text-secondary" />, desc: 'Uplifting youths to lead regional chapters, build operations, and make strategic decisions.' },
    { title: 'Tangible Outcomes', icon: <FiTarget className="w-6 h-6 text-accent" />, desc: 'We track success in numbers: count of children enrolled, kits shipped, and meals served.' },
    { title: 'Compassion First', icon: <FiHeart className="w-6 h-6 text-rose-500" />, desc: 'Ensuring that our volunteers treat every beneficiary with absolute dignity and care.' },
  ];

  const timeline = [
    { year: '2018', title: 'The Genesis', desc: 'NayePankh started as a core group of 10 university students in New Delhi, hosting informal weekend study circles for slum children.' },
    { year: '2020', title: 'Pandemic Alleviation', desc: 'Mobilized a network of 1,000+ volunteers to distribute over 150,000 hot cooked meals and sanitization kits during COVID-19 lockdowns.' },
    { year: '2022', title: 'Formal Registration', desc: 'Registered under Section 8. Inception of the "Sunday Pathshala" structured syllabus and inauguration of our first skill center.' },
    { year: '2024', title: 'National Footprint', desc: 'Expanded chapters to Noida, Mumbai, and Bengaluru, surpassing 200,000+ total lives impacted and 8,000 volunteers.' },
    { year: '2026', title: 'Smart Center Vision', desc: 'Setting up smart computer classes and hybrid e-learning nodes to connect rural schools with urban educators.' },
  ];

  const team = [
    { name: 'Dr. Alok Pandey', role: 'Founder & Director', desc: 'Former research scientist, dedicated to building community development infrastructure.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80' },
    { name: 'Prerna Arora', role: 'Head of Operations', desc: 'Social worker with 8+ years experience in rural development, planning campaigns.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
    { name: 'Sanjeev Nair', role: 'Volunteer Coordinator', desc: 'Designs regional student chapters and manages volunteer registration drives.', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80' },
    { name: 'Megha Singhal', role: 'Treasurer & Auditor', desc: 'Manages donor communications, fund allocations, and transparent reporting systems.', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80' },
  ];

  const recognitions = [
    { title: 'Best Youth NGO Award 2024', issuer: 'UP Social Welfare Federation', desc: 'Awarded for outstanding volunteer mobilization and slum education contributions.' },
    { title: 'Young Humanitarian Seal', issuer: 'National Outreach Forum', desc: 'Acknowledging the Shiksha kit distribution drive that reached rural schools.' },
  ];

  return (
    <div className="w-full">
      {/* Page Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80"
            alt="NGO banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Wings of Hope for Every Child
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            Read about our inception, timeline progress, core belief systems, and meet the leadership team piloting our community projects.
          </p>
        </div>
      </section>

      {/* Organization Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-1">OUR JOURNEY</span>
              <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100">
                It Started with a Vision to Empower
              </h2>
              <div className="w-16 h-1 bg-primary mt-3 mb-6" />
              
              <div className="flex flex-col gap-4 text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
                <p>
                  NayePankh Foundation (Regd No: E-21/189) was established with a singular focus: to foster social equity by creating accessible hubs of education, hunger management, and skills. We believe that true development occurs when youth volunteer hours are aligned with systemic community gaps.
                </p>
                <p>
                  Over the past few years, we have transitioned from hosting weekend tutoring groups to setting up state-of-the-art computer centers, providing hygiene education kits to rural areas, and responding to natural crises.
                </p>
                <p>
                  Our operations are driven by a decentralized "Chapter" system. Each city chapter is managed by student leaders, fostering a sense of civic responsibility, project leadership, and social compassion among volunteers.
                </p>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video lg:h-[400px]" data-aos="fade-left">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"
                alt="Empowering lives"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 shadow-sm flex flex-col gap-4" data-aos="fade-up">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <FiTarget className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-850 dark:text-slate-150">Our Mission</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                To bridge socioeconomic barriers by offering direct, high-impact resources in elementary education, basic healthcare, clean environments, and hunger relief to rural and slum neighborhoods.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 shadow-sm flex flex-col gap-4" data-aos="fade-up" data-aos-delay="100">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                <FiEye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-850 dark:text-slate-150">Our Vision</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                To cultivate an empathetic generation of youth leaders who actively contribute to a society where no child goes hungry, every girl has hygiene security, and poverty is broken by skills.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">BELIEFS</span>
            <h2 className="text-2xl font-extrabold text-slate-850 dark:text-slate-150 mt-1">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                  {v.icon}
                </div>
                <h4 className="font-bold text-slate-850 dark:text-slate-200 text-base">{v.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Journey */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">TIMELINE</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Our Journey Through Years
            </h2>
            <p className="text-sm text-slate-450 mt-2">
              How a group of student helpers scaled into a multi-city registered foundation.
            </p>
          </div>

          {/* Vertical Timeline */}
          <div className="relative border-l-2 border-slate-200 dark:border-slate-800 max-w-3xl mx-auto pl-6 md:pl-10 flex flex-col gap-10">
            {timeline.map((item, index) => (
              <div key={index} className="relative group" data-aos="fade-up">
                {/* Bullet */}
                <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-white dark:border-slate-900 group-hover:bg-accent transition-colors duration-300" />
                
                {/* Year tag */}
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary dark:bg-primary/20 dark:text-secondary mb-2">
                  {item.year}
                </span>

                <div className="glass rounded-2xl p-5 border border-slate-150 dark:border-slate-800/80 shadow-sm">
                  <h3 className="font-bold text-base text-slate-850 dark:text-slate-150">{item.title}</h3>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-1.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">LEADERSHIP</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Meet the Core Team
            </h2>
            <p className="text-sm text-slate-450 mt-2">
              Dedicated full-time coordinators and founders directing the campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col items-center text-center gap-3 group"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-slate-100 dark:border-slate-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">{member.name}</h3>
                  <span className="text-[10px] font-bold text-primary tracking-widest uppercase block mt-0.5">
                    {member.role}
                  </span>
                </div>
                <p className="text-xs text-slate-550 dark:text-slate-450 leading-relaxed flex-grow">
                  {member.desc}
                </p>

                <div className="flex items-center gap-3 mt-1 border-t border-slate-100 dark:border-slate-800/80 w-full pt-3 justify-center text-slate-400">
                  <a href="#" className="hover:text-primary transition-colors"><FaLinkedin className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-secondary transition-colors"><FaTwitter className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-rose-500 transition-colors"><FaEnvelope className="w-4 h-4" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognitions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-1">RECOGNITIONS</span>
              <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100">
                Awards & Accolades
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-3">
                Over the years, we have been recognized by state bodies, CSR networks, and student coalitions for operational efficiency and direct impact transparency.
              </p>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-6">
              {recognitions.map((rec, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl border border-slate-150 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 flex items-start gap-4"
                  data-aos="fade-up"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                    <FiAward className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-850 dark:text-slate-200">{rec.title}</h4>
                    <span className="text-[10px] text-slate-450 font-bold tracking-wide block uppercase mt-0.5">
                      Issued by: {rec.issuer}
                    </span>
                    <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed mt-2">
                      {rec.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
