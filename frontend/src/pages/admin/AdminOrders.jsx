import React from 'react';
import OrderTable from '../../components/admin/OrderTable';

const AdminOrders = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">All Orders</h1>
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <OrderTable orders={[]} />
      </div>
    </div>
  );
};

export default AdminOrders;
