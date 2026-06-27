import React from 'react';

const ProductForm = ({ product, onSubmit, onCancel }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Product Name</label>
        <input
          type="text"
          defaultValue={product?.name}
          className="mt-1 block w-full border rounded-md shadow-sm p-2"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Price</label>
        <input
          type="number"
          defaultValue={product?.price}
          className="mt-1 block w-full border rounded-md shadow-sm p-2"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Category</label>
        <select className="mt-1 block w-full border rounded-md shadow-sm p-2">
          <option>Vegetables</option>
          <option>Fruits</option>
          <option>Dairy</option>
        </select>
      </div>
      <div className="flex justify-end space-x-2">
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {product ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
