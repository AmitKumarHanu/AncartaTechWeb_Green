import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { companyInfo } from '../data/mock';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Send Message to info@ancarta.co.in
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: formData.message
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Message sent successfully!', {
          description: 'We will get back to you within 24 hours.',
          icon: <CheckCircle className="w-5 h-5 text-emerald-500" />,
        });
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast.error('Could not send message', {
        description: 'Please email us directly at info@ancarta.co.in',
        icon: <AlertCircle className="w-5 h-5 text-red-500" />,
        action: {
          label: 'Email Us',
          onClick: () => {
            const mailto = `mailto:info@ancarta.co.in?subject=Website Inquiry from ${formData.name}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0ACompany: ${formData.company}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
            window.location.href = mailto;
          }
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-zinc-950 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
              <span className="text-amber-500 text-xs font-semibold uppercase tracking-wider">Contact Us</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-display leading-tight">
              Let's Start Your
              <span className="block gradient-text">Digital Journey</span>
            </h2>
            
            <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
              Ready to transform your organization? Get in touch with our experts 
              and discover how we can help you achieve your goals.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <a href="mailto:info@ancarta.co.in" className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-zinc-900/50 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                  <Mail className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">Email</div>
                  <span className="text-white group-hover:text-amber-400 transition-colors">info@ancarta.co.in</span>
                </div>
              </a>
              
              <a href="tel:+918755910457" className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-zinc-900/50 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                  <Phone className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">Phone</div>
                  <span className="text-white group-hover:text-amber-400 transition-colors">+91 8755910457</span>
                </div>
              </a>
              
              <div className="flex items-center gap-4 p-4">
                <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">Location</div>
                  <span className="text-white">Lucknow, Uttar Pradesh, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-3xl blur-2xl" />
            <form onSubmit={handleSubmit} className="relative p-8 lg:p-10 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-2 font-display">Send a Message</h3>
              <p className="text-zinc-500 text-sm mb-8">Fill out the form and we'll respond promptly.</p>
              
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Full Name <span className="text-amber-500">*</span></label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="bg-zinc-950/50 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-500 focus:ring-amber-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Email <span className="text-amber-500">*</span></label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="bg-zinc-950/50 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-500 focus:ring-amber-500/20"
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Phone</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 12345 67890"
                      className="bg-zinc-950/50 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-500 focus:ring-amber-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Company</label>
                    <Input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company name"
                      className="bg-zinc-950/50 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-500 focus:ring-amber-500/20"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Message <span className="text-amber-500">*</span></label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="bg-zinc-950/50 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-amber-500 focus:ring-amber-500/20 resize-none"
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-semibold py-6 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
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
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
