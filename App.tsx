
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  CheckCircle2, 
  Lock, 
  BarChart3, 
  Globe, 
  Zap, 
  ArrowRight, 
  Menu, 
  X,
  Search,
  Settings,
  Eye,
  ChevronDown,
  Layout
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { TrustBar } from './sections/TrustBar';
import { FeatureGrid } from './sections/FeatureGrid';
import { HowItWorks } from './sections/HowItWorks';
import { LiveConfigPreview } from './sections/LiveConfigPreview';
import { Pricing } from './sections/Pricing';
import { FAQ } from './sections/FAQ';
import { Footer } from './sections/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        <TrustBar />
        
        <section id="features" className="py-24 bg-slate-50/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 inline-block">
                Powering the Trust Economy
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Privacy compliance that scales with your growth.
              </h2>
              <p className="text-lg text-slate-600">
                Stop worrying about fines. Start building trust. ShieldConsent automates your entire privacy workflow in minutes.
              </p>
            </div>
            <FeatureGrid />
          </div>
        </section>

        <LiveConfigPreview />

        <HowItWorks />

        <Pricing />

        <FAQ />
      </main>

      <Footer />
    </div>
  );
};

export default App;
