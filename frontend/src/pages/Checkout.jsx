import React, { useState } from 'react';
import DeliveryForm from '../components/checkout/DeliveryForm';
import PaymentOptions from '../components/checkout/PaymentOptions';
import OrderSummary from '../components/checkout/OrderSummary';
import { useCart } from '../hooks/useCart';
import Button from '../components/ui/Button';

const Checkout = () => {
  const { cart } = useCart();
  const [deliveryInfo, setDeliveryInfo] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');

  const handleDeliveryChange = (field, value) => {
    setDeliveryInfo(prev => ({ ...prev, [field]: value }));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="text-4xl font-black text-slate-900 mb-10 tracking-tight">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Delivery Info */}
            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-xl">📍</div>
                <h2 className="text-2xl font-black text-slate-800">Delivery Details</h2>
              </div>
              <DeliveryForm formData={deliveryInfo} onChange={handleDeliveryChange} />
            </div>

            {/* Payment Options */}
            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-xl">💳</div>
                <h2 className="text-2xl font-black text-slate-800">Payment Method</h2>
              </div>
              <PaymentOptions selectedOption={paymentMethod} onSelect={setPaymentMethod} />
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 flex flex-col gap-6">
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
                <h2 className="text-2xl font-black text-slate-800 mb-6">Order Summary</h2>
                <OrderSummary items={cart} total={total} />
                
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col gap-4">
                  <div className="flex justify-between items-center text-slate-500 font-bold">
                    <span>Shipping</span>
                    <span className="text-emerald-600">Free</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-500 font-bold">
                    <span>Tax</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xl font-black text-slate-900">Total</span>
                    <span className="text-3xl font-black text-emerald-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full mt-10 rounded-2xl py-5 text-xl font-black shadow-emerald-200">
                  Confirm & Pay
                </Button>
                
                <p className="text-center text-xs font-bold text-slate-400 mt-6 uppercase tracking-widest">
                  100% Satisfaction Guarantee
                </p>
              </div>

              {/* Trust Badge */}
              <div className="bg-emerald-50 rounded-3xl p-6 flex items-center gap-4 border border-emerald-100">
                <div className="text-3xl">🛡️</div>
                <div className="flex flex-col">
                  <span className="text-sm font-black text-emerald-900">Secure Payment</span>
                  <span className="text-xs font-bold text-emerald-600">Your data is encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
