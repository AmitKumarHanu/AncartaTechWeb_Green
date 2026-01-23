import React from 'react';
import { Building2, Plane, Building, Factory, HeartPulse, Wallet } from 'lucide-react';
import { industries } from '../data/mock';

const iconMap = {
  Building2,
  Plane,
  Building,
  Factory,
  HeartPulse,
  Wallet
};

const Industries = () => {
  return (
    <section id="industries" className="relative py-24 bg-zinc-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <span className="text-amber-500 text-xs font-semibold uppercase tracking-wider">Industries</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Sectors We <span className="gradient-text">Serve</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Delivering specialized solutions across critical industries worldwide.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((industry) => {
            const IconComponent = iconMap[industry.icon];
            return (
              <div
                key={industry.id}
                className="group relative p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:border-amber-500/30 transition-all duration-300 text-center card-hover"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-zinc-800 group-hover:bg-gradient-to-br group-hover:from-amber-500/20 group-hover:to-orange-500/20 flex items-center justify-center mb-4 transition-all duration-300">
                    <IconComponent className="w-7 h-7 text-zinc-400 group-hover:text-amber-500 transition-colors" />
                  </div>
                  <h3 className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors leading-tight">
                    {industry.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
