import React, { useState } from 'react';

const ServiceConfiguration = ({ services, onAddService }) => {
  const [serviceName, setServiceName] = useState('');
  const [duration, setDuration] = useState(30);

  const handleAddService = (e) => {
    e.preventDefault();
    if (!serviceName || !duration) {
      alert('Please enter a service name and duration.');
      return;
    }
    onAddService({ name: serviceName, duration: parseInt(duration, 10) });
    setServiceName('');
    setDuration(30);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Service Configuration</h2>

      <form onSubmit={handleAddService} className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Add New Service</h3>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            placeholder="Service Name"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Duration (in minutes)"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Add Service
          </button>
        </div>
      </form>

      <div>
        <h3 className="text-lg font-semibold mb-2">Existing Services</h3>
        <ul>
          {services.map((service, index) => (
            <li key={index} className="flex justify-between items-center p-2 border-b">
              <span>{service.name}</span>
              <span>{service.duration} minutes</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceConfiguration;
