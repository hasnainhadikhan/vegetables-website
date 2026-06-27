import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const OrderConfirmation = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center pt-28 pb-20 px-4">
      <div className="max-w-2xl w-full text-center flex flex-col items-center gap-10">
        {/* Success Icon Animation */}
        <div className="relative">
          <div className="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center animate-in zoom-in duration-500">
            <svg className="w-16 h-16 text-emerald-600 animate-in slide-in-from-bottom-4 duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-2xl animate-bounce">🎉</div>
          <div className="absolute -bottom-2 -left-6 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl animate-pulse">🚚</div>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight">Order Confirmed!</h1>
          <p className="text-xl text-slate-500 font-medium max-w-lg mx-auto leading-relaxed">
            Thank you for choosing FreshLine. Your groceries are being hand-picked from the farm and will be at your door shortly.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="w-full bg-white rounded-[3rem] p-8 md:p-12 border border-slate-100 shadow-2xl shadow-slate-200/50 flex flex-col gap-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Order Number', value: '#FL-82931' },
              { label: 'Est. Delivery', value: '25-30 Mins' },
              { label: 'Payment', value: 'Paid Online' },
              { label: 'Items', value: '8 Products' },
            ].map((detail) => (
              <div key={detail.label} className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{detail.label}</span>
                <span className="text-sm font-black text-slate-800">{detail.value}</span>
              </div>
            ))}
          </div>

          <div className="h-px bg-slate-100" />

          <div className="flex flex-col gap-4">
            <p className="text-sm font-bold text-slate-500">
              We've sent a detailed invoice and tracking link to your email.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="px-10 rounded-2xl">Track Order</Button>
              </Link>
              <Link to="/">
                <Button variant="secondary" size="lg" className="px-10 rounded-2xl">Back to Home</Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Support CTA */}
        <p className="text-sm font-bold text-slate-400">
          Need help? <Link to="/contact" className="text-emerald-600 hover:underline">Contact our 24/7 support team</Link>
        </p>
      </div>
    </div>
  );
};

export default OrderConfirmation;
