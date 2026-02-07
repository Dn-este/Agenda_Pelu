import React from 'react';

const DateSelector = ({ selectedDate, onSelectDate }) => {
  const days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  const formatDate = (date) => {
    const day = date.getDate();
    const dayName = date.toLocaleDateString('es-ES', { weekday: 'short' });
    return { day, dayName: dayName.toUpperCase() };
  };

  return (
    <div className="flex overflow-x-auto py-4 px-2 space-x-2 bg-white shadow-sm no-scrollbar">
      {days.map((date, index) => {
        const { day, dayName } = formatDate(date);
        const isSelected = selectedDate.toDateString() === date.toDateString();

        return (
          <button
            key={index}
            onClick={() => onSelectDate(date)}
            className={`flex flex-col items-center justify-center min-w-[60px] h-[70px] rounded-2xl transition-all duration-200 ${
              isSelected
                ? 'bg-blue-600 text-white shadow-md transform scale-105'
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            <span className="text-xs font-medium">{dayName}</span>
            <span className="text-xl font-bold">{day}</span>
          </button>
        );
      })}
    </div>
  );
};

export default DateSelector;
