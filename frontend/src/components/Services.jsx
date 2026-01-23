import React from 'react';
import { Landmark, Code, Cloud, ShieldCheck, Database, Sparkles, ArrowUpRight } from 'lucide-react';
import { services } from '../data/mock';

const iconMap = {
  Landmark,
  Code,
  Cloud,
  ShieldCheck,
  Database,
  Sparkles
};

const Services = () => {
  return (
    <section id="services" className="relative py-24 bg-zinc-900 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <span className="text-amber-500 text-xs font-semibold uppercase tracking-wider">Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Comprehensive <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            End-to-end technology services that transform how organizations operate and deliver value.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="group relative p-8 rounded-3xl bg-zinc-950/50 border border-zinc-800/50 hover:border-zinc-700 transition-all duration-500 card-hover"
              >
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">{service.subtitle}</div>
                  <h3 className="text-xl font-bold text-white mb-3 font-display group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-6 flex items-center text-amber-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More
                    <ArrowUpRight className="ml-1 w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
