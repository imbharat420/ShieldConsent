
import React, { useState } from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Starter",
    price: "0",
    description: "Perfect for personal blogs and portfolios.",
    features: [
      "Up to 50 pages",
      "Standard cookie banner",
      "Manual monthly scan",
      "GDPR support",
      "Shield Branding"
    ]
  },
  {
    name: "Growth",
    price: "19",
    description: "Best for growing businesses and startups.",
    isPopular: true,
    features: [
      "Up to 500 pages",
      "Fully custom design",
      "Automatic script blocking",
      "Geotargeting",
      "Priority Support",
      "White-label options"
    ]
  },
  {
    name: "Enterprise",
    price: "99+",
    description: "For high-traffic sites needing total control.",
    features: [
      "Unlimited pages",
      "Multi-domain management",
      "DMA & TCF 2.2 support",
      "Dedicated account manager",
      "Custom legal templates",
      "SSO & Role-based access"
    ]
  }
];

export const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose your plan</h2>
          <p className="text-slate-600 mb-8">Transparent pricing with no hidden compliance fees.</p>
          
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-full border border-slate-200">
             <button 
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${billingCycle === 'monthly' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
             >
               Monthly
             </button>
             <button 
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${billingCycle === 'yearly' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
             >
               Yearly <span className="text-[10px] text-green-600 ml-1">SAVE 20%</span>
             </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative p-8 rounded-[2.5rem] border-2 transition-all ${
              plan.isPopular ? 'border-blue-600 shadow-2xl shadow-blue-100' : 'border-slate-100 hover:border-slate-200'
            }`}>
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900">${plan.price}</span>
                <span className="text-slate-400 font-bold text-sm">/mo</span>
              </div>

              <button className={`w-full py-4 rounded-2xl font-bold text-lg mb-8 transition-all active:scale-95 ${
                plan.isPopular ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}>
                Get Started
              </button>

              <div className="space-y-4">
                {plan.features.map(feat => (
                  <div key={feat} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-slate-600 text-sm font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
