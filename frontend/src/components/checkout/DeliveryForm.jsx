import React from 'react';

const DeliveryForm = ({ formData, onChange }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-4">Delivery Information</h2>
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="First Name"
          className="p-2 border rounded"
          value={formData.firstName}
          onChange={(e) => onChange('firstName', e.target.value)}
        />
        <input
          type="text"
          placeholder="Last Name"
          className="p-2 border rounded"
          value={formData.lastName}
          onChange={(e) => onChange('lastName', e.target.value)}
        />
      </div>
      <input
        type="text"
        placeholder="Address"
        className="w-full p-2 border rounded"
        value={formData.address}
        onChange={(e) => onChange('address', e.target.value)}
      />
      <div className="grid grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="City"
          className="p-2 border rounded"
          value={formData.city}
          onChange={(e) => onChange('city', e.target.value)}
        />
        <input
          type="text"
          placeholder="State"
          className="p-2 border rounded"
          value={formData.state}
          onChange={(e) => onChange('state', e.target.value)}
        />
        <input
          type="text"
          placeholder="ZIP Code"
          className="p-2 border rounded"
          value={formData.zip}
          onChange={(e) => onChange('zip', e.target.value)}
        />
      </div>
    </div>
  );
};

export default DeliveryForm;
