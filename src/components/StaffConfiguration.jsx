import React, { useState } from 'react';

const StaffConfiguration = ({ stylists, onAddStylist }) => {
  const [stylistName, setStylistName] = useState('');

  const handleAddStylist = (e) => {
    e.preventDefault();
    if (!stylistName) {
      alert('Please enter a stylist name.');
      return;
    }
    // Assuming the new stylist has a unique ID generated somehow
    const newStylist = { id: stylists.length + 1, name: stylistName };
    onAddStylist(newStylist);
    setStylistName('');
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Stylist Configuration</h2>

      <form onSubmit={handleAddStylist} className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Add New Stylist</h3>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            value={stylistName}
            onChange={(e) => setStylistName(e.target.value)}
            placeholder="Stylist Name"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Add Stylist
          </button>
        </div>
      </form>

      <div>
        <h3 className="text-lg font-semibold mb-2">Existing Stylists</h3>
        <ul>
          {stylists.map((stylist) => (
            <li key={stylist.id} className="flex justify-between items-center p-2 border-b">
              <span>{stylist.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default StaffConfiguration;
