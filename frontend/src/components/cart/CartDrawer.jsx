import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import CartItem from './CartItem';
import Button from '../ui/Button';

const CartDrawer = () => {
  const { cart, isDrawerOpen, toggleDrawer, updateQuantity, removeFromCart } = useCart();

  if (!isDrawerOpen) return null;

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="fixed inset-0 z-[150] overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
        onClick={toggleDrawer}
      />
      
      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-all animate-in slide-in-from-right duration-500 ease-out">
          {/* Header */}
          <div className="px-6 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Your Cart</h2>
            </div>
            <button 
              onClick={toggleDrawer} 
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center gap-6">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-5xl grayscale opacity-50">🛒</div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-black text-slate-800">Your cart is empty</h3>
                  <p className="text-slate-500 font-medium">Looks like you haven't added anything to your cart yet.</p>
                </div>
                <Button onClick={toggleDrawer} variant="outline" className="rounded-2xl">Start Shopping</Button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {cart.map((item) => (
                  <CartItem 
                    key={item.id} 
                    item={item} 
                    onUpdateQty={updateQuantity} 
                    onRemove={removeFromCart} 
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-slate-500 font-bold">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-500 font-bold">
                  <span>Shipping</span>
                  <span className="text-emerald-600">Free</span>
                </div>
                <div className="h-px bg-slate-200 my-2" />
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-slate-900">Total</span>
                  <span className="text-2xl font-black text-emerald-600">${total.toFixed(2)}</span>
                </div>
              </div>

              <Link 
                to="/checkout" 
                onClick={toggleDrawer}
                className="w-full"
              >
                <Button size="lg" className="w-full rounded-2xl py-4 text-lg">
                  Proceed to Checkout
                </Button>
              </Link>
              
              <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                Safe & Secure Checkout
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
