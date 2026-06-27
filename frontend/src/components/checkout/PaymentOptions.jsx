import React from 'react';

const PaymentOptions = ({ selectedOption, onSelect }) => {
  return (
    <div className="space-y-4 mt-8">
      <h2 className="text-xl font-bold mb-4">Payment Method</h2>
      <div className="space-y-2">
        <label className="flex items-center p-4 border rounded cursor-pointer hover:bg-gray-50">
          <input
            type="radio"
            name="payment"
            value="razorpay"
            checked={selectedOption === 'razorpay'}
            onChange={() => onSelect('razorpay')}
            className="mr-3"
          />
          <span>Online Payment (Razorpay)</span>
        </label>
        <label className="flex items-center p-4 border rounded cursor-pointer hover:bg-gray-50">
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={selectedOption === 'cod'}
            onChange={() => onSelect('cod')}
            className="mr-3"
          />
          <span>Cash on Delivery</span>
        </label>
      </div>
    </div>
  );
};

export default PaymentOptions;
