import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiMail, FiPhone, FiMapPin, FiSend, FiUser, FiInfo } from 'react-icons/fi';
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';

const Contact = () => {
  const { triggerToast } = useApp();

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    triggerToast('Thank you! Your message has been submitted. Our team will email you soon.', 'success');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const socialLinks = [
    { icon: <FaInstagram className="w-5 h-5" />, url: 'https://instagram.com/nayepankhfoundation', color: 'hover:bg-pink-500 hover:text-white', label: 'Instagram' },
    { icon: <FaLinkedinIn className="w-5 h-5" />, url: 'https://linkedin.com/company/nayepankh-foundation', color: 'hover:bg-blue-600 hover:text-white', label: 'LinkedIn' },
    { icon: <FaFacebookF className="w-5 h-5" />, url: 'https://facebook.com/nayepankhfoundation', color: 'hover:bg-blue-700 hover:text-white', label: 'Facebook' },
    { icon: <FaTwitter className="w-5 h-5" />, url: 'https://twitter.com/nayepankh', color: 'hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-950', label: 'Twitter' },
    { icon: <FaYoutube className="w-5 h-5" />, url: 'https://youtube.com/nayepankh', color: 'hover:bg-red-650 hover:text-white', label: 'YouTube' },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80"
            alt="Contact Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Connect With Our Foundation
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            Have questions about volunteer openings, corporate CSR partnerships, or donating? Reach out using the contact channel below.
          </p>
        </div>
      </section>

      {/* Contact Channels Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Info Cards & Socials (Col 5) */}
            <div className="lg:col-span-5 flex flex-col gap-8" data-aos="fade-right">
              <div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-1">OFFICE CHANNELS</span>
                <h2 className="text-2xl font-extrabold text-slate-850 dark:text-slate-100">
                  How to Contact Us
                </h2>
                <p className="text-xs text-slate-450 mt-1">
                  Connect via email, phone, or our social channels.
                </p>
              </div>

              {/* Information Cards */}
              <div className="flex flex-col gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 shadow-sm flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-slate-200">Registered Office</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      Office No. 4, Shanti Nagar, Sector-12, Noida, Uttar Pradesh - 201301
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 shadow-sm flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-slate-200">Helpline Phone</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                      <a href="tel:+918376912345" className="hover:text-primary transition-colors">+91 83769 12345</a>
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 shadow-sm flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-slate-200">Official Email</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                      <a href="mailto:info@nayepankh.org.in" className="hover:text-primary transition-colors">info@nayepankh.org.in</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels Flex */}
              <div>
                <h4 className="text-xs font-bold text-slate-450 uppercase mb-3">Connect on Social Media</h4>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-xl bg-white dark:bg-slate-900 text-slate-400 border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:-translate-y-1 hover:scale-105 transition-all duration-300 shadow-sm ${social.color}`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form (Col 7) */}
            <div className="lg:col-span-7" data-aos="fade-left">
              <div className="glass-premium rounded-3xl p-6 md:p-8 border border-slate-200/50 dark:border-slate-800/50 shadow-2xl">
                <h3 className="text-xl font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2 mb-6">
                  <FiSend className="text-primary" />
                  <span>Send Us a Message</span>
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiUser className="w-3.5 h-3.5 text-primary" /> Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rohan Sharma"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiMail className="w-3.5 h-3.5 text-primary" /> Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="rohan@gmail.com"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                      <FiInfo className="w-3.5 h-3.5 text-primary" /> Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. CSR partnership, Volunteer queries"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Your Message</label>
                    <textarea
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your message here..."
                      className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-extrabold text-sm shadow-lg shadow-primary/20 transition-all hover:scale-101"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embed */}
      <section className="h-[400px] w-full border-t border-slate-100 dark:border-slate-900 bg-slate-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112108.6253456381!2d77.30600021614761!3d28.580790382348505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m2!2sNayePankh%20Foundation%20Noida%20Office!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          className="w-full h-full border-none filter grayscale contrast-[90%] dark:invert"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="NayePankh Noida Office"
        />
      </section>
    </div>
  );
};

export default Contact;
