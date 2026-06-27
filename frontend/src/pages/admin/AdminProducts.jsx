import React from 'react';
import ProductForm from '../../components/admin/ProductForm';

const AdminProducts = () => {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Add Product</button>
      </div>
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <p className="text-gray-500">Product list will appear here.</p>
      </div>
    </div>
  );
};

export default AdminProducts;
