import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiMail, FiPhone, FiMapPin, FiArrowRight, FiHeart } from 'react-icons/fi';
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  const { subscribeNewsletter } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    subscribeNewsletter(email);
    setEmail('');
  };

  const socialLinks = [
    { icon: <FaInstagram className="w-4 h-4" />, url: 'https://instagram.com/nayepankhfoundation', label: 'Instagram' },
    { icon: <FaLinkedinIn className="w-4 h-4" />, url: 'https://linkedin.com/company/nayepankh-foundation', label: 'LinkedIn' },
    { icon: <FaFacebookF className="w-4 h-4" />, url: 'https://facebook.com/nayepankhfoundation', label: 'Facebook' },
    { icon: <FaTwitter className="w-4 h-4" />, url: 'https://twitter.com/nayepankh', label: 'Twitter' },
    { icon: <FaYoutube className="w-4 h-4" />, url: 'https://youtube.com/nayepankh', label: 'YouTube' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-350 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: About */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-black text-xl shadow-lg">
                N
              </span>
              <span className="font-extrabold text-xl tracking-tight text-white">
                NayePankh <span className="text-[10px] text-primary block uppercase tracking-widest font-semibold -mt-1">Foundation</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mt-2">
              NayePankh Foundation is a youth-led NGO registered under the Government of India. We are committed to uplifting underprivileged lives through dedicated programs in education, hunger alleviation, and health.
            </p>
            <div className="flex items-center gap-3 mt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 hover:scale-105 transition-all duration-300 shadow-md"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base tracking-wide mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Explore
            </h4>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white hover:translate-x-1.5 inline-flex items-center gap-1 transition-all duration-200">
                  <FiArrowRight className="w-3 h-3 text-primary" /> About Our Journey
                </Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-white hover:translate-x-1.5 inline-flex items-center gap-1 transition-all duration-200">
                  <FiArrowRight className="w-3 h-3 text-primary" /> Key Impact Stats
                </Link>
              </li>
              <li>
                <Link to="/campaigns" className="hover:text-white hover:translate-x-1.5 inline-flex items-center gap-1 transition-all duration-200">
                  <FiArrowRight className="w-3 h-3 text-primary" /> Active Fundraisers
                </Link>
              </li>
              <li>
                <Link to="/volunteer" className="hover:text-white hover:translate-x-1.5 inline-flex items-center gap-1 transition-all duration-200">
                  <FiArrowRight className="w-3 h-3 text-primary" /> Become a Volunteer
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white hover:translate-x-1.5 inline-flex items-center gap-1 transition-all duration-200">
                  <FiArrowRight className="w-3 h-3 text-primary" /> Media & Photos
                </Link>
              </li>
              <li>
                <Link to="/volunteer-dashboard" className="hover:text-white hover:translate-x-1.5 inline-flex items-center gap-1 transition-all duration-200">
                  <FiArrowRight className="w-3 h-3 text-secondary" /> Volunteer Certificate Check
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-white font-bold text-base tracking-wide mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Contact Info
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Office No. 4, Shanti Nagar, Sector-12, Noida, UP - 201301</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+918376912345" className="hover:text-white transition-colors">+91 83769 12345</a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@nayepankh.org.in" className="hover:text-white transition-colors">info@nayepankh.org.in</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-white font-bold text-base tracking-wide mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Newsletter
            </h4>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Stay updated with our weekly food drives, education camps, and annual impact surveys.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-4 pr-12 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3.5 rounded-lg bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-colors"
                  aria-label="Subscribe"
                >
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <hr className="border-slate-800 my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} NayePankh Foundation. All Rights Reserved. Reg. No. E-21/189.</p>
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <FiHeart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>by youth volunteers for a better tomorrow.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
