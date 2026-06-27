import React from 'react';
import Button from '../components/ui/Button';

const About = () => {
  const stats = [
    { label: 'Farmers Partnered', value: '500+' },
    { label: 'Products Delivered', value: '1M+' },
    { label: 'Happy Families', value: '50k+' },
    { label: 'Cities Covered', value: '25+' },
  ];

  return (
    <div className="pt-28 pb-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 md:px-6 mb-20">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 w-fit">
            <span className="text-sm font-black text-emerald-600 uppercase tracking-widest">Our Story</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
            Bringing the Farm to Your <span className="text-emerald-600">Doorstep.</span>
          </h1>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Founded in 2026, FreshLine was born out of a simple idea: everyone deserves access to fresh, organic, and locally-sourced produce without the hassle of a supermarket trip.
          </p>
        </div>
      </section>

      {/* Image & Mission */}
      <section className="container mx-auto px-4 md:px-6 mb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000" 
              alt="Farm" 
              className="rounded-[3rem] shadow-2xl shadow-slate-200"
            />
            <div className="absolute -bottom-10 -right-10 bg-emerald-600 p-8 rounded-[2rem] text-white shadow-xl hidden md:block">
              <p className="text-4xl font-black mb-1">100%</p>
              <p className="font-bold opacity-80 uppercase tracking-widest text-xs">Organic Guarantee</p>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-black text-slate-900">Our Mission</h2>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              We believe in sustainable farming and supporting local communities. By partnering directly with farmers, we eliminate the middleman, ensuring higher quality for you and fairer prices for them.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-3xl font-black text-emerald-600 mb-1">{stat.value}</p>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">What We Stand For</h2>
          <p className="text-slate-400 font-medium max-w-xl mx-auto">Our core values guide everything we do, from farm selection to delivery.</p>
        </div>
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-3 gap-8">
          {[
            { title: 'Pure Quality', desc: 'Every product is hand-checked for freshness and quality before it leaves the farm.', icon: '🌟' },
            { title: 'Zero Waste', desc: 'Our packaging is 100% biodegradable, and we use smart routing to reduce carbon footprint.', icon: '♻️' },
            { title: 'Community First', desc: 'We invest 5% of our profits back into local farming infrastructure and education.', icon: '🤝' },
          ].map((value) => (
            <div key={value.title} className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-4xl mb-6">{value.icon}</div>
              <h3 className="text-2xl font-black mb-4">{value.title}</h3>
              <p className="text-slate-400 font-medium leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
