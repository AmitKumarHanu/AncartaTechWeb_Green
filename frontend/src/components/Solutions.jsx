import React from 'react';
import { Smartphone, Monitor, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { images } from '../data/mock';

const Solutions = () => {
  return (
    <section id="solutions" className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider">Our Solutions</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Digital Ecosystem</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            From mobile applications to enterprise admin panels, we deliver end-to-end solutions.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mobile App Solution */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative bg-slate-800/50 rounded-3xl p-8 border border-slate-700/50 hover:border-cyan-500/30 transition-colors">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <Smartphone className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3 font-display">Mobile Applications</h3>
                  <p className="text-slate-400 mb-6">
                    Native iOS and Android apps with intuitive interfaces, real-time sync, and offline capabilities.
                  </p>
                  <ul className="space-y-2 mb-6">
                    {['Citizen Portals', 'Field Operations', 'Document Scanning', 'Push Notifications'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-cyan-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Mobile Mockup */}
              <div className="mt-6 flex justify-center">
                <div className="relative">
                  <div className="bg-slate-900 rounded-[2rem] p-2 shadow-2xl">
                    <img
                      src={images.mobileApp}
                      alt="Mobile App"
                      className="w-48 h-auto rounded-[1.5rem]"
                    />
                  </div>
                  <div className="absolute -right-4 -bottom-4 bg-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    iOS & Android
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Panel Solution */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative bg-slate-800/50 rounded-3xl p-8 border border-slate-700/50 hover:border-blue-500/30 transition-colors">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <Monitor className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3 font-display">Admin Panel</h3>
                  <p className="text-slate-400 mb-6">
                    Comprehensive web-based dashboards for complete system control and analytics.
                  </p>
                  <ul className="space-y-2 mb-6">
                    {['Real-time Analytics', 'User Management', 'Workflow Automation', 'Report Generation'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Dashboard Mockup */}
              <div className="mt-6">
                <div className="bg-slate-900 rounded-xl p-2 shadow-2xl">
                  <div className="flex items-center gap-1.5 px-2 py-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  </div>
                  <img
                    src={images.adminDashboard}
                    alt="Admin Dashboard"
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gradient text-white font-semibold px-8 py-6 text-lg rounded-xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all group"
          >
            Discuss Your Project
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
