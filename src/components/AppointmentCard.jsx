import React from 'react';

const AppointmentCard = ({ appointment, onClick }) => {
  const { client_name, service_type, start_time, end_time, color_hex } = appointment;

  return (
    <div
      onClick={onClick}
      className="relative p-4 mb-3 bg-white rounded-xl shadow-sm border-l-4 hover:shadow-md transition-shadow cursor-pointer active:scale-[0.98] transition-transform"
      style={{ borderLeftColor: color_hex }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{client_name}</h3>
          <p className="text-sm text-gray-500 font-medium">{service_type}</p>
        </div>
        <div className="text-right">
          <span className="block text-sm font-bold text-gray-700">
            {start_time}
          </span>
          <span className="block text-xs text-gray-400">
            {end_time}
          </span>
        </div>
      </div>
      <div className="absolute top-4 right-4 w-2 h-2 rounded-full" style={{ backgroundColor: color_hex }}></div>
    </div>
  );
};

export default AppointmentCard;
