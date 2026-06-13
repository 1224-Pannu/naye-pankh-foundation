import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm ${className}`}
      aria-label="Toggle Theme"
    >
      {theme === 'light' ? (
        <FiMoon className="w-5 h-5 text-slate-800 transition-transform duration-500 rotate-0" />
      ) : (
        <FiSun className="w-5 h-5 text-amber-400 transition-transform duration-500 rotate-180" />
      )}
    </button>
  );
};

export default ThemeToggle;
