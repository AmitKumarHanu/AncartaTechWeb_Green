import React from 'react';
import { Award, Landmark, Server, GitBranch, CheckCircle, Globe } from 'lucide-react';
import { strengths } from '../data/mock';

const iconMap = {
  Award,
  Landmark,
  Server,
  GitBranch,
  CheckCircle,
  Globe
};

const StrengthsSection = () => {
  return (
    <section id="strengths" className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/10 to-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
            Why Choose Us
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our Key
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400"> Strengths</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Built on decades of experience and a commitment to excellence, 
            these are the pillars that define our success.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {strengths.map((strength, index) => {
            const IconComponent = iconMap[strength.icon];
            return (
              <div
                key={strength.id}
                className="group relative p-8 rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/30 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-cyan-400" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {strength.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400">
                    {strength.description}
                  </p>
                </div>

                {/* Number Badge */}
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center">
                  <span className="text-sm font-bold text-slate-500">0{index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StrengthsSection;
