import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FiHeart, FiUserPlus, FiArrowRight, FiSmile, FiUsers, FiAward, FiGlobe, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaGraduationCap, FaAppleAlt, FaVenus, FaBriefcase, FaStethoscope, FaTree } from 'react-icons/fa';

// Custom Count-up Counter Component
const CountUp = ({ to, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    
    // Extract numeric part
    const targetValue = parseInt(to.replace(/,/g, ''), 10);
    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      const currentCount = Math.floor(progress * targetValue);
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, to, duration]);

  const formatNumber = (num) => {
    return num.toLocaleString();
  };

  return <span ref={elementRef}>{formatNumber(count)}{suffix}</span>;
};

const Home = () => {
  const { events, subscribeNewsletter } = useApp();
  const [email, setEmail] = useState('');
  const upcomingEvents = events.filter(e => !e.isPast).slice(0, 3);

  // Success Stories carousel state
  const stories = [
    {
      name: 'Riya Kansal',
      age: 12,
      location: 'Noida Slums',
      program: 'Shiksha Education',
      story: 'Riya spent her days picking rags to support her family. After our volunteers enrolled her in Sunday Pathshala, she displayed a keen interest in sciences. Today, she attends a regular English medium school funded entirely by NayePankh.',
      outcome: 'Enrolled in 6th Grade, dreams of becoming a doctor.',
      image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Radha Devi',
      age: 34,
      location: 'Dankaur Village',
      program: 'Skill Development & Sewing Center',
      story: 'Radha was a homemaker with no source of income. She joined our 6-month tailoring and sewing workshop. Now, she runs a small boutique in her village, earning over ₹8,000 a month.',
      outcome: 'Financial independence, supports her children\'s schooling.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const [activeStoryIdx, setActiveStoryIdx] = useState(0);

  // Auto sliding success stories
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStoryIdx((prev) => (prev + 1) % stories.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [stories.length]);

  // Testimonials Auto-sliding
  const testimonials = [
    {
      text: "Volunteering with NayePankh changed how I view community service. The structure and commitment they show on ground is exceptional. It is not just about donation; it is about actual personal bonding with beneficiaries.",
      author: "Aditya Roy",
      role: "Student Volunteer, IIT Delhi",
    },
    {
      text: "We supported NayePankh's food distribution drives during lockdowns. Their capability to mobilize hundreds of youth volunteers safely and efficiently to reach the most remote slums is highly commendable.",
      author: "Sharmila Sen",
      role: "CSR Lead, Intex India",
    },
    {
      text: "My children learn math and computer basics at NayePankh's centers. The volunteers teach with so much love and patience. I have seen massive positive behavior changes in my kids.",
      author: "Kusum",
      role: "Parent, Noida Sector 15 Slums",
    }
  ];

  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    subscribeNewsletter(email);
    setEmail('');
  };

  const programs = [
    { name: 'Education Support', icon: <FaGraduationCap className="w-8 h-8 text-primary" />, desc: 'Pathshalas, scholarship distribution, and free teaching classes for slum children.', color: 'border-primary/10 bg-primary/5 text-primary' },
    { name: 'Food Distribution', icon: <FaAppleAlt className="w-8 h-8 text-amber-500" />, desc: 'Feeding hungry children and distributing dry ration bags to low-income families.', color: 'border-amber-500/10 bg-amber-500/5 text-amber-600' },
    { name: 'Women Empowerment', icon: <FaVenus className="w-8 h-8 text-rose-500" />, desc: 'Providing hygiene education, sanitary kit drives, and livelihood training.', color: 'border-rose-500/10 bg-rose-500/5 text-rose-600' },
    { name: 'Healthcare Camps', icon: <FaStethoscope className="w-8 h-8 text-emerald-500" />, desc: 'Free medical diagnosis checkups, eyes testing, medicines distribution in villages.', color: 'border-emerald-500/10 bg-emerald-500/5 text-emerald-600' },
    { name: 'Skill Development', icon: <FaBriefcase className="w-8 h-8 text-indigo-500" />, desc: 'Basic computer literacy training, craft workshops, and vocational job skills.', color: 'border-indigo-500/10 bg-indigo-500/5 text-indigo-650' },
    { name: 'Environmental Protection', icon: <FaTree className="w-8 h-8 text-teal-500" />, desc: 'Tree planting campaigns, clean water awareness, and park cleaning drives.', color: 'border-teal-500/10 bg-teal-500/5 text-teal-650' },
  ];

  return (
    <div className="w-full relative overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              x: [0, 80, 0],
              y: [0, -40, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-[10%] w-96 h-96 rounded-full bg-primary/10 filter blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -60, 0],
              y: [0, 50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 left-[5%] w-[450px] h-[450px] rounded-full bg-secondary/10 filter blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6" data-aos="fade-right">
              <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-primary/10 text-primary dark:bg-primary/20 dark:text-secondary uppercase tracking-widest inline-flex items-center gap-1.5 shadow-sm">
                ✨ Spread Wings of Hope
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-100 leading-tight">
                Empowering Underprivileged Lives with{' '}
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  NayePankh
                </span>
              </h1>
              <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
                We are a government-registered NGO mobilized by thousands of passionate youth volunteers. Together, we work to dismantle barriers to education, hunger, health, and clean environments in underprivileged communities across India.
              </p>

              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mt-2">
                <Link
                  to="/donate"
                  className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-xl shadow-primary/25 hover:shadow-primary-dark/35 hover:-translate-y-1 hover:scale-103 transition-all duration-300 w-full sm:w-auto text-center"
                >
                  <FiHeart className="w-5 h-5 fill-white" />
                  <span>Donate Now</span>
                </Link>
                <Link
                  to="/volunteer"
                  className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:-translate-y-1 hover:scale-103 transition-all duration-300 w-full sm:w-auto text-center shadow-sm"
                >
                  <FiUserPlus className="w-5 h-5 text-secondary" />
                  <span>Become Volunteer</span>
                </Link>
                <Link
                  to="/programs"
                  className="flex items-center justify-center gap-1.5 text-sm font-bold text-primary dark:text-secondary hover:text-primary-dark dark:hover:text-white transition-colors duration-200 w-full sm:w-auto py-2 group"
                >
                  <span>Explore Programs</span>
                  <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Hero Right Graphic */}
            <div className="lg:col-span-5 relative w-full flex justify-center items-center" data-aos="zoom-in" data-aos-delay="200">
              <div className="relative w-80 h-80 sm:w-[400px] sm:h-[400px]">
                {/* Background Ring */}
                <div className="absolute inset-0 rounded-full border-[12px] border-slate-100 dark:border-slate-900" />
                
                {/* Decorative Dots Grid */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-grid-slate-200 dark:bg-grid-slate-800 opacity-50 pointer-events-none" />

                {/* Overlapping Images with Borders */}
                <div className="absolute top-0 left-0 w-[65%] h-[65%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-950 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=500&q=80"
                    alt="Education Camp"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-4 right-0 w-[70%] h-[70%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-950 transform rotate-6 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=500&q=80"
                    alt="Food Distribution Drive"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT COUNTER SECTION */}
      <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl text-center" data-aos="fade-up">
              <FiSmile className="w-8 h-8 text-primary mb-2" />
              <div className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                <CountUp to="200,000" suffix="+" />
              </div>
              <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-1">Lives Impacted</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl text-center" data-aos="fade-up" data-aos-delay="100">
              <FiUsers className="w-8 h-8 text-secondary mb-2" />
              <div className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                <CountUp to="10,000" suffix="+" />
              </div>
              <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-1">Volunteers Active</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl text-center" data-aos="fade-up" data-aos-delay="200">
              <FiAward className="w-8 h-8 text-accent mb-2" />
              <div className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                <CountUp to="500" suffix="+" />
              </div>
              <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-1">Events Organized</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl text-center" data-aos="fade-up" data-aos-delay="300">
              <FiGlobe className="w-8 h-8 text-emerald-500 mb-2" />
              <div className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                <CountUp to="50" suffix="+" />
              </div>
              <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-1">Cities Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SNAPSHOT */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Snapshot Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video lg:aspect-auto lg:h-[400px] border border-slate-200 dark:border-slate-800" data-aos="fade-right">
              <img
                src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80"
                alt="Children studying"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div>
                  <h4 className="text-white font-bold text-lg">Sunday Pathshala Camp</h4>
                  <p className="text-slate-200 text-xs mt-1">Teaching basic mathematics & English to slum youth.</p>
                </div>
              </div>
            </div>

            {/* Snapshot Text */}
            <div className="flex flex-col gap-6" data-aos="fade-left">
              <div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-1">WHO WE ARE</span>
                <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-150 leading-tight">
                  Driving Direct Grassroots Impact Since 2018
                </h2>
              </div>
              <p className="text-sm md:text-base text-slate-500 dark:text-slate-450 leading-relaxed">
                NayePankh Foundation started as a small group of university students eager to bring localized changes in local slum blocks. Today, it has grown into a powerful network of over 10,000 volunteers. Our core methodology is simple: identify gaps in critical areas, mobilize localized youth chapters, and execute daily programs.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-450 leading-relaxed -mt-2">
                We maintain near-zero administrative costs by leveraging volunteer capabilities, ensuring that every contribution goes directly to procurement of meals, educational supplies, and healthcare kits.
              </p>
              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-md hover:scale-102 transition-all"
                >
                  <span>Read Our Journey</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROGRAMS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">WHAT WE DO</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Our Core Initiatives
            </h2>
            <p className="text-sm text-slate-450 mt-2 leading-relaxed">
              We design and implement focused social welfare programs that address localized challenges in basic necessities and education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((prog, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 group"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${prog.color.split(' ')[0]} ${prog.color.split(' ')[1]}`}>
                  {prog.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors">
                  {prog.name}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-grow">
                  {prog.desc}
                </p>
                <div className="mt-2">
                  <Link
                    to="/programs"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary dark:text-secondary group-hover:underline"
                  >
                    <span>Learn more</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SUCCESS STORIES CAROUSEL */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">REAL IMPACT</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Stories of Hope & Change
            </h2>
          </div>

          <div className="glass-premium rounded-3xl p-6 md:p-10 max-w-4xl mx-auto relative border border-slate-200/50 dark:border-slate-800/50 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Story Image */}
              <div className="md:col-span-5 h-64 md:h-80 rounded-2xl overflow-hidden shadow-md">
                <img
                  src={stories[activeStoryIdx].image}
                  alt={stories[activeStoryIdx].name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Story Content */}
              <div className="md:col-span-7 flex flex-col gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  {stories[activeStoryIdx].program}
                </span>
                <h3 className="text-2xl font-bold text-slate-850 dark:text-slate-100">
                  {stories[activeStoryIdx].name}, {stories[activeStoryIdx].age} Years
                  <span className="text-sm font-semibold text-slate-400 block mt-0.5">
                    📍 {stories[activeStoryIdx].location}
                  </span>
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic">
                  "{stories[activeStoryIdx].story}"
                </p>
                <div className="p-3 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-xs text-emerald-600 dark:text-emerald-450 font-bold">
                  🎉 Outcome: {stories[activeStoryIdx].outcome}
                </div>
              </div>
            </div>

            {/* Slider Navigation */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setActiveStoryIdx((prev) => (prev === 0 ? stories.length - 1 : prev - 1))}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350 transition-colors"
                aria-label="Previous story"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveStoryIdx((prev) => (prev + 1) % stories.length)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350 transition-colors"
                aria-label="Next story"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. VOLUNTEER BENEFITS & CTA */}
      <section className="py-20 bg-primary/5 dark:bg-slate-900/50 border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6" data-aos="fade-right">
              <div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest">BE THE CHANGE</span>
                <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
                  Why Volunteer With NayePankh?
                </h2>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Volunteering is more than just service—it is a platform for personal transformation. Our members take ownership of projects, leading drives, organizing campaigns, and designing curricula.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 shadow-sm flex items-start gap-3">
                  <span className="text-xl">🏆</span>
                  <div>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-slate-200">Leadership Skills</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Manage event campaigns, organize food logistics, and lead teams.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 shadow-sm flex items-start gap-3">
                  <span className="text-xl">🤝</span>
                  <div>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-slate-200">Social Networking</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Connect with like-minded youths, professionals, and change-makers.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 shadow-sm flex items-start gap-3">
                  <span className="text-xl">⚡</span>
                  <div>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-slate-200">Real-World Impact</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Directly witness the difference your hours make in children's smiles.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 shadow-sm flex items-start gap-3">
                  <span className="text-xl">📜</span>
                  <div>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-slate-200">Certification</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Get verified certificates of excellence detailing your service hours.</p>
                  </div>
                </div>
              </div>

              <div>
                <Link
                  to="/volunteer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold shadow-lg"
                >
                  <FiUserPlus className="w-5 h-5" />
                  <span>Join Our Volunteer Network</span>
                </Link>
              </div>
            </div>

            {/* Graphic Illustration Grid */}
            <div className="grid grid-cols-2 gap-4" data-aos="fade-left" data-aos-delay="200">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400&q=80"
                alt="Plantation Drive"
                className="w-full aspect-square object-cover rounded-2xl shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
                alt="Women Camp"
                className="w-full aspect-square object-cover rounded-2xl shadow mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. EVENTS PREVIEW */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-widest">UPCOMING WORK</span>
              <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
                Join Our Next Events
              </h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary dark:text-secondary hover:underline group"
            >
              <span>View Event Calendar</span>
              <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.id}
                className="rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full"
              >
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-slate-900/80 text-white rounded-full text-[10px] font-bold tracking-wider uppercase backdrop-blur-sm">
                    {evt.category}
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-grow gap-3">
                  <span className="text-xs font-bold text-slate-450 uppercase">
                    📅 {evt.date} • 🕒 {evt.time}
                  </span>
                  <h3 className="font-bold text-base text-slate-800 dark:text-slate-150 leading-snug line-clamp-1">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {evt.description}
                  </p>
                  <div className="text-xs text-slate-400 font-semibold mt-1">
                    📍 {evt.location.split(',')[0]}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <Link
                      to="/events"
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-lg text-xs transition-colors"
                    >
                      Register Now
                    </Link>
                    <span className="text-[10px] text-slate-450 font-bold">Free Enrollment</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SLIDER */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">TESTIMONIALS</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Words From Our Supporters
            </h2>
          </div>

          <div className="max-w-3xl mx-auto min-h-[200px] flex items-center justify-center p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-md relative">
            <div className="text-center flex flex-col items-center gap-4">
              <span className="text-4xl text-primary opacity-30 select-none">“</span>
              <p className="text-sm md:text-base text-slate-500 dark:text-slate-350 leading-relaxed max-w-2xl italic px-4">
                {testimonials[activeTestimonialIdx].text}
              </p>
              <div>
                <h4 className="font-extrabold text-slate-800 dark:text-slate-200 text-sm">
                  {testimonials[activeTestimonialIdx].author}
                </h4>
                <p className="text-xs text-slate-400 font-semibold">{testimonials[activeTestimonialIdx].role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SPONSORS & PARTNERS */}
      <section className="py-12 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Supported by trusted brands & foundations</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60 dark:opacity-40">
            <span className="font-black text-xl tracking-wider text-slate-650">INTEX INDIA</span>
            <span className="font-black text-xl tracking-wider text-slate-650">GIVEINDIA</span>
            <span className="font-black text-xl tracking-wider text-slate-650">TATA TRUSTS</span>
            <span className="font-black text-xl tracking-wider text-slate-650">RELIANCE IND.</span>
            <span className="font-black text-xl tracking-wider text-slate-650">AMITY GROUP</span>
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER SECTION */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Abstract Background details */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary rounded-full filter blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center gap-6">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/25 text-secondary border border-primary/20 uppercase tracking-widest">
            Newsletter
          </span>
          <h2 className="text-3xl font-black text-white leading-tight">
            Stay Connected With Our Impact Work
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
            Subscribe to receive monthly reports on budget transparency, new slum pathshala center inaugurations, and stories from our student volunteer team.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full max-w-md mt-4">
            <input
              type="email"
              placeholder="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-grow px-5 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-primary text-sm shadow-inner"
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary-dark font-bold text-sm shadow-lg shadow-primary/20 transition-all active:scale-95"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
