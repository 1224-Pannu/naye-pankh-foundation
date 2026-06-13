import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiUsers, FiDollarSign, FiPlusCircle, FiEdit3, FiCheck, FiX, FiCheckCircle } from 'react-icons/fi';

const AdminDashboard = () => {
  const {
    volunteers,
    donations,
    approveVolunteer,
    rejectVolunteer,
    addEvent,
    addCampaign,
    addBlog
  } = useApp();

  const [activeTab, setActiveTab] = useState('volunteers');

  // Form states
  const [eventForm, setEventForm] = useState({ title: '', date: '', time: '', location: '', description: '', image: '', category: 'Education' });
  const [campaignForm, setCampaignForm] = useState({ title: '', description: '', goal: '', daysLeft: '', image: '', category: 'Education' });
  const [blogForm, setBlogForm] = useState({ title: '', excerpt: '', content: '', author: '', category: 'Education', tags: '', image: '' });

  const handleEventSubmit = (e) => {
    e.preventDefault();
    addEvent(eventForm);
    setEventForm({ title: '', date: '', time: '', location: '', description: '', image: '', category: 'Education' });
  };

  const handleCampaignSubmit = (e) => {
    e.preventDefault();
    addCampaign({
      ...campaignForm,
      goal: Number(campaignForm.goal),
      daysLeft: Number(campaignForm.daysLeft)
    });
    setCampaignForm({ title: '', description: '', goal: '', daysLeft: '', image: '', category: 'Education' });
  };

  const handleBlogSubmit = (e) => {
    e.preventDefault();
    addBlog({
      ...blogForm,
      tags: blogForm.tags.split(',').map((t) => t.trim())
    });
    setBlogForm({ title: '', excerpt: '', content: '', author: '', category: 'Education', tags: '', image: '' });
  };

  const pendingVolunteers = volunteers.filter((v) => v.status === 'pending');
  const approvedVolunteers = volunteers.filter((v) => v.status === 'approved');

  const totalDonated = donations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="w-full min-h-[90vh] py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span>Admin Control Center</span>
              <span className="px-2.5 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-bold uppercase">Console</span>
            </h2>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Manage events, approve volunteers, track campaign donations.</p>
          </div>

          {/* Quick Metrics */}
          <div className="flex gap-4">
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col items-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Total Raised</span>
              <span className="font-extrabold text-sm text-primary">₹{totalDonated.toLocaleString()}</span>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col items-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Volunteers</span>
              <span className="font-extrabold text-sm text-secondary">{volunteers.length} Active</span>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-4 overflow-x-auto no-scrollbar">
          {[
            { id: 'volunteers', label: 'Volunteers List', icon: <FiUsers className="w-4 h-4" /> },
            { id: 'donations', label: 'Donation Ledger', icon: <FiDollarSign className="w-4 h-4" /> },
            { id: 'actions', label: 'Events & Campaigns', icon: <FiPlusCircle className="w-4 h-4" /> },
            { id: 'blogs', label: 'Publish Blog', icon: <FiEdit3 className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-2 font-bold text-xs flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Rendering */}
        <div className="min-h-[400px]">
          
          {/* TAB 1: VOLUNTEERS */}
          {activeTab === 'volunteers' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-aos="fade-up" data-aos-duration="250">
              {/* Pending Approvals (Col 7) */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex flex-col gap-4">
                <h3 className="font-bold text-slate-800 dark:text-slate-150 text-base">
                  Pending Applications ({pendingVolunteers.length})
                </h3>

                <div className="flex flex-col gap-4 max-h-[380px] overflow-y-auto pr-1">
                  {pendingVolunteers.map((vol) => (
                    <div
                      key={vol.id}
                      className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl flex justify-between items-start text-xs"
                    >
                      <div className="flex flex-col gap-1.5">
                        <div>
                          <span className="font-bold text-slate-800 dark:text-slate-200 block text-sm">{vol.name}</span>
                          <span className="text-[10px] text-slate-400">{vol.email} • {vol.phone}</span>
                        </div>
                        <p className="text-slate-500 font-medium">📍 {vol.city} | College: {vol.college}</p>
                        <p className="text-slate-450 italic">"Why: {vol.whyVolunteer}"</p>
                      </div>

                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => approveVolunteer(vol.id)}
                          className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-sm"
                          title="Approve Member"
                        >
                          <FiCheck className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => rejectVolunteer(vol.id)}
                          className="p-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl shadow-sm"
                          title="Reject Application"
                        >
                          <FiX className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {pendingVolunteers.length === 0 && (
                    <p className="text-xs text-slate-400 italic text-center py-8">No pending volunteer applications.</p>
                  )}
                </div>
              </div>

              {/* Active / Approved Members (Col 5) */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex flex-col gap-4">
                <h3 className="font-bold text-slate-800 dark:text-slate-150 text-base">
                  Approved Active Members ({approvedVolunteers.length})
                </h3>

                <div className="flex flex-col gap-3 max-h-[380px] overflow-y-auto pr-1">
                  {approvedVolunteers.map((vol) => (
                    <div
                      key={vol.id}
                      className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-750 dark:text-slate-200 block capitalize">{vol.name}</span>
                        <span className="text-[10px] text-slate-400">{vol.email} | {vol.city}</span>
                      </div>
                      <FiCheckCircle className="w-4.5 h-4.5 text-emerald-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DONATIONS */}
          {activeTab === 'donations' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm" data-aos="fade-up" data-aos-duration="250">
              <h3 className="font-bold text-slate-800 dark:text-slate-150 text-base mb-4">
                Donation Transaction Ledger
              </h3>
              
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-450 uppercase font-bold text-[10px] tracking-wider">
                      <th className="pb-3 pr-4">Donor Name</th>
                      <th className="pb-3 pr-4">Fund/Program</th>
                      <th className="pb-3 pr-4">Amount</th>
                      <th className="pb-3 pr-4">Date</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map((d) => (
                      <tr key={d.id} className="border-b border-slate-50 dark:border-slate-850 text-slate-650 dark:text-slate-350">
                        <td className="py-3 pr-4 font-bold capitalize">{d.name}</td>
                        <td className="py-3 pr-4">{d.program}</td>
                        <td className="py-3 pr-4 font-black text-primary">₹{d.amount.toLocaleString()}</td>
                        <td className="py-3 pr-4">{d.date}</td>
                        <td className="py-3">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold uppercase text-[9px]">Verified</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ACTIONS (EVENTS & CAMPAIGNS FORMS) */}
          {activeTab === 'actions' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start" data-aos="fade-up" data-aos-duration="250">
              
              {/* Event Launcher Form */}
              <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm">
                <h3 className="font-bold text-slate-800 dark:text-slate-150 text-base mb-4">
                  Schedule New Volunteering Event
                </h3>

                <form onSubmit={handleEventSubmit} className="flex flex-col gap-4 text-xs font-bold text-slate-500">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Event Title</label>
                      <input
                        type="text"
                        required
                        value={eventForm.title}
                        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                        placeholder="e.g. Slum Teaching Drive"
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Category</label>
                      <select
                        value={eventForm.category}
                        onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      >
                        <option value="Education">Education</option>
                        <option value="Food Drives">Food Drives</option>
                        <option value="Women Empowerment">Women Empowerment</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Events">General Events</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Date</label>
                      <input
                        type="date"
                        required
                        value={eventForm.date}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Time Range</label>
                      <input
                        type="text"
                        required
                        value={eventForm.time}
                        onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                        placeholder="e.g. 10:00 AM - 01:00 PM"
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="uppercase">Location Address</label>
                    <input
                      type="text"
                      required
                      value={eventForm.location}
                      onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                      placeholder="Noida Sector 15 Community Center"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="uppercase">Banner Image URL</label>
                    <input
                      type="url"
                      required
                      value={eventForm.image}
                      onChange={(e) => setEventForm({ ...eventForm, image: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="uppercase">Description</label>
                    <textarea
                      required
                      rows="3"
                      value={eventForm.description}
                      onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                      placeholder="Outline tasks expected from volunteers..."
                      className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl text-xs shadow-md transition-all active:scale-98"
                  >
                    Publish Outreach Event
                  </button>
                </form>
              </div>

              {/* Campaign Launcher Form */}
              <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm">
                <h3 className="font-bold text-slate-850 dark:text-slate-150 text-base mb-4">
                  Launch New Crowd-Campaign
                </h3>

                <form onSubmit={handleCampaignSubmit} className="flex flex-col gap-4 text-xs font-bold text-slate-500">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Campaign Title</label>
                      <input
                        type="text"
                        required
                        value={campaignForm.title}
                        onChange={(e) => setCampaignForm({ ...campaignForm, title: e.target.value })}
                        placeholder="e.g. Winter Clothing Drive"
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Category Cause</label>
                      <select
                        value={campaignForm.category}
                        onChange={(e) => setCampaignForm({ ...campaignForm, category: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      >
                        <option value="Education">Education</option>
                        <option value="Food Drives">Food Drives</option>
                        <option value="Women Empowerment">Women Empowerment</option>
                        <option value="Events">General Event</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Target Budget (₹ INR)</label>
                      <input
                        type="number"
                        required
                        value={campaignForm.goal}
                        onChange={(e) => setCampaignForm({ ...campaignForm, goal: e.target.value })}
                        placeholder="300000"
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="uppercase">Duration (Days Remaining)</label>
                      <input
                        type="number"
                        required
                        value={campaignForm.daysLeft}
                        onChange={(e) => setCampaignForm({ ...campaignForm, daysLeft: e.target.value })}
                        placeholder="30"
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="uppercase">Cover Image URL</label>
                    <input
                      type="url"
                      required
                      value={campaignForm.image}
                      onChange={(e) => setCampaignForm({ ...campaignForm, image: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="uppercase">Description Narrative</label>
                    <textarea
                      required
                      rows="3"
                      value={campaignForm.description}
                      onChange={(e) => setCampaignForm({ ...campaignForm, description: e.target.value })}
                      placeholder="Explain how funds will be utilized..."
                      className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-secondary hover:bg-secondary-dark text-white font-bold rounded-xl text-xs shadow-md transition-all active:scale-98"
                  >
                    Launch Fundraising Campaign
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* TAB 4: PUBLISH BLOG */}
          {activeTab === 'blogs' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm max-w-2xl mx-auto" data-aos="fade-up" data-aos-duration="250">
              <h3 className="font-bold text-slate-800 dark:text-slate-150 text-base mb-4">
                Write & Publish Article
              </h3>

              <form onSubmit={handleBlogSubmit} className="flex flex-col gap-4 text-xs font-bold text-slate-500">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5 col-span-2 sm:col-span-1">
                    <label className="uppercase">Article Title</label>
                    <input
                      type="text"
                      required
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      placeholder="e.g. Impact of Nutrition on Education"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 col-span-2 sm:col-span-1">
                    <label className="uppercase">Category</label>
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                    >
                      <option value="Education">Education</option>
                      <option value="Women Empowerment">Women Empowerment</option>
                      <option value="Events">Events</option>
                      <option value="General">General</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5 col-span-2 sm:col-span-1">
                    <label className="uppercase">Author Name</label>
                    <input
                      type="text"
                      required
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      placeholder="e.g. Dr. Alok Pandey"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 col-span-2 sm:col-span-1">
                    <label className="uppercase">Tags (Comma-separated)</label>
                    <input
                      type="text"
                      required
                      value={blogForm.tags}
                      onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                      placeholder="e.g. school, slum, education"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="uppercase">Featured Image URL</label>
                  <input
                    type="url"
                    required
                    value={blogForm.image}
                    onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="uppercase">Short Excerpt Summary</label>
                  <input
                    type="text"
                    required
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    placeholder="A brief 1-sentence teaser of the article..."
                    className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="uppercase">Complete Blog Content</label>
                  <textarea
                    required
                    rows="6"
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    placeholder="Write the complete article content here..."
                    className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl text-xs shadow-md transition-all active:scale-98"
                >
                  Publish Blog Article
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
