import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import CertificateGen from '../components/CertificateGen';
import { FiUser, FiActivity, FiClock, FiCheckSquare, FiCalendar, FiSettings, FiEdit2 } from 'react-icons/fi';

const VolunteerDashboard = () => {
  const { currentUser, events, updateUserProfile, addVolunteerHours } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: currentUser.name,
    phone: currentUser.phone,
    college: currentUser.college,
    city: currentUser.city,
    skills: currentUser.skills,
  });

  const [logHours, setLogHours] = useState('');

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateUserProfile(profile);
    setIsEditing(false);
  };

  const handleHoursSubmit = (e) => {
    e.preventDefault();
    if (!logHours || Number(logHours) <= 0) return;
    addVolunteerHours(Number(logHours));
    setLogHours('');
  };

  // Find events the user has registered for
  const registeredEvents = events.filter((e) =>
    currentUser.registeredEventIds.includes(e.id)
  );

  return (
    <div className="w-full min-h-[90vh] py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-2xl font-black shadow-md">
              {currentUser.name[0]}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{currentUser.name}</h2>
                <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[9px] font-bold uppercase">
                  Approved Volunteer
                </span>
              </div>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">Active Member since {currentUser.joinedDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center gap-1.5 hover:bg-slate-50 transition-colors"
            >
              <FiEdit2 className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>

        {/* Edit Profile Form */}
        {isEditing && (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl shadow-sm" data-aos="fade-down" data-aos-duration="250">
            <h3 className="font-extrabold text-slate-850 dark:text-slate-100 text-base mb-4 flex items-center gap-2">
              <FiSettings className="text-primary" />
              <span>Update Profile Credentials</span>
            </h3>
            <form onSubmit={handleProfileSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">College/Work</label>
                <input
                  type="text"
                  required
                  value={profile.college}
                  onChange={(e) => setProfile({ ...profile, college: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">City</label>
                <input
                  type="text"
                  required
                  value={profile.city}
                  onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Skills</label>
                <input
                  type="text"
                  required
                  value={profile.skills}
                  onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                />
              </div>
              <button
                type="submit"
                className="sm:col-span-2 w-full py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs transition-colors"
              >
                Save Profile Details
              </button>
            </form>
          </div>
        )}

        {/* Dashboard Grid Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Hours Card */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl shadow-sm flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-slate-450 font-bold uppercase tracking-widest">Total Service Hours</span>
              <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">{currentUser.hoursVolunteered} Hours</h3>
              <p className="text-[10px] text-slate-400">Hours spent teaching & distribution.</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <FiClock className="w-6 h-6" />
            </div>
          </div>

          {/* Points Card */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl shadow-sm flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-slate-450 font-bold uppercase tracking-widest">Impact Points Earned</span>
              <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">{currentUser.points} Points</h3>
              <p className="text-[10px] text-slate-400">Earned 5 points per service hour.</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
              <FiActivity className="w-6 h-6" />
            </div>
          </div>

          {/* Log Hours Card Form */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl shadow-sm flex flex-col gap-3 justify-center">
            <span className="text-xs text-slate-450 font-bold uppercase tracking-widest">Log Service Hours</span>
            <form onSubmit={handleHoursSubmit} className="flex gap-2">
              <input
                type="number"
                min="1"
                required
                value={logHours}
                onChange={(e) => setLogHours(e.target.value)}
                placeholder="e.g. 4"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs shadow-inner"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-secondary hover:bg-secondary-dark text-white font-bold text-xs whitespace-nowrap shadow-sm"
              >
                Log Hours
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Registered Events (Col 5) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex flex-col gap-5">
            <h3 className="font-extrabold text-slate-850 dark:text-slate-150 text-base flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <FiCheckSquare className="text-secondary" />
              <span>Your Registered Events ({registeredEvents.length})</span>
            </h3>

            <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto pr-1">
              {registeredEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl flex flex-col gap-2 text-xs"
                >
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                    <span>📅 {evt.date}</span>
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary">Registered</span>
                  </div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{evt.title}</h4>
                  <p className="text-slate-450 leading-relaxed font-semibold">📍 {evt.location.split(',')[0]}</p>
                </div>
              ))}

              {registeredEvents.length === 0 && (
                <p className="text-xs text-slate-400 italic text-center py-6">You have not registered for any upcoming events yet.</p>
              )}
            </div>
          </div>

          {/* Certificate Generator (Col 7) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h3 className="font-extrabold text-slate-850 dark:text-slate-150 text-base flex items-center gap-2 px-1">
              <FiCalendar className="text-primary" />
              <span>Generate Certificate of Appreciation</span>
            </h3>
            <CertificateGen defaultName={currentUser.name} defaultHours={currentUser.hoursVolunteered.toString()} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default VolunteerDashboard;
