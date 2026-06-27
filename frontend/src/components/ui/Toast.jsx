import React, { useEffect } from 'react';

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const variants = {
    info: {
      bg: 'bg-white',
      border: 'border-blue-100',
      icon: 'text-blue-500',
      svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    success: {
      bg: 'bg-white',
      border: 'border-emerald-100',
      icon: 'text-emerald-500',
      svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    error: {
      bg: 'bg-white',
      border: 'border-rose-100',
      icon: 'text-rose-500',
      svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    warning: {
      bg: 'bg-white',
      border: 'border-amber-100',
      icon: 'text-amber-500',
      svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    }
  };

  const current = variants[type];

  return (
    <div className={`
      fixed top-6 right-6 z-[200] flex items-center gap-3 px-4 py-3 
      rounded-2xl border ${current.border} ${current.bg} shadow-2xl shadow-slate-200/50
      animate-in slide-in-from-right-8 fade-in duration-300
    `}>
      <div className={current.icon}>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {current.svg}
        </svg>
      </div>
      <span className="text-sm font-semibold text-slate-700">{message}</span>
      <button 
        onClick={onClose} 
        className="ml-2 p-1 rounded-lg text-slate-300 hover:text-slate-500 hover:bg-slate-100 transition-all"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-slate-100 w-full rounded-b-2xl overflow-hidden">
        <div className={`h-full ${current.icon.replace('text', 'bg')} animate-[shrink_4000ms_linear_forwards]`} />
      </div>
    </div>
  );
};

export default Toast;
