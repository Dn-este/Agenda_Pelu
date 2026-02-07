import React from 'react';

const StaffFilter = ({ stylists, selectedStylistId, onSelectStylist }) => {
  return (
    <div className="flex overflow-x-auto py-3 px-4 space-x-3 bg-white border-b border-gray-100 no-scrollbar">
      <button
        onClick={() => onSelectStylist(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
          selectedStylistId === null
            ? 'bg-gray-800 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        Todos
      </button>
      {stylists.map((stylist) => (
        <button
          key={stylist.id}
          onClick={() => onSelectStylist(stylist.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
            selectedStylistId === stylist.id
              ? 'bg-gray-800 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {stylist.name}
        </button>
      ))}
    </div>
  );
};

export default StaffFilter;
