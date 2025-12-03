import React from 'react';
import { ArrowRight, ShieldCheck, Clock, TrendingUp, Map } from 'lucide-react';

interface HeroProps {
  onBookNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <div className="relative bg-brand-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-block bg-accent-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              #1 Logistics App in East Africa
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Move Cargo <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-yellow-400">
                Without Limits
              </span>
            </h1>
            <p className="text-lg text-slate-300 max-w-lg">
              Connect directly with verified transporters. Get instant AI-powered quotes, real-time tracking, and guaranteed safety for your goods across the region.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onBookNow}
                className="bg-accent-600 hover:bg-accent-500 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center space-x-2 shadow-lg hover:shadow-accent-500/20 transition-all"
              >
                <span>Book a Truck</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-lg font-semibold backdrop-blur-sm transition-all">
                Drive With Us
              </button>
            </div>
          </div>

          <div className="relative hidden md:block">
            {/* Abstract representation of a map/dashboard */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <div className="flex justify-between items-center mb-6">
                 <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                 </div>
                 <div className="text-white/50 text-xs">Live Tracking</div>
               </div>
               <div className="space-y-4">
                  <div className="bg-brand-800/50 p-4 rounded-lg flex items-center justify-between border border-white/5">
                      <div className="flex items-center space-x-3">
                          <div className="bg-green-500/20 p-2 rounded-full text-green-400"><Clock size={16}/></div>
                          <div>
                            <div className="text-white text-sm font-medium">Mombasa → Kampala</div>
                            <div className="text-white/50 text-xs">Container 40ft • On Time</div>
                          </div>
                      </div>
                      <div className="text-green-400 font-mono text-sm">ETA: 4h</div>
                  </div>
                  <div className="bg-brand-800/50 p-4 rounded-lg flex items-center justify-between border border-white/5">
                      <div className="flex items-center space-x-3">
                          <div className="bg-blue-500/20 p-2 rounded-full text-blue-400"><ShieldCheck size={16}/></div>
                          <div>
                            <div className="text-white text-sm font-medium">Nairobi → Kigali</div>
                            <div className="text-white/50 text-xs">Loose Cargo • Insured</div>
                          </div>
                      </div>
                      <div className="text-blue-400 font-mono text-sm">Active</div>
                  </div>
                  <div className="h-32 bg-brand-800/30 rounded-lg w-full flex items-center justify-center border border-white/5">
                      <TrendingUp className="text-white/20 w-16 h-16" />
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Features Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 mb-4">
                    <ShieldCheck />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">Verified Transporters</h3>
                <p className="text-slate-600 text-sm">Every driver and truck is vetted for safety, insurance, and reliability before joining our network.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center text-accent-600 mb-4">
                    <TrendingUp />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">Transparent Pricing</h3>
                <p className="text-slate-600 text-sm">No hidden fees. Our AI-driven pricing engine gives you fair market rates instantly.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4">
                    <Map />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">Real-Time Tracking</h3>
                <p className="text-slate-600 text-sm">Track your cargo from the port to the warehouse with GPS updates and milestone alerts.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;