
import React, { useState } from 'react';
import { Settings, Eye, Layout, CheckCircle2 } from 'lucide-react';

export const LiveConfigPreview: React.FC = () => {
  const [layout, setLayout] = useState('bottom');
  const [headline, setHeadline] = useState('We use cookies to improve your experience.');

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
          {/* Accent Blobs */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/20 blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600/20 blur-[100px]" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Design your banner <br /> in real-time.
              </h2>
              <p className="text-slate-400 text-lg mb-10">
                Customizing your privacy experience shouldn't be a developer task. 
                Our intuitive editor lets you match your brand perfectly.
              </p>
              
              <div className="space-y-6">
                {[
                  "Fully customizable CSS for every element",
                  "24+ languages detected automatically",
                  "A/B testing for consent optimization",
                  "Dark mode & accessibility support"
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-slate-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-6 shadow-2xl text-slate-900">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                    <Settings size={18} />
                  </div>
                  Configuration
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Preview Active
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-4 block">Positioning</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['bottom', 'modal', 'corner'].map((l) => (
                      <button 
                        key={l}
                        onClick={() => setLayout(l)}
                        className={`py-3 rounded-xl text-xs font-bold border-2 transition-all capitalize ${
                          layout === l ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 hover:border-slate-200 text-slate-500'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">Message Text</label>
                  <input 
                    type="text" 
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div className="pt-4 mt-8 border-t border-slate-100">
                  <label className="text-xs font-bold uppercase text-slate-400 mb-4 block flex items-center gap-2">
                    <Eye size={14} /> Live Output
                  </label>
                  <div className="relative h-48 bg-slate-100 rounded-2xl overflow-hidden border-2 border-dashed border-slate-200 flex items-center justify-center p-4">
                     {/* Simulated Website UI */}
                     <div className="w-full h-full opacity-30 flex flex-col gap-2">
                        <div className="h-4 bg-slate-300 rounded w-1/3" />
                        <div className="h-32 bg-slate-200 rounded w-full" />
                     </div>

                     {/* The Banner */}
                     <div className={`absolute transition-all duration-500 ${
                        layout === 'bottom' ? 'bottom-0 left-0 right-0' : 
                        layout === 'modal' ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5' : 
                        'bottom-4 right-4 w-3/4'
                      }`}>
                        <div className="bg-white border shadow-lg rounded-xl p-4 m-2">
                          <div className="text-[10px] font-bold text-slate-800 mb-2">{headline}</div>
                          <div className="flex gap-2">
                            <div className="bg-blue-600 h-6 px-3 flex items-center justify-center text-[8px] text-white font-bold rounded-lg cursor-pointer">Accept All</div>
                            <div className="bg-slate-100 h-6 px-3 flex items-center justify-center text-[8px] text-slate-600 font-bold rounded-lg cursor-pointer">Decline</div>
                          </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
