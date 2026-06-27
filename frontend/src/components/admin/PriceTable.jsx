import React from 'react';

const PriceTable = ({ prices }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
            <th className="py-3 px-6 text-left">Product</th>
            <th className="py-3 px-6 text-center">Base Price</th>
            <th className="py-3 px-6 text-center">User Specific Price</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {prices.map((price) => (
            <tr key={price.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="py-3 px-6 text-left">{price.productName}</td>
              <td className="py-3 px-6 text-center">${price.basePrice}</td>
              <td className="py-3 px-6 text-center">${price.userPrice}</td>
              <td className="py-3 px-6 text-center">
                <button className="text-blue-600 hover:text-blue-900">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PriceTable;
