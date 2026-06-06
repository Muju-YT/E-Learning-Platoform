import React, { useRef } from 'react';
import { Award, Printer, X, ShieldCheck } from 'lucide-react';

export const Certificate = ({ studentName, courseTitle, instructorName, dateCompleted, onClose }) => {
  const certRef = useRef();

  const handlePrint = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Simple window print approach
    const printContent = certRef.current.innerHTML;
    const originalContent = document.body.innerHTML;
    
    // Create print window view
    const root = document.getElementById('root');
    const printArea = document.createElement('div');
    printArea.id = 'print-cert-area';
    printArea.innerHTML = printContent;
    
    // Apply printing styling
    document.body.appendChild(printArea);
    root.style.display = 'none';
    
    window.print();
    
    // Restore original view
    root.style.display = 'flex';
    document.body.removeChild(printArea);
    
    // reload to reset state if needed
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full p-6 shadow-2xl space-y-6 relative animate-slide-in">
        
        {/* Modal Controls Toolbar */}
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">EduSphere Certification Portal</h3>
            <p className="text-[11px] text-slate-400">Verifiable mock credential dashboard</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-brand-600 dark:hover:bg-brand-500 text-white px-3.5 py-2 text-xs font-bold transition-all hover:scale-105 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              aria-label="Close Portal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Certificate Rendering Box */}
        <div ref={certRef} className="bg-amber-50/20 rounded-2xl p-2.5 sm:p-4">
          <div className="relative border-8 border-double border-amber-500/30 rounded-xl p-8 sm:p-12 text-center bg-white dark:bg-slate-950 dark:border-amber-500/10 shadow-inner flex flex-col items-center justify-between min-h-[420px] overflow-hidden">
            
            {/* Background seal watermark watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
              <Award className="w-96 h-96 text-amber-500" />
            </div>

            {/* Header branding */}
            <div className="space-y-1 relative">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-brand-650 dark:text-brand-400">Certificate of Completion</h2>
              <p className="text-[10px] text-slate-400 uppercase font-medium">This document certifies that</p>
            </div>

            {/* Student Name */}
            <div className="my-6 relative">
              <p className="font-serif text-3xl sm:text-4.5xl font-semibold italic text-slate-900 dark:text-white bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent dark:from-amber-400 dark:to-amber-550">
                {studentName}
              </p>
              <div className="h-0.5 w-44 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent mx-auto mt-4"></div>
            </div>

            {/* Certification Details */}
            <div className="max-w-md mx-auto space-y-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed relative">
              <p className="text-xs">has successfully fulfilled all curriculum requirements and completed 100% of the syllabus modules for the specialization track</p>
              <p className="font-bold text-slate-800 dark:text-slate-200 text-base py-1">{courseTitle}</p>
              <p className="text-[10px] text-slate-400 italic">Issued by the EduSphere Board of Technical Specializations</p>
            </div>

            {/* Footer Signatures */}
            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-900 grid grid-cols-2 gap-10 w-full relative">
              
              {/* Instructor signature */}
              <div className="text-center">
                <p className="font-serif text-sm italic text-slate-700 dark:text-slate-300">{instructorName}</p>
                <div className="h-px bg-slate-200 dark:bg-slate-800 w-24 mx-auto my-1.5"></div>
                <p className="text-[9px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Instructor Architect</p>
              </div>

              {/* Board Verification */}
              <div className="flex flex-col items-center justify-center">
                <div className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 px-3 py-1 rounded-xl text-[9px] font-bold text-emerald-700 dark:text-emerald-450 uppercase tracking-wider shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-555" />
                  Verifiable
                </div>
                <p className="text-[8px] text-slate-400 mt-2 font-mono">Date: {new Date(dateCompleted).toLocaleDateString()}</p>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Embedded print override styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-cert-area, #print-cert-area * {
            visibility: visible;
          }
          #print-cert-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Certificate;
