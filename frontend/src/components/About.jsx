import React from 'react';
import { CheckCircle2, ArrowRight, Users, Award, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { companyInfo, expertise, images } from '../data/mock';

const About = () => {
  return (
    <section id="about" className="relative py-24 bg-slate-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10">
              <img
                src={images.team}
                alt="Professional Team"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>
            
            {/* Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-xl shadow-blue-500/10 border border-slate-100">
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-slate-900 font-display">50+</div>
                  <div className="text-xs text-slate-500">Experts</div>
                </div>
                <div className="text-center border-x border-slate-100">
                  <Award className="w-6 h-6 text-cyan-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-slate-900 font-display">20+</div>
                  <div className="text-xs text-slate-500">Years</div>
                </div>
                <div className="text-center">
                  <Globe className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-slate-900 font-display">15+</div>
                  <div className="text-xs text-slate-500">Countries</div>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-blue-200 rounded-2xl" />
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
              <span className="text-blue-700 text-xs font-semibold uppercase tracking-wider">About Us</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 font-display leading-tight">
              Pioneering Digital
              <span className="block gradient-text">Transformation</span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              ANCARTA TECHNOLOGIES is a technology-driven software and digital transformation company. 
              We specialize in digital governance platforms, cloud-native systems, and enterprise modernization.
            </p>
            
            <p className="text-slate-500 mb-8 leading-relaxed">
              Founded with a vision to enable paperless, transparent, and citizen-centric digital ecosystems, 
              we have deep expertise in executing mission-critical government and public-sector programs.
            </p>

            {/* Expertise List */}
            <div className="space-y-3 mb-8">
              {expertise.slice(0, 4).map((item, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center mt-0.5 flex-shrink-0 group-hover:bg-blue-500 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-slate-700 group-hover:text-slate-900 transition-colors">{item}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-5 rounded-xl transition-all group"
            >
              Explore Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
