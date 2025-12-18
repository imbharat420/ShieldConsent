
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: "Do I really need a CMP?",
    a: "If you have visitors from the EU or California, yes. Regulators like the EDPB and AG require granular, informed consent before any non-essential cookies are set."
  },
  {
    q: "How does the auto-blocking work?",
    a: "Our script acts as a gatekeeper. It holds back analytics and marketing pixels (GTM, Meta, etc.) until the user clicks 'Accept', ensuring you're never in breach of data laws."
  },
  {
    q: "Can I use it with WordPress or Shopify?",
    a: "Absolutely. We have dedicated plugins for major platforms and a universal script that works anywhere else."
  },
  {
    q: "What is DMA compliance?",
    a: "The Digital Markets Act (DMA) introduces stricter rules for 'gatekeepers'. We help you pass the correct signals to platforms like Google Ads to maintain your advertising ROI."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-3xl overflow-hidden transition-all hover:shadow-md">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 text-left flex items-center justify-between group"
              >
                <span className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="text-blue-600" /> : <ChevronDown className="text-slate-400" />}
              </button>
              {openIndex === i && (
                <div className="px-8 pb-8 text-slate-600 leading-relaxed text-lg animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
