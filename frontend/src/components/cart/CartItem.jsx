import React from 'react';

const CartItem = ({ item, onUpdateQty, onRemove }) => {
  return (
    <div className="flex gap-4 group">
      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0">
        <img 
          src={item.image || 'https://via.placeholder.com/150'} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      <div className="flex flex-col flex-1 gap-1">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-slate-800 line-clamp-1">{item.name}</h3>
          <button 
            onClick={() => onRemove(item.id)} 
            className="text-slate-300 hover:text-rose-500 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
        <p className="text-sm font-black text-emerald-600">${item.price.toFixed(2)}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-100">
            <button 
              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm text-slate-600 transition-all font-black disabled:opacity-30"
              disabled={item.quantity <= 1}
            >
              -
            </button>
            <span className="w-10 text-center text-sm font-black text-slate-700">{item.quantity}</span>
            <button 
              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm text-slate-600 transition-all font-black"
            >
              +
            </button>
          </div>
          <p className="font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
