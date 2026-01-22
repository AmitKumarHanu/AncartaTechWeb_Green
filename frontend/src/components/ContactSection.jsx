import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { companyInfo } from '../data/mock';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';

// ============================================
// EMAILJS CONFIGURATION
// ============================================
// To set up EmailJS:
// 1. Go to https://www.emailjs.com/ and create free account
// 2. Add Email Service (Gmail, Outlook, or Custom SMTP)
// 3. Create Email Template with these variables: {{from_name}}, {{from_email}}, {{company}}, {{message}}
// 4. Get your Service ID, Template ID, and Public Key
// 5. Replace the values below:

const EMAILJS_CONFIG = {
  SERVICE_ID: 'YOUR_SERVICE_ID',      // e.g., 'service_abc123'
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID',    // e.g., 'template_xyz789'
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY',      // e.g., 'AbCdEfGhIjKlMnOp'
};

const ContactSection = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Check if EmailJS is configured
    if (EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID') {
      // Fallback to mailto if EmailJS not configured
      const mailtoLink = `mailto:${companyInfo.email}?subject=Website Inquiry from ${formData.from_name}&body=Name: ${formData.from_name}%0D%0AEmail: ${formData.from_email}%0D%0ACompany: ${formData.company}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
      window.location.href = mailtoLink;
      toast.info('Opening your email client...', {
        description: 'EmailJS not configured. Using default email client.',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // Send email using EmailJS
      const result = await emailjs.sendForm(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        formRef.current,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      if (result.status === 200) {
        toast.success('Message sent successfully!', {
          description: 'We will get back to you within 24 hours.',
          icon: <CheckCircle className="w-5 h-5 text-green-500" />,
        });
        setFormData({ from_name: '', from_email: '', company: '', message: '' });
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      
      // Fallback to mailto
      const mailtoLink = `mailto:${companyInfo.email}?subject=Website Inquiry from ${formData.from_name}&body=Name: ${formData.from_name}%0D%0AEmail: ${formData.from_email}%0D%0ACompany: ${formData.company}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
      
      toast.error('Could not send automatically', {
        description: 'Click below to open your email client.',
        icon: <AlertCircle className="w-5 h-5 text-red-500" />,
        action: {
          label: 'Open Email',
          onClick: () => window.open(mailtoLink, '_self')
        },
        duration: 10000
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/10 to-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-teal-500/10 to-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
              Contact Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Let's Build Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
                Digital Future
              </span>
            </h2>
            <p className="text-lg text-slate-400 mb-10">
              Ready to transform your organization with secure, scalable, and intelligent 
              digital solutions? Get in touch with our experts today.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <a 
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-4 group hover:bg-slate-800/50 p-3 rounded-xl transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Email</div>
                  <span className="text-white group-hover:text-cyan-400 transition-colors">
                    {companyInfo.email}
                  </span>
                </div>
              </a>
              <a 
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-4 group hover:bg-slate-800/50 p-3 rounded-xl transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <Phone className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Phone</div>
                  <span className="text-white group-hover:text-cyan-400 transition-colors">
                    {companyInfo.phone}
                  </span>
                </div>
              </a>
              <div className="flex items-center gap-4 p-3">
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Address</div>
                  <span className="text-white">{companyInfo.address}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all duration-300"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-3xl blur-xl" />
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="relative p-8 lg:p-10 rounded-3xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
              
              {/* Hidden field for recipient email (used in EmailJS template) */}
              <input type="hidden" name="to_email" value={companyInfo.email} />
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <Input
                    type="text"
                    name="from_name"
                    value={formData.from_name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <Input
                    type="email"
                    name="from_email"
                    value={formData.from_email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Company</label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company Name"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold py-6 rounded-xl shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <Send size={18} />
                    </span>
                  )}
                </Button>
              </div>

              {/* Direct Email Note */}
              <p className="mt-4 text-center text-sm text-slate-500">
                Or email us directly at{' '}
                <a href={`mailto:${companyInfo.email}`} className="text-cyan-400 hover:underline">
                  {companyInfo.email}
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
