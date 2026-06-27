import React, { useState } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useToast } from '../hooks/useToast';

const Contact = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Message sent! We will get back to you soon.', 'success');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    { icon: '📍', title: 'Visit Us', detail: '123 Fresh Lane, Organic Valley, CA 90210' },
    { icon: '📞', title: 'Call Us', detail: '+1 (555) 000-0000' },
    { icon: '📧', title: 'Email Us', detail: 'hello@freshline.com' },
    { icon: '⏰', title: 'Work Hours', detail: 'Mon - Sun: 8:00 AM - 9:00 PM' },
  ];

  return (
    <div className="pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 w-fit">
            <span className="text-sm font-black text-emerald-600 uppercase tracking-widest">Get in Touch</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
            We're Here to <span className="text-emerald-600">Help.</span>
          </h1>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Have questions about your order or want to partner with us? Reach out and our team will get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            {contactInfo.map((info) => (
              <div key={info.title} className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm flex items-start gap-5">
                <div className="text-3xl bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center">
                  {info.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-black text-slate-800">{info.title}</span>
                  <span className="text-slate-500 font-medium">{info.detail}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <Input 
                    label="Full Name" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <Input 
                    label="Email Address" 
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <Input 
                  label="Subject" 
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Message</label>
                  <textarea 
                    className="w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50/50 hover:border-slate-300 min-h-[150px] font-medium"
                    placeholder="Your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full md:w-fit px-12 rounded-2xl">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
