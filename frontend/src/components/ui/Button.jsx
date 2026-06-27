import React from 'react';

const Button = ({ children, onClick, className = '', variant = 'primary', size = 'md', isLoading = false, ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-full font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';
  
  const variants = {
    primary: 'bg-[#3d633d] text-white hover:bg-[#2d4a2d] focus:ring-[#3d633d]',
    secondary: 'bg-white text-[#3d633d] border border-[#3d633d] hover:bg-slate-50 focus:ring-[#3d633d]',
    outline: 'bg-transparent text-[#3d633d] border-2 border-[#3d633d] hover:bg-emerald-50 focus:ring-[#3d633d]',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-100',
    danger: 'bg-rose-500 text-white hover:bg-rose-600 focus:ring-rose-500',
    toggle: 'bg-[#3d633d] text-white hover:bg-[#2d4a2d]',
    toggleInactive: 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-10 py-3.5 text-lg',
  };

  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </>
      ) : children}
    </button>
  );
};

export default Button;
