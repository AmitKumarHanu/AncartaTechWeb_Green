import React from 'react';
import { Target, Eye } from 'lucide-react';
import { vision, mission } from '../data/mock';

const VisionMissionSection = () => {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative p-8 lg:p-12 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 backdrop-blur-sm transition-all duration-500 h-full">
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-10 h-10 text-cyan-400" />
              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-white mb-6">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">Vision</span>
              </h3>

              {/* Content */}
              <p className="text-lg text-slate-300 leading-relaxed">
                {vision.text}
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative p-8 lg:p-12 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-teal-500/30 backdrop-blur-sm transition-all duration-500 h-full">
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500/20 to-teal-500/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-10 h-10 text-teal-400" />
              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-white mb-6">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Mission</span>
              </h3>

              {/* Content */}
              <p className="text-lg text-slate-300 leading-relaxed">
                {mission.text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
