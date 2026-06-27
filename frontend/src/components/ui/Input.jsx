import React from 'react';

const Input = ({ label, type = 'text', value, onChange, placeholder, className = '', error, icon, ...props }) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-sm font-semibold text-slate-700 ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full rounded-xl border bg-white py-2.5 px-4 outline-none transition-all duration-200
            placeholder:text-slate-400
            ${icon ? 'pl-11' : 'pl-4'}
            ${error 
              ? 'border-rose-300 focus:border-rose-500 focus:ring-4 focus:ring-rose-50/50' 
              : 'border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50/50 hover:border-slate-300'
            }
          `}
          {...props}
        />
      </div>
      {error && <p className="text-xs font-medium text-rose-500 ml-1">{error}</p>}
    </div>
  );
};

export default Input;
