import React from 'react';
import { CheckCircle } from 'lucide-react';
import { leadership, images } from '../data/mock';

const LeadershipSection = () => {
  return (
    <section id="leadership" className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10">
              <img
                src={images.code}
                alt="Leadership"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 via-transparent to-transparent" />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 p-6 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 shadow-xl shadow-cyan-500/30">
              <div className="text-center text-white">
                <div className="text-4xl font-bold">20+</div>
                <div className="text-sm opacity-80">Years Global<br />Experience</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
              Leadership
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {leadership.title.split('&')[0]} &
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
                {leadership.title.split('&')[1]}
              </span>
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              {leadership.description}
            </p>

            {/* Expertise Areas */}
            <div className="space-y-4 mb-8">
              {leadership.areas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/30 transition-colors group"
                >
                  <div className="mt-0.5">
                    <CheckCircle className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-slate-300 group-hover:text-white transition-colors">{area}</span>
                </div>
              ))}
            </div>

            <p className="text-slate-400 italic border-l-4 border-cyan-500/50 pl-4">
              {leadership.additionalInfo}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
