import React from 'react';
import ProductCard from '../components/products/ProductCard';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const Home = () => {
  const featuredProducts = [
    { id: 1, name: 'Potato', retailPrice: 32, wholesalePrice: 22, icon: '🥔', category: 'Vegetables', moq: 10, inStock: true },
    { id: 2, name: 'Red Onion', retailPrice: 40, wholesalePrice: 28, icon: '🧅', category: 'Vegetables', moq: 10, tagline: 'Daily mandi price', inStock: true },
    { id: 3, name: 'Tomato', retailPrice: 52, wholesalePrice: 34, icon: '🍅', category: 'Vegetables', moq: 5, tagline: 'Grade A', inStock: true },
    { id: 4, name: 'Spinach', retailPrice: 25, wholesalePrice: 15, icon: '🥬', category: 'Leafy Greens', moq: 2, inStock: true },
  ];

  const categories = [
    { name: 'Vegetables', icon: '🥦', color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Fruits', icon: '🍎', color: 'bg-rose-50 text-rose-600' },
    { name: 'Dairy', icon: '🥛', color: 'bg-blue-50 text-blue-600' },
    { name: 'Bakery', icon: '🥐', color: 'bg-amber-50 text-amber-600' },
    { name: 'Meat', icon: '🥩', color: 'bg-red-50 text-red-600' },
    { name: 'Sea Food', icon: '🐟', color: 'bg-cyan-50 text-cyan-600' },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-gradient-to-l from-emerald-50/50 to-transparent -z-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8 animate-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 w-fit">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-black text-emerald-600 uppercase tracking-wider">Fresh & Organic</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9]">
              Quality <span className="text-[#3d633d]">Produce</span> <br /> 
              Delivered <span className="italic font-serif font-light text-slate-400">Fast.</span>
            </h1>
            
            <p className="text-lg text-slate-500 max-w-lg font-medium leading-relaxed">
              Experience the finest selection of organic groceries sourced directly from local farms. Freshness guaranteed at your doorstep in under 30 minutes.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button size="lg" className="px-10">Shop Now</Button>
              </Link>
              <Button variant="secondary" size="lg">How it Works</Button>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" className="rounded-full" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black text-slate-900">10k+ Happy Customers</span>
                <span className="text-xs font-bold text-slate-400">Join our growing community</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block animate-in zoom-in duration-1000">
            <div className="relative z-10 scale-110">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000" 
                alt="Fresh Groceries" 
                className="rounded-[3rem] shadow-2xl shadow-emerald-200/50 rotate-3 hover:rotate-0 transition-transform duration-700"
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-10 -right-10 bg-white p-6 rounded-3xl shadow-xl animate-bounce duration-[3000ms] z-20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-2xl">🍓</div>
                <div className="flex flex-col">
                  <span className="text-sm font-black">Organic Berries</span>
                  <span className="text-xs font-bold text-emerald-500">In Stock</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl animate-bounce duration-[4000ms] z-20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-2xl">🥖</div>
                <div className="flex flex-col">
                  <span className="text-sm font-black">Fresh Bakery</span>
                  <span className="text-xs font-bold text-emerald-500">Hot Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-black text-slate-900">Shop by Category</h2>
            <div className="h-1.5 w-20 bg-emerald-500 rounded-full" />
          </div>
          <Button variant="ghost" className="font-bold">View All</Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat) => (
            <div key={cat.name} className="group cursor-pointer">
              <div className={`${cat.color} aspect-square rounded-[2.5rem] flex items-center justify-center text-5xl mb-4 group-hover:-translate-y-2 transition-transform duration-300 shadow-sm group-hover:shadow-xl`}>
                {cat.icon}
              </div>
              <h3 className="text-center font-black text-slate-700 group-hover:text-emerald-600 transition-colors">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-black text-slate-900">Weekly Highlights</h2>
            <div className="h-1.5 w-20 bg-emerald-500 rounded-full" />
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="w-10 h-10 p-0 rounded-full">←</Button>
            <Button variant="secondary" className="w-10 h-10 p-0 rounded-full">→</Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-24 border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Why Choose FreshLine?</h2>
            <p className="text-slate-500 font-medium">We deliver more than just groceries; we deliver peace of mind.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Farm Fresh', desc: 'Directly sourced from local farmers within 24 hours of harvest.', icon: '🚜' },
              { title: 'Super Fast', desc: 'Average delivery time of 30 minutes to your doorstep.', icon: '⚡' },
              { title: 'Eco Friendly', desc: '100% plastic-free packaging and electric delivery fleet.', icon: '🌱' },
              { title: 'Best Prices', desc: 'Fair prices for you and fair pay for our farming partners.', icon: '💰' },
            ].map((feature) => (
              <div key={feature.title} className="p-10 rounded-[2.5rem] bg-slate-50 hover:bg-emerald-50 transition-colors group">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <h2 className="text-4xl font-black text-slate-900">What Our Community Says</h2>
          <div className="h-1.5 w-20 bg-emerald-500 rounded-full" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Sarah Johnson', role: 'Home Cook', text: 'The quality of the vegetables is unmatched. It feels like I have a farmers market in my kitchen!', img: 'https://i.pravatar.cc/150?u=1' },
            { name: 'Michael Chen', role: 'Busy Professional', text: 'The 30-minute delivery is a lifesaver. FreshLine has completely changed how I shop for food.', img: 'https://i.pravatar.cc/150?u=2' },
            { name: 'Elena Rodriguez', role: 'Health Enthusiast', text: 'I love that everything is organic and the packaging is eco-friendly. Truly a guilt-free shopping experience.', img: 'https://i.pravatar.cc/150?u=3' },
          ].map((t) => (
            <div key={t.name} className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm relative">
              <div className="flex gap-1 text-amber-400 mb-4">
                {[1,2,3,4,5].map(i => <span key={i}>★</span>)}
              </div>
              <p className="text-slate-600 font-medium mb-8 leading-relaxed italic">"{t.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full border-2 border-emerald-100" />
                <div className="flex flex-col">
                  <span className="font-black text-slate-900">{t.name}</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* App Download */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-20 grid lg:grid-cols-2 gap-12 items-center overflow-hidden">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Freshness in Your <br /> <span className="text-emerald-500">Pocket.</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              Download the FreshLine app for exclusive deals, real-time tracking, and a seamless shopping experience. Available on iOS and Android.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white rounded-2xl flex items-center gap-3 hover:bg-slate-100 transition-colors">
                <div className="text-3xl">🍏</div>
                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Download on</span>
                  <span className="text-lg font-black text-slate-900">App Store</span>
                </div>
              </button>
              <button className="px-8 py-4 bg-white rounded-2xl flex items-center gap-3 hover:bg-slate-100 transition-colors">
                <div className="text-3xl">🤖</div>
                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Get it on</span>
                  <span className="text-lg font-black text-slate-900">Google Play</span>
                </div>
              </button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-emerald-500/10 rounded-full blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1000" 
              alt="Mobile App" 
              className="relative z-10 w-80 mx-auto rounded-[3rem] shadow-2xl rotate-6"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/20 rounded-full -ml-20 -mb-20 blur-3xl" />
          
          <div className="relative z-10 flex flex-col items-center text-center gap-8 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Get $20 Off Your First <br /> Organic Order
            </h2>
            <p className="text-emerald-50 text-lg font-medium">
              Join 50,000+ happy families getting fresh groceries delivered daily. Use code <span className="font-black text-white px-3 py-1 bg-white/20 rounded-lg ml-1">FRESH20</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-2xl outline-none font-bold text-slate-900 placeholder:text-slate-400"
              />
              <Button variant="secondary" size="lg" className="whitespace-nowrap px-8">Get Started</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
