import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as ChartTooltip } from 'recharts';
import { FiHeart, FiShield, FiTrendingUp, FiCreditCard, FiAward, FiCheck } from 'react-icons/fi';
import { FaQrcode } from 'react-icons/fa';

const Donation = () => {
  const { addDonation, donations } = useApp();
  const location = useLocation();

  // Handle URL Query Params
  const queryParams = new URLSearchParams(location.search);
  const initialProgram = queryParams.get('program') || 'General Fund';
  const initialAmount = queryParams.get('amount') || '1000';

  // State Variables
  const [amount, setAmount] = useState(initialAmount);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [program, setProgram] = useState(initialProgram);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    if (initialAmount && !['500', '1000', '2500', '5000'].includes(initialAmount)) {
      setAmount('custom');
      setCustomAmount(initialAmount);
    } else if (initialAmount) {
      setAmount(initialAmount);
    }
    if (initialProgram) {
      setProgram(initialProgram);
    }
  }, [initialAmount, initialProgram]);

  const activeAmountValue = amount === 'custom' ? Number(customAmount) : Number(amount);

  // Impact Calculator Text
  const getImpactDescription = (value) => {
    if (value < 500) return "General donation support toward printing study notes.";
    if (value < 1000) return `🎒 ₹${value} provides School Supplies (notebooks, pencil box, drawing sheets) for 2 slum children.`;
    if (value < 2500) return `🌸 ₹${value} distributes Menstrual Hygiene Kits (biodegradable sanitary packs, soap, leaflet) to 6 adolescent girls.`;
    if (value < 5000) return `🌾 ₹${value} delivers Dry Groceries Ration bags (flour, rice, pulse, oil) to support 2 families for a whole month.`;
    if (value < 10000) return `🍎 ₹${value} serves Hot Nutritious Cooked Meals to 150 children in our Sunday Pathshala drives.`;
    return `💻 ₹${value} sponsors a computer desk setup and e-learning support for a child at our Smart center.`;
  };

  const handlePresetClick = (val) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalAmount = activeAmountValue;
    if (!finalAmount || finalAmount <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    if (paymentMethod === 'upi') {
      setShowQR(true);
    } else {
      // Simulate Card Payment
      executeDonation();
    }
  };

  const executeDonation = () => {
    const finalAmount = activeAmountValue;
    addDonation({
      name: isAnonymous ? 'Anonymous' : name,
      amount: finalAmount,
      program: program,
    });
    // Reset Form
    setName('');
    setShowQR(false);
  };

  // Recharts Transparency Data
  const transparencyData = [
    { name: 'Direct Procurement', value: 85, color: '#2563EB' },
    { name: 'Volunteer Operations', value: 8, color: '#0EA5E9' },
    { name: 'IT Infrastructure', value: 4, color: '#F59E0B' },
    { name: 'Legal & Auditing', value: 3, color: '#64748B' },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80"
            alt="Donation Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary/30 text-secondary border border-primary/20 uppercase tracking-widest">
            Donation Portal
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-4">
            Empower With Your Contribution
          </h1>
          <p className="text-sm md:text-base text-slate-350 mt-3 max-w-2xl mx-auto leading-relaxed">
            Every rupee donated helps underprivileged lives directly. Join us in making a difference with direct operational transparency.
          </p>
        </div>
      </section>

      {/* Donation Flow */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Donation Form */}
            <div className="lg:col-span-7" data-aos="fade-right">
              <div className="glass-premium rounded-3xl p-6 md:p-8 border border-slate-200/50 dark:border-slate-800/50 shadow-2xl">
                <h3 className="text-xl font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2 mb-6">
                  <FiHeart className="text-rose-500 fill-rose-550/20" />
                  <span>Choose Donation Amount</span>
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Preset Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {['500', '1000', '2500', '5000'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handlePresetClick(preset)}
                        className={`py-3.5 rounded-xl border text-sm font-bold transition-all shadow-sm ${
                          amount === preset
                            ? 'bg-primary border-primary text-white scale-102 shadow-primary/10'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        ₹{preset}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setAmount('custom')}
                      className={`py-3.5 rounded-xl border text-sm font-bold transition-all shadow-sm ${
                        amount === 'custom'
                          ? 'bg-primary border-primary text-white scale-102'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      Custom
                    </button>
                  </div>

                  {/* Custom Amount Input */}
                  {amount === 'custom' && (
                    <div className="flex flex-col gap-1.5" data-aos="fade-down" data-aos-duration="200">
                      <label className="text-xs font-bold text-slate-500 uppercase">Enter custom amount (₹)</label>
                      <input
                        type="number"
                        min="100"
                        required
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="e.g. 10000"
                        className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-850 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                      />
                    </div>
                  )}

                  {/* Impact Calculator Display */}
                  <div className="p-4 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/15 text-xs text-emerald-600 dark:text-emerald-450 font-bold flex flex-col gap-1">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">TANGIBLE IMPACT</span>
                    <p>{getImpactDescription(activeAmountValue || 0)}</p>
                  </div>

                  {/* Program Selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Support Focus Program</label>
                    <select
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-850 dark:text-slate-100 focus:outline-none focus:border-primary text-sm shadow-inner"
                    >
                      <option value="General Fund">General Fund (Greatest Need)</option>
                      <option value="Education Support">Education Support (Shiksha)</option>
                      <option value="Food Distribution">Food Distribution (Har Haath Bhojan)</option>
                      <option value="Women Empowerment">Women Empowerment (Pankh)</option>
                      <option value="Healthcare Camps">Healthcare Camps (Swasthya)</option>
                      <option value="Tree Plantation">Tree Plantation (Project Green)</option>
                    </select>
                  </div>

                  {/* Donor Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase">Donor Name</label>
                      <input
                        type="text"
                        disabled={isAnonymous}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isAnonymous ? "Anonymous Donor" : "Enter Full Name"}
                        className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-850 dark:text-slate-150 focus:outline-none focus:border-primary text-sm shadow-inner disabled:opacity-50"
                      />
                    </div>

                    <div className="flex items-center gap-2 sm:mt-6">
                      <input
                        type="checkbox"
                        id="anonymous-chk"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="w-4.5 h-4.5 rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <label htmlFor="anonymous-chk" className="text-xs font-bold text-slate-550 dark:text-slate-350 cursor-pointer select-none">
                        Make Donation Anonymous
                      </label>
                    </div>
                  </div>

                  {/* Payment Type Selector */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Payment Method</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`py-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-colors ${
                          paymentMethod === 'upi'
                            ? 'bg-slate-100 dark:bg-slate-800 border-primary text-primary'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-450 hover:bg-slate-50'
                        }`}
                      >
                        <FaQrcode className="w-4 h-4" />
                        <span>UPI / QR Scan</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`py-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-colors ${
                          paymentMethod === 'card'
                            ? 'bg-slate-100 dark:bg-slate-800 border-primary text-primary'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-450 hover:bg-slate-50'
                        }`}
                      >
                        <FiCreditCard className="w-4 h-4" />
                        <span>Credit/Debit Card</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-extrabold text-sm shadow-lg shadow-primary/20 transition-all active:scale-98"
                  >
                    Proceed with Donation (₹{activeAmountValue.toLocaleString()})
                  </button>
                </form>
              </div>

              {/* UPI QR Code Modal Overlay */}
              {showQR && (
                <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4">
                  <div className="bg-white text-slate-800 rounded-3xl p-6 max-w-sm w-full border border-slate-100 shadow-2xl flex flex-col items-center gap-5 text-center" data-aos="zoom-in">
                    <span className="px-3 py-1 rounded bg-amber-500/10 text-amber-600 text-[10px] font-bold uppercase">UPI QR CODE GATEWAY</span>
                    
                    <h3 className="font-extrabold text-lg">Scan QR to pay ₹{activeAmountValue.toLocaleString()}</h3>
                    
                    {/* Simulated QR Code box */}
                    <div className="w-48 h-48 border-4 border-slate-100 rounded-2xl flex items-center justify-center bg-slate-50 shadow-inner relative">
                      <FaQrcode className="w-32 h-32 text-slate-850" />
                      <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center gap-2 opacity-0 hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-bold">Simulated QR Scanner</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs text-slate-450">
                      <p>Scan using any UPI App (GPay, PhonePe, Paytm)</p>
                      <p className="font-bold text-slate-650">Merchant: NayePankh Foundation</p>
                    </div>

                    <div className="flex flex-col gap-2 w-full mt-2">
                      <button
                        onClick={executeDonation}
                        className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-650 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/10"
                      >
                        <FiCheck className="w-4 h-4" />
                        <span>Simulate Payment Success</span>
                      </button>
                      <button
                        onClick={() => setShowQR(false)}
                        className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs transition-colors"
                      >
                        Cancel Transaction
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Transparency & Wall */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Transparency Chart */}
              <div className="glass-premium rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm flex flex-col gap-4">
                <div>
                  <h3 className="font-bold text-slate-850 dark:text-slate-150 text-base flex items-center gap-1.5">
                    <FiShield className="text-primary" />
                    <span>Donation Transparency</span>
                  </h3>
                  <p className="text-[10px] text-slate-450 mt-0.5">Where your money goes (FY 2025-26 audits).</p>
                </div>

                <div className="h-44 w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={transparencyData}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {transparencyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip formatter={(value) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex flex-col gap-2">
                  {transparencyData.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs font-medium text-slate-600 dark:text-slate-350">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-bold">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donor Wall */}
              <div className="glass-premium rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm flex flex-col gap-4">
                <div>
                  <h3 className="font-bold text-slate-850 dark:text-slate-150 text-base flex items-center gap-1.5">
                    <FiTrendingUp className="text-secondary" />
                    <span>Donor Wall (Recent Support)</span>
                  </h3>
                  <p className="text-[10px] text-slate-450 mt-0.5">Honoring our latest contributors.</p>
                </div>

                <div className="flex flex-col gap-3 max-h-[250px] overflow-y-auto pr-1 select-none">
                  {donations.map((donor) => (
                    <div
                      key={donor.id}
                      className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-xl flex justify-between items-center text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-750 dark:text-slate-200 block capitalize">{donor.name}</span>
                        <span className="text-[10px] text-slate-450 uppercase tracking-widest font-semibold">{donor.program}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-black text-primary dark:text-secondary block">₹{donor.amount.toLocaleString()}</span>
                        <span className="text-[10px] text-slate-400">{donor.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donation;
