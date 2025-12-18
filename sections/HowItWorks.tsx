
import React from 'react';
import { Search, Code, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <Search size={32} />,
    title: "Scan your site",
    description: "Enter your domain and our engine identifies every cookie and script."
  },
  {
    icon: <Code size={32} />,
    title: "Paste our script",
    description: "One simple code snippet goes into your header. That's it."
  },
  {
    icon: <CheckCircle size={32} />,
    title: "Sit back and relax",
    description: "We handle the rest, from auto-blocking to real-time audits."
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Setup in 3 simple steps</h2>
          <p className="text-slate-600">Complex compliance, simplified for humans.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-1 border-t-2 border-dashed border-slate-200 -translate-y-1/2" />

          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-[2rem] bg-white shadow-xl border border-slate-100 flex items-center justify-center text-blue-600 mb-8 transform transition-transform hover:rotate-6">
                {step.icon}
              </div>
              <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-4 shadow-lg shadow-blue-200">
                {idx + 1}
              </div>
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
