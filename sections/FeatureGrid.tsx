
import React from 'react';
import { Search, ShieldCheck, Zap, Globe, BarChart3, Lock } from 'lucide-react';

const features = [
  {
    icon: <Search className="text-blue-600" />,
    title: "Deep Website Scanning",
    description: "Our proprietary scanner detects every cookie, tracker, and script. No more manual audits."
  },
  {
    icon: <ShieldCheck className="text-indigo-600" />,
    title: "Instant Auto-blocking",
    description: "Blocking scripts until users consent is mandatory. We handle the technical heavy lifting for you."
  },
  {
    icon: <Globe className="text-teal-600" />,
    title: "Geographic Targeting",
    description: "Show the right banner to the right user based on their location. Stay compliant globally."
  },
  {
    icon: <Zap className="text-orange-600" />,
    title: "Zero Latency Impact",
    description: "Optimized script delivery ensures your Lighthouse score stays green. Performance matters."
  },
  {
    icon: <BarChart3 className="text-pink-600" />,
    title: "Consent Analytics",
    description: "Understand opt-in rates and user preferences with our privacy-first reporting engine."
  },
  {
    icon: <Lock className="text-slate-600" />,
    title: "Audit-Ready Logs",
    description: "Encrypted, time-stamped proof of consent for every visitor. Legal peace of mind in one click."
  }
];

export const FeatureGrid: React.FC = () => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature, idx) => (
        <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50/50 transition-all group">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:scale-110 transition-transform">
            {feature.icon}
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
          <p className="text-slate-600 leading-relaxed">{feature.description}</p>
        </div>
      ))}
    </div>
  );
};
