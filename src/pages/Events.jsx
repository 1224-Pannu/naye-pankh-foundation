import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiCalendar, FiMapPin, FiClock, FiCheck, FiHeart, FiFileText, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Events = () => {
  const { events, registerForEvent, currentUser } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Filters
  const upcomingEvents = events.filter((e) => !e.isPast);
  const pastEvents = events.filter((e) => e.isPast);

  const handleRegister = (eventId) => {
    registerForEvent(eventId);
  };

  // Simplified calendar dashboard rendering (current month grid)
  const renderCalendar = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    
    // First day of current month
    const firstDay = new Date(year, month, 1).getDay();
    // Total days in current month
    const totalDays = new Date(year, month + 1, 0).getDate();

    const days = [];
    // Padding for previous month's days
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="w-10 h-10" />);
    }

    // Current month's days
    for (let day = 1; day <= totalDays; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const hasEvent = events.some((e) => e.date === dateStr);
      const isPastEvent = events.some((e) => e.date === dateStr && e.isPast);

      days.push(
        <div
          key={day}
          className={`w-10 h-10 rounded-full flex flex-col items-center justify-center text-xs font-bold relative group cursor-pointer ${
            hasEvent
              ? isPastEvent
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                : 'bg-primary/15 text-primary dark:bg-primary/25 dark:text-secondary'
              : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300'
          }`}
          title={hasEvent ? 'Event Scheduled' : ''}
        >
          <span>{day}</span>
          {hasEvent && (
            <span
              className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
                isPastEvent ? 'bg-slate-400' : 'bg-accent animate-pulse'
              }`}
            />
          )}
        </div>
      );
    }

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">
            {monthNames[month]} {year}
          </h4>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedDate(new Date(year, month - 1, 1))}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-slate-800"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedDate(new Date(year, month + 1, 1))}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-slate-800"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col gap-2 text-[10px] font-bold text-slate-450 uppercase">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span>Active Upcoming Drive</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
            <span>Completed Past Drive</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80"
            alt="Events Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Outreach Calendar
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Outreach Events & Campaigns
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            Register for our next study camp, food drive, or plantation project. Use the calendar dashboard to track our monthly field operations.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Calendar & Meta (Col 4) */}
            <div className="lg:col-span-4 flex flex-col gap-6" data-aos="fade-right">
              <h3 className="text-xl font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2">
                <FiCalendar className="text-primary" />
                <span>Interactive Calendar</span>
              </h3>
              {renderCalendar()}
            </div>

            {/* Right Column: Upcoming Events List (Col 8) */}
            <div className="lg:col-span-8 flex flex-col gap-8" data-aos="fade-left">
              <h3 className="text-xl font-bold text-slate-850 dark:text-slate-100 border-b border-slate-100 dark:border-slate-850 pb-3">
                Upcoming Voluntering Drives ({upcomingEvents.length})
              </h3>

              <div className="flex flex-col gap-6">
                {upcomingEvents.map((evt) => {
                  const isRegistered = currentUser.registeredEventIds.includes(evt.id);
                  return (
                    <div
                      key={evt.id}
                      className="rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900 overflow-hidden shadow-sm p-5 md:p-6 flex flex-col md:flex-row gap-6 items-stretch"
                    >
                      {/* Image block */}
                      <div className="md:w-[35%] h-44 md:h-auto rounded-2xl overflow-hidden relative">
                        <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/80 text-white text-[9px] font-bold tracking-widest uppercase rounded-full">
                          {evt.category}
                        </span>
                      </div>

                      {/* Content block */}
                      <div className="md:w-[65%] flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 text-xs font-bold text-slate-450 uppercase mb-1.5">
                            <span className="flex items-center gap-1"><FiCalendar className="text-primary" /> {evt.date}</span>
                            <span className="flex items-center gap-1"><FiClock className="text-secondary" /> {evt.time}</span>
                          </div>
                          <h4 className="font-extrabold text-base md:text-lg text-slate-800 dark:text-slate-150">
                            {evt.title}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2">
                            {evt.description}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-slate-400 font-semibold mt-3">
                            <FiMapPin className="text-accent" />
                            <span>{evt.location}</span>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between gap-4">
                          <button
                            onClick={() => handleRegister(evt.id)}
                            disabled={isRegistered}
                            className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all hover:scale-102 ${
                              isRegistered
                                ? 'bg-emerald-500 text-white shadow-emerald-500/10'
                                : 'bg-primary hover:bg-primary-dark text-white shadow-primary/10'
                            }`}
                          >
                            {isRegistered ? <FiCheck className="w-4 h-4" /> : <FiCalendar className="w-4 h-4" />}
                            <span>{isRegistered ? 'Registered' : 'Register for Event'}</span>
                          </button>
                          <span className="text-[10px] text-slate-400 font-bold">Approved members only</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events Showcase */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-slate-850 dark:text-slate-100 mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-slate-400">
            Past Campaigns Accomplished
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pastEvents.map((evt) => (
              <div
                key={evt.id}
                className="rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900 overflow-hidden shadow-sm p-6 flex flex-col justify-between gap-4"
                data-aos="fade-up"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-450 uppercase mb-2">
                    <span>📅 {evt.date}</span>
                    <span className="text-emerald-500 flex items-center gap-1"><FiCheck className="w-3.5 h-3.5" /> Campaign Met</span>
                  </div>
                  <h4 className="font-extrabold text-base text-slate-850 dark:text-slate-150">
                    {evt.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2 italic">
                    "{evt.description}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between gap-3 text-xs">
                  <span className="text-slate-400 font-semibold">📍 {evt.location.split(',')[0]}</span>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); alert("Mock PDF: past_drive_report.pdf download started."); }}
                    className="inline-flex items-center gap-1 text-primary hover:underline font-bold"
                  >
                    <FiFileText className="w-3.5 h-3.5" />
                    <span>Download Impact File</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
