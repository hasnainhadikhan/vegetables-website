import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const { cartCount, toggleDrawer } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-[80] transition-all duration-300
      ${isScrolled ? 'bg-white/80 backdrop-blur-md py-3 shadow-sm border-b border-slate-100' : 'bg-transparent py-5'}
    `}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#3d633d] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-emerald-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <span className="text-2xl font-black bg-gradient-to-r from-[#3d633d] to-[#5a8a5a] bg-clip-text text-transparent">
            FreshLine
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path}
              className={`
                text-sm font-bold transition-colors
                ${location.pathname === link.path ? 'text-[#3d633d]' : 'text-slate-600 hover:text-[#3d633d]'}
              `}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleDrawer}
            className="relative p-2 text-slate-600 hover:text-[#3d633d] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-rose-500 text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <Link 
              to="/dashboard"
              className="w-10 h-10 rounded-full border-2 border-[#3d633d]/20 p-0.5 overflow-hidden hover:border-[#3d633d] transition-colors"
            >
              <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=3d633d&color=fff`} alt={user.name} className="w-full h-full rounded-full object-cover" />
            </Link>
          ) : (
            <Link 
              to="/login"
              className="bg-[#3d633d] text-white text-sm font-bold px-8 py-2.5 rounded-full hover:bg-[#2d4a2d] transition-all shadow-lg shadow-emerald-200 active:scale-[0.98]"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
