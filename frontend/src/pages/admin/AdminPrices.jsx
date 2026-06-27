import React from 'react';
import PriceTable from '../../components/admin/PriceTable';

const AdminPrices = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">User Specific Pricing</h1>
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <PriceTable prices={[]} />
      </div>
    </div>
  );
};

export default AdminPrices;
