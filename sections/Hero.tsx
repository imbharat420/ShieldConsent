
import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[0%] left-[-5%] w-[300px] h-[300px] bg-indigo-50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full mb-8 border border-blue-100 animate-fade-in">
            <ShieldCheck size={18} />
            <span className="text-sm font-bold">GDPR, CCPA & DMA Ready</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Stop guessing. <br />
            <span className="text-blue-600">Automate your</span> compliance.
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
            The world's most friendly Consent Management Platform. One script, total compliance, and zero impact on your site speed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-200 active:scale-95 group">
              Get Started for Free
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white border-2 border-slate-100 hover:border-blue-200 text-slate-700 px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-slate-50">
              Book a Demo
            </button>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {['No credit card required', 'Setup in 3 minutes', 'Unlimited scans'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-slate-500 text-sm">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="relative bg-white rounded-3xl border border-slate-200 shadow-2xl p-4 overflow-hidden transform transition-transform duration-700 group-hover:rotate-1">
            <div className="bg-slate-50 rounded-2xl p-6 h-full border border-slate-100">
               {/* Mock Dashboard UI */}
               <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="text-xs font-mono text-slate-400">shieldconsent.app/dashboard</div>
               </div>
               
               <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Status</div>
                    <div className="text-green-600 font-bold flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500" /> Active
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Scanned</div>
                    <div className="text-slate-900 font-bold">1,248 pgs</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Consent</div>
                    <div className="text-slate-900 font-bold">94.2%</div>
                  </div>
               </div>

               <div className="space-y-4">
                  <div className="h-4 bg-slate-200 rounded-full w-3/4" />
                  <div className="h-4 bg-slate-100 rounded-full w-1/2" />
                  <div className="h-4 bg-slate-100 rounded-full w-2/3" />
                  <div className="h-32 bg-blue-50 rounded-2xl border border-blue-100 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white">
                        <ShieldCheck size={24} />
                      </div>
                      <span className="text-blue-700 text-xs font-bold uppercase tracking-widest">Shield Secure</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
          
          {/* Decorative Floaters */}
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:block animate-bounce">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <div className="text-xs text-slate-500">Compliance score</div>
                <div className="text-lg font-bold text-slate-900">100/100</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
