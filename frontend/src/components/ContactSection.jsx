import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { companyInfo } from '../data/mock';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Send Message Button Click Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // API endpoint - PHP script on Hostinger
      const API_URL = '/api/contact.php';
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Success - Show toast and clear form
        toast.success('Message Sent Successfully!', {
          description: 'We will get back to you within 24 hours.',
          icon: <CheckCircle className="w-5 h-5 text-emerald-500" />,
          duration: 5000,
        });
        
        // Clear form
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        // API returned error
        throw new Error(result.message || 'Failed to send message');
      }
      
    } catch (error) {
      console.error('Contact form error:', error);
      
      // Show error toast with mailto fallback
      toast.error('Could not send message', {
        description: 'Please try again or email us directly.',
        icon: <AlertCircle className="w-5 h-5 text-red-500" />,
        action: {
          label: 'Email Directly',
          onClick: () => {
            const mailtoLink = `mailto:${companyInfo.email}?subject=Website Inquiry from ${formData.name}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ACompany: ${formData.company}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
            window.location.href = mailtoLink;
          }
        },
        duration: 10000,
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
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-cyan-500/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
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
              onSubmit={handleSubmit}
              className="relative p-8 lg:p-10 rounded-3xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Company
                  </label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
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
                    placeholder="Tell us about your project or inquiry..."
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20 resize-none"
                  />
                </div>
                
                {/* Send Message Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold py-6 rounded-xl shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending Message...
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
                <a 
                  href={`mailto:${companyInfo.email}`} 
                  className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                >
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
