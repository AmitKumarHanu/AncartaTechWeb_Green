import React, { useState } from 'react';
import { Building2, Code2, Cloud, Shield, Database, Brain, ArrowRight, ChevronRight } from 'lucide-react';
import { services } from '../data/mock';
import { Card, CardContent } from './ui/card';

const iconMap = {
  Building2,
  Code2,
  Cloud,
  Shield,
  Database,
  Brain
};

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="services" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(34, 211, 238, 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
            Our Services
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Comprehensive Technology
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            From digital governance to AI-enabled platforms, we deliver end-to-end solutions 
            that transform how organizations operate.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card
                key={service.id}
                className={`group relative overflow-hidden bg-slate-900/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-500 cursor-pointer ${
                  activeService === index ? 'border-cyan-500/50 bg-slate-900/80' : ''
                }`}
                onClick={() => setActiveService(index)}
              >
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-cyan-400" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Features Preview */}
                  <div className="space-y-2">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-slate-500">
                        <ChevronRight className="w-4 h-4 text-cyan-500" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <div className="text-xs text-cyan-400 mt-2">
                        +{service.features.length - 3} more
                      </div>
                    )}
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
