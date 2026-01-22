import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { companyInfo } from '../data/mock';
import { toast } from 'sonner';

const ContactSection = () => {
  // Form state for visitor's information
  const [formData, setFormData] = useState({
    name: '',
    email: '',      // Visitor's email address
    company: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ============================================
  // SEND MESSAGE BUTTON CLICK FUNCTION
  // Sends email to info@ancarta.co.in
  // ============================================
  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill all required fields');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      // Send data to PHP backend which emails to info@ancarta.co.in
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          // Visitor's information
          name: formData.name,
          email: formData.email,        // Visitor's email
          company: formData.company,
          phone: formData.phone,
          message: formData.message,
          // Recipient (your business email)
          to_email: 'info@ancarta.co.in'
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Success - Email sent to info@ancarta.co.in
        toast.success('Message Sent Successfully!', {
          description: 'Thank you for contacting us. We will respond within 24 hours.',
          icon: <CheckCircle className="w-5 h-5 text-emerald-500" />,
          duration: 6000,
        });
        
        // Clear form after successful submission
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          message: ''
        });
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
      
    } catch (error) {
      console.error('Send Message Error:', error);
      
      // Error - Show fallback option
      toast.error('Could not send message', {
        description: 'Please try again or contact us directly.',
        icon: <AlertCircle className="w-5 h-5 text-red-500" />,
        action: {
          label: 'Email Us',
          onClick: () => {
            // Fallback: Open email client
            const subject = encodeURIComponent(`Website Inquiry from ${formData.name}`);
            const body = encodeURIComponent(
              `Name: ${formData.name}\n` +
              `Email: ${formData.email}\n` +
              `Company: ${formData.company}\n` +
              `Phone: ${formData.phone}\n\n` +
              `Message:\n${formData.message}`
            );
            window.location.href = `mailto:info@ancarta.co.in?subject=${subject}&body=${body}`;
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
                href="mailto:info@ancarta.co.in"
                className="flex items-center gap-4 group hover:bg-slate-800/50 p-3 rounded-xl transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Email</div>
                  <span className="text-white group-hover:text-cyan-400 transition-colors">
                    info@ancarta.co.in
                  </span>
                </div>
              </a>
              <a 
                href="tel:+918755910457"
                className="flex items-center gap-4 group hover:bg-slate-800/50 p-3 rounded-xl transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <Phone className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Phone</div>
                  <span className="text-white group-hover:text-cyan-400 transition-colors">
                    +91 8755910457
                  </span>
                </div>
              </a>
              <div className="flex items-center gap-4 p-3">
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Address</div>
                  <span className="text-white">Lucknow, Uttar Pradesh</span>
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
              onSubmit={handleSendMessage}
              className="relative p-8 lg:p-10 rounded-3xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Send us a Message</h3>
              <p className="text-slate-400 text-sm mb-6">Fill the form below and we'll get back to you.</p>
              
              <div className="space-y-5">
                {/* Full Name */}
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
                    placeholder="Enter your full name"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>

                {/* Email Address - Visitor's email */}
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
                    placeholder="Enter your email address"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                  <p className="text-xs text-slate-500 mt-1">We'll use this email to respond to you</p>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Company / Organization
                  </label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your company name"
                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
                  />
                </div>

                {/* Message */}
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
                  onClick={handleSendMessage}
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

              {/* Direct Contact Note */}
              <div className="mt-6 pt-6 border-t border-slate-700/50 text-center">
                <p className="text-sm text-slate-500">
                  Or reach us directly at{' '}
                  <a 
                    href="mailto:info@ancarta.co.in" 
                    className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                  >
                    info@ancarta.co.in
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
