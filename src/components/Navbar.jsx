import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiHeart, FiUser, FiSettings } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDashboardMenu, setShowDashboardMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setShowDashboardMenu(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Campaigns', path: '/campaigns' },
    { name: 'Impact', path: '/impact' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const activeStyle = ({ isActive }) =>
    isActive
      ? 'text-primary dark:text-secondary font-semibold border-b-2 border-primary dark:border-secondary pb-1'
      : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-secondary pb-1 transition-colors duration-300';

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass shadow-md py-3'
          : 'bg-bgLight/90 dark:bg-bgDark/90 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
  <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-primary/20 transform group-hover:rotate-6 transition-transform duration-300">
    <img
      src="https://media.licdn.com/dms/image/v2/D4D0BAQEOkloxg767Og/company-logo_200_200/company-logo_200_200/0/1680603823152?e=2147483647&v=beta&t=1IehNt5beNmmluW54a0K-zMcSHFPmH7TPHHeSTZpzU8"
      alt="NayePankh Foundation Logo"
      className="w-full h-full object-cover"
    />
  </div>

  <div className="flex flex-col">
    <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
      NayePankh
    </span>

    <span className="text-[10px] tracking-widest font-semibold text-slate-500 dark:text-slate-400 uppercase -mt-1">
      Foundation
    </span>
  </div>
</Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} className={activeStyle}>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />

            {/* Dashboard Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDashboardMenu(!showDashboardMenu)}
                onBlur={() => setTimeout(() => setShowDashboardMenu(false), 200)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-850 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm"
              >
                <FiUser className="w-4 h-4" />
                <span>Dashboards</span>
                <FiChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${showDashboardMenu ? 'rotate-185' : ''}`} />
              </button>

              {showDashboardMenu && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-2 z-50">
                  <Link
                    to="/volunteer-dashboard"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-primary/5 dark:hover:bg-primary/10 hover:text-primary transition-all duration-200"
                  >
                    <FiUser className="w-4 h-4 text-primary" />
                    <div className="flex flex-col text-left">
                      <span className="font-semibold text-sm">Volunteer Panel</span>
                      <span className="text-[10px] text-slate-400">Track hours & certificates</span>
                    </div>
                  </Link>
                  <Link
                    to="/admin-dashboard"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-secondary/5 dark:hover:bg-secondary/10 hover:text-secondary transition-all duration-200"
                  >
                    <FiSettings className="w-4 h-4 text-secondary" />
                    <div className="flex flex-col text-left">
                      <span className="font-semibold text-sm">Admin Panel</span>
                      <span className="text-[10px] text-slate-400">Manage events & stats</span>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/donate"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary-dark text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary-dark/35 hover:-translate-y-0.5 hover:scale-105 active:translate-y-0 active:scale-95 transition-all duration-300"
            >
              <FiHeart className="w-4 h-4 fill-white" />
              <span>Donate Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-[70px] left-0 right-0 glass shadow-2xl p-6 mx-4 mt-2 rounded-2xl flex flex-col gap-4 border border-slate-200/50 dark:border-slate-800/50 z-50">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-lg shadow-primary/20'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Dashboards in Mobile Menu */}
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/volunteer-dashboard"
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs text-center"
            >
              <FiUser className="w-3.5 h-3.5 text-primary" />
              <span>Volunteer DB</span>
            </Link>
            <Link
              to="/admin-dashboard"
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs text-center"
            >
              <FiSettings className="w-3.5 h-3.5 text-secondary" />
              <span>Admin DB</span>
            </Link>
          </div>

          <Link
            to="/donate"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg text-center"
          >
            <FiHeart className="w-4 h-4 fill-white" />
            <span>Donate Now</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
