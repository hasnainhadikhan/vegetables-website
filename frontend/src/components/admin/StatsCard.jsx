import React from 'react';

const StatsCard = ({ title, value, icon, color = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm flex items-center">
      <div className={`p-3 rounded-full ${colors[color]} text-white mr-4`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 uppercase">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default StatsCard;
