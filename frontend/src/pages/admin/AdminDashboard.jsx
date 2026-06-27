import React from 'react';
import StatsCard from '../../components/admin/StatsCard';

const AdminDashboard = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Sales" value="$12,345" icon="💰" color="green" />
        <StatsCard title="Total Orders" value="156" icon="📦" color="blue" />
        <StatsCard title="Total Customers" value="89" icon="👥" color="yellow" />
        <StatsCard title="Total Products" value="45" icon="🍎" color="red" />
      </div>
    </div>
  );
};

export default AdminDashboard;
