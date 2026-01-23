import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { companyInfo, expertise, images } from '../data/mock';

const About = () => {
  return (
    <section id="about" className="relative py-24 bg-zinc-950 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
              <span className="text-amber-500 text-xs font-semibold uppercase tracking-wider">About Us</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-display leading-tight">
              Pioneering Digital
              <span className="block gradient-text">Transformation</span>
            </h2>
            
            <p className="text-lg text-zinc-400 mb-6 leading-relaxed">
              ANCARTA TECHNOLOGIES is a technology-driven software and digital transformation company. 
              We specialize in digital governance platforms, cloud-native systems, and enterprise modernization.
            </p>
            
            <p className="text-zinc-500 mb-8 leading-relaxed">
              Founded with a vision to enable paperless, transparent, and citizen-centric digital ecosystems, 
              we have deep expertise in executing mission-critical government and public-sector programs.
            </p>

            {/* Expertise List */}
            <div className="space-y-3 mb-8">
              {expertise.slice(0, 4).map((item, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span className="text-zinc-300 group-hover:text-white transition-colors">{item}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-zinc-800 hover:bg-zinc-700 text-white font-semibold px-6 py-5 rounded-xl transition-all group"
            >
              Our Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={images.about}
                alt="Modern Office"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                  <span className="text-white text-2xl font-bold font-display">20+</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-lg">Years of Excellence</div>
                  <div className="text-zinc-500 text-sm">In Digital Solutions</div>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-amber-500/20 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
