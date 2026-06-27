import React from 'react';
import { Link } from 'react-router-dom';

const AdminSidebar = () => {
  return (
    <aside className="w-64 bg-gray-100 h-screen p-4">
      <nav className="space-y-2">
        <Link to="/admin" className="block p-2 hover:bg-gray-200 rounded">Dashboard</Link>
        <Link to="/admin/products" className="block p-2 hover:bg-gray-200 rounded">Products</Link>
        <Link to="/admin/orders" className="block p-2 hover:bg-gray-200 rounded">Orders</Link>
        <Link to="/admin/customers" className="block p-2 hover:bg-gray-200 rounded">Customers</Link>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
