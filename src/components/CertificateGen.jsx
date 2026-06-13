import React, { useState, useRef } from 'react';
import { FiDownload, FiAward, FiShare2 } from 'react-icons/fi';

const CertificateGen = ({ defaultName = 'Amit Patel', defaultHours = '24', defaultRole = 'Youth Educator' }) => {
  const [name, setName] = useState(defaultName);
  const [hours, setHours] = useState(defaultHours);
  const [role, setRole] = useState(defaultRole);
  const certificateRef = useRef();

  const handlePrint = () => {
    const printContent = certificateRef.current.innerHTML;
    const originalContent = document.body.innerHTML;

    // Open a new window or use direct print style
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Volunteer Certificate - NayePankh</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;850&family=Great+Vibes&display=swap');
            .cert-body { font-family: 'Outfit', sans-serif; }
            .signature { font-family: 'Great Vibes', cursive; }
          </style>
        </head>
        <body class="p-8 flex items-center justify-center min-h-screen bg-slate-100">
          <div class="w-[900px] bg-white border-8 border-amber-500/30 p-12 relative shadow-2xl rounded-sm cert-body">
            ${printContent}
          </div>
          <script>
            window.onload = function() {
              window.print();
              window.close();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="glass-premium rounded-3xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <h4 className="font-extrabold text-slate-800 dark:text-slate-100 text-lg flex items-center gap-2">
            <FiAward className="text-accent" />
            <span>Customize Certificate</span>
          </h4>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Volunteer Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-850 dark:text-slate-100 focus:outline-none focus:border-primary text-sm"
              placeholder="e.g. Amit Patel"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Volunteering Role</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-850 dark:text-slate-100 focus:outline-none focus:border-primary text-sm"
              placeholder="e.g. Campaign Lead"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Hours Volunteered</label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-850 dark:text-slate-100 focus:outline-none focus:border-primary text-sm"
              placeholder="e.g. 50"
            />
          </div>

          <button
            onClick={handlePrint}
            className="w-full mt-2 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-102 transition-all"
          >
            <FiDownload className="w-4 h-4" />
            <span>Generate & Download PDF</span>
          </button>
        </div>

        {/* Preview Column */}
        <div className="md:col-span-2 overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-950 p-4 min-w-[320px]">
          <div className="text-xs text-slate-400 mb-2 italic">Certificate Preview:</div>
          
          <div
            ref={certificateRef}
            className="w-[720px] mx-auto bg-white border-[14px] border-amber-500/25 p-10 relative text-slate-800 rounded-sm select-none"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {/* Corner Decorative Borders */}
            <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-amber-600" />
            <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-amber-600" />
            <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-amber-600" />
            <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-amber-600" />

            {/* Certificate Content */}
            <div className="text-center flex flex-col items-center">
              {/* Badge Icon */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-350 flex items-center justify-center text-white font-black text-2xl shadow-md mb-2">
                🏆
              </div>

              <h2 className="text-3xl font-black tracking-widest text-slate-800 uppercase">
                Certificate of Appreciation
              </h2>
              <div className="text-[10px] tracking-widest uppercase font-bold text-amber-600 mt-1">
                NayePankh Foundation
              </div>

              <div className="w-48 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent my-4" />

              <p className="text-xs text-slate-450 italic">
                This certificate is proudly awarded to
              </p>

              <h3 className="text-3xl font-bold text-primary my-3 capitalize">
                {name || 'Amit Patel'}
              </h3>

              <p className="max-w-md text-xs leading-relaxed text-slate-650 text-center px-4">
                for their outstanding contribution and selfless service as a{' '}
                <strong className="text-slate-800">{role || 'Volunteer'}</strong> with NayePankh
                Foundation. By dedicating <strong className="text-slate-800">{hours || '0'} hours</strong> of service,
                they have helped drive community development and empower underprivileged sections.
              </p>

              <div className="grid grid-cols-3 w-full items-end mt-8">
                {/* Signature 1 */}
                <div className="flex flex-col items-center">
                  <span className="signature font-serif text-lg text-slate-700 italic">Alok Pandey</span>
                  <div className="w-24 h-px bg-slate-300 my-1" />
                  <span className="text-[9px] uppercase font-bold text-slate-400">Dr. Alok Pandey</span>
                  <span className="text-[8px] text-slate-500">Founder & Director</span>
                </div>

                {/* Verification Seal */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full border-4 border-double border-amber-500/40 flex items-center justify-center text-[10px] font-black text-amber-600 select-none uppercase tracking-widest leading-none text-center">
                    OFFICIAL<br/>SEAL
                  </div>
                </div>

                {/* Signature 2 */}
                <div className="flex flex-col items-center">
                  <span className="signature font-serif text-lg text-slate-700 italic">Prerna Arora</span>
                  <div className="w-24 h-px bg-slate-300 my-1" />
                  <span className="text-[9px] uppercase font-bold text-slate-400">Prerna Arora</span>
                  <span className="text-[8px] text-slate-500">Program Head</span>
                </div>
              </div>

              {/* Certificate footer metadata */}
              <div className="flex justify-between w-full mt-6 text-[8px] text-slate-400 border-t border-slate-100 pt-3">
                <span>UID: NP-{Date.now().toString().slice(-6)}</span>
                <span>Date: {new Date().toLocaleDateString()}</span>
                <span>Verify at: nayepankh.org.in/verify</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateGen;
