import React from 'react';
import { CheckCircle, Shield, Globe, Zap } from 'lucide-react';
import { images } from '../data/mock';

const AboutSection = () => {
  const highlights = [
    { icon: Shield, text: 'Secure & Compliant Solutions' },
    { icon: Globe, text: 'Global Delivery Excellence' },
    { icon: Zap, text: 'Future-Ready Technology' },
    { icon: CheckCircle, text: 'Proven Track Record' }
  ];

  return (
    <section id="about" className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
              About Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Pioneering Digital
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
                Transformation
              </span>
            </h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              ANCARTA TECHNOLOGIES PRIVATE LIMITED is a technology-driven software and digital 
              transformation company delivering secure, scalable, and future-ready solutions for 
              governments, enterprises, and global organizations.
            </p>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Backed by 20+ years of leadership experience in large-scale IT programs, we specialize 
              in digital governance platforms, cloud-native systems, and enterprise modernization. 
              Founded with a vision to enable paperless, transparent, and citizen-centric digital ecosystems.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/30 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                    <item.icon size={20} />
                  </div>
                  <span className="text-slate-300 text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10">
              <img
                src={images.team}
                alt="Team Collaboration"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 p-6 rounded-xl bg-slate-800/90 backdrop-blur-md border border-slate-700/50 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">20+</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Years of Excellence</div>
                  <div className="text-slate-400 text-sm">In Digital Solutions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
