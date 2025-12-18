
import React from 'react';

export const TrustBar: React.FC = () => {
  return (
    <div className="py-12 border-y border-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-slate-400 text-sm font-semibold uppercase tracking-widest mb-10">
          Trusted by 450,000+ websites globally
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 opacity-40 grayscale hover:grayscale-0 transition-all cursor-default">
           <span className="text-3xl font-black text-slate-900">VOLVO</span>
           <span className="text-3xl font-black text-slate-900">SIEMENS</span>
           <span className="text-3xl font-black text-slate-900">ADIDAS</span>
           <span className="text-3xl font-black text-slate-900">RENAULT</span>
           <span className="text-3xl font-black text-slate-900">CERN</span>
           <span className="text-3xl font-black text-slate-900">BBC</span>
        </div>
      </div>
    </div>
  );
};
