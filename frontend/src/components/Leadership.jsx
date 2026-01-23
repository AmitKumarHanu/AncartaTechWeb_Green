import React from 'react';
import { CheckCircle2, Quote } from 'lucide-react';
import { expertise, images, vision, mission } from '../data/mock';

const Leadership = () => {
  return (
    <section id="leadership" className="relative py-24 bg-zinc-900 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Leadership Experience */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={images.leadership}
                alt="Leadership"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/60 to-transparent" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex flex-col items-center justify-center shadow-2xl shadow-amber-500/30">
              <span className="text-white text-4xl font-bold font-display">20+</span>
              <span className="text-white/80 text-xs text-center">Years<br/>Experience</span>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
              <span className="text-amber-500 text-xs font-semibold uppercase tracking-wider">Leadership</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-display leading-tight">
              Experienced <span className="gradient-text">Leadership</span>
            </h2>
            
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              ANCARTA is led by a seasoned technology leader with over two decades of global experience 
              in digital transformation, cloud architecture, and enterprise solutions.
            </p>

            {/* Expertise */}
            <div className="space-y-3">
              {expertise.map((item, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-lg bg-amber-500/10 flex items-center justify-center mt-0.5 flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  </div>
                  <span className="text-zinc-300 group-hover:text-white transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
            <div className="relative p-8 lg:p-10 rounded-3xl bg-zinc-950/50 border border-zinc-800 hover:border-amber-500/30 transition-colors h-full">
              <Quote className="w-10 h-10 text-amber-500/30 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4 font-display">
                Our <span className="gradient-text">Vision</span>
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                {vision}
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
            <div className="relative p-8 lg:p-10 rounded-3xl bg-zinc-950/50 border border-zinc-800 hover:border-orange-500/30 transition-colors h-full">
              <Quote className="w-10 h-10 text-orange-500/30 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4 font-display">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Mission</span>
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                {mission}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
