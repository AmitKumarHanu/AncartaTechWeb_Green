import React from 'react';
import { Building, Plane, MapPin, Factory, Heart } from 'lucide-react';
import { industries, images } from '../data/mock';

const iconMap = {
  Building,
  Plane,
  MapPin,
  Factory,
  Heart
};

const IndustriesSection = () => {
  return (
    <section id="industries" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={images.cybersecurity}
          alt="Technology Background"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-slate-950/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
            Industries
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Industries We
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400"> Serve</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Our expertise spans across multiple critical sectors, delivering tailored solutions 
            that address unique industry challenges.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {industries.map((industry, index) => {
            const IconComponent = iconMap[industry.icon];
            return (
              <div
                key={industry.id}
                className="group relative p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 text-center"
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-cyan-400" />
                  </div>

                  {/* Name */}
                  <h3 className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors leading-tight">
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

export default IndustriesSection;
