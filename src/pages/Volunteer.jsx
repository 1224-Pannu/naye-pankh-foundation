import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiUser, FiMail, FiPhone, FiBookOpen, FiMapPin, FiCalendar, FiFileText, FiAward, FiChevronDown, FiUserCheck, FiUsers } from 'react-icons/fi';

const Volunteer = () => {
  const { registerVolunteer } = useApp();

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    city: '',
    skills: '',
    interests: 'Education',
    availability: 'Weekends',
    whyVolunteer: '',
  });

  const [faqOpenIdx, setFaqOpenIdx] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = registerVolunteer(formData);
    if (success) {
      // Clear form
      setFormData({
        name: '',
        email: '',
        phone: '',
        college: '',
        city: '',
        skills: '',
        interests: 'Education',
        availability: 'Weekends',
        whyVolunteer: '',
      });
    }
  };

  const journeySteps = [
    { step: '01', title: 'Register Online', desc: 'Submit the registration form on this page with your skills, availability, and focus area.' },
    { step: '02', title: 'Onboarding & Interview', desc: 'Our coordinator team will schedule a 10-minute introductory call to align your skills.' },
    { step: '03', title: 'Join Local Chapter', desc: 'Get added to the local WhatsApp group/Discord hub of Noida, Delhi, Mumbai, or Bangalore.' },
    { step: '04', title: 'Action on the Ground', desc: 'Select upcoming events on your dashboard, participate, and log your service hours!' },
  ];

  const testimonials = [
    { text: "Starting a Pathshala class in Noida Sector-15 slum was the most empowering project I have led. I managed logistics, curriculum planning, and parents meetings.", author: "Neha Verma", role: "Noida Education Coordinator" },
    { text: "Designing campaign posters and capturing photography at food distribution events lets me use my creative skills for social change. The team is incredibly supportive.", author: "Kabir Sen", role: "Creative & Media Coordinator" },
  ];

  const faqs = [
    { q: "Is there a minimum age requirement to volunteer?", a: "Most of our volunteers are college students and young professionals. However, anyone above 16 years is welcome to register for study camps and plantation events." },
    { q: "Do I get a certificate for volunteering?", a: "Yes! Once you complete 20 hours of verified service, you can log in to your Volunteer Dashboard and generate an official Certificate of Appreciation signed by our founder." },
    { q: "Can I volunteer remotely?", a: "Yes. While our core education and food programs are field-based, we have active remote teams in Graphic Design, Web Maintenance, Blog Writing, and Donor Relations." },
    { q: "What is the commitment level expected?", a: "We are flexible. Most weekend drives require 3-4 hours on Sunday morning. You can choose to join events based on your availability." }
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
            alt="Volunteer Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Join the Movement
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Become a Catalyst of Change
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            NayePankh is powered by 10,000+ student changemakers. Learn our onboarding process, register, and start your volunteer journey.
          </p>
        </div>
      </section>

      {/* Journey Timeline & Form Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Onboarding Journey (Left) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-1">PROCESS</span>
                <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100">
                  Your Volunteer Journey
                </h2>
                <p className="text-xs text-slate-450 mt-1">
                  Four simple steps to get onboarded as an active member.
                </p>
              </div>

              <div className="flex flex-col gap-6 relative before:content-[''] before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
                {journeySteps.map((step, idx) => (
                  <div key={idx} className="flex gap-4 relative z-10" data-aos="fade-right">
                    <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border-2 border-primary text-primary font-black text-sm flex items-center justify-center shadow-sm">
                      {step.step}
                    </div>
                    <div className="flex-1 mt-1">
                      <h3 className="font-bold text-sm text-slate-850 dark:text-slate-200">{step.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Registration Form (Right) */}
            <div className="lg:col-span-7" data-aos="fade-left">
              <div className="glass-premium rounded-3xl p-6 md:p-8 border border-slate-200/50 dark:border-slate-800/50 shadow-2xl">
                <h3 className="text-xl font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2 mb-6">
                  <FiUserCheck className="text-primary" />
                  <span>Volunteer Registration Form</span>
                </h3>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiUser className="w-3.5 h-3.5 text-primary" /> Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter Full Name"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiMail className="w-3.5 h-3.5 text-primary" /> Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiPhone className="w-3.5 h-3.5 text-primary" /> Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="10-digit number"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* College / Work */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiBookOpen className="w-3.5 h-3.5 text-primary" /> College / Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      placeholder="e.g. Amity University"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* City */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5 text-primary" /> City
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Noida"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* Interests */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiAward className="w-3.5 h-3.5 text-primary" /> Primary Interest
                    </label>
                    <select
                      value={formData.interests}
                      onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    >
                      <option value="Education">Slum Education</option>
                      <option value="Food Drives">Food Drives</option>
                      <option value="Women Empowerment">Women Empowerment</option>
                      <option value="Healthcare Camps">Healthcare Camps</option>
                      <option value="Environmental Initiatives">Environmental Initiatives</option>
                    </select>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiFileText className="w-3.5 h-3.5 text-primary" /> Key Skills (e.g., Teaching, Design, Photography)
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.skills}
                      onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                      placeholder="e.g. Teaching Math, Graphic Design"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* Why Volunteer */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Why do you want to volunteer with NayePankh?</label>
                    <textarea
                      required
                      rows="3"
                      value={formData.whyVolunteer}
                      onChange={(e) => setFormData({ ...formData, whyVolunteer: e.target.value })}
                      placeholder="Share a short paragraph about your motivation..."
                      className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-2 w-full mt-2 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-extrabold text-sm shadow-lg shadow-primary/20 transition-all hover:scale-102"
                  >
                    Submit Volunteer Application
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Testimonials */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">MEMBERS</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Volunteer Perspectives
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-4"
              >
                <p className="text-sm text-slate-500 dark:text-slate-350 italic leading-relaxed">
                  "{test.text}"
                </p>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-850 dark:text-slate-200">{test.author}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold">{test.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="text-center">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">FAQS</span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = faqOpenIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-150 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-sm"
                >
                  <button
                    onClick={() => setFaqOpenIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-bold text-sm md:text-base text-slate-800 dark:text-slate-200">
                      {faq.q}
                    </span>
                    <FiChevronDown className={`w-5 h-5 text-slate-450 transition-transform duration-350 ${isOpen ? 'rotate-185' : ''}`} />
                  </button>

                  <div
                    className={`px-6 overflow-hidden transition-all duration-350 ${
                      isOpen ? 'pb-5 max-h-40 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-800 pt-3">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;
