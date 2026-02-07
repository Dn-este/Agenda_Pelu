import React from 'react';
import AppointmentCard from './AppointmentCard';

const AgendaTimeline = ({ appointments, onAppointmentClick }) => {
  // Generate time slots from 9:00 to 20:00
  const timeSlots = [];
  for (let i = 9; i <= 20; i++) {
    timeSlots.push(`${i}:00`);
    timeSlots.push(`${i}:30`);
  }

  // Simplified view: Just list appointments for now, ordered by time
  // In a real app, we might map them to slots or overlapping positions
  // But for "Day View" with vertical scroll, a sorted list is a good start
  // mixed with time markers if empty.

  // Let's create a visual timeline where we section by hour
  const hours = Array.from({ length: 12 }, (_, i) => i + 9); // 9 to 20

  const getAppointmentsForHour = (hour) => {
    return appointments.filter(app => {
      const startHour = parseInt(app.start_time.split(':')[0]);
      return startHour === hour;
    });
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-2 bg-gray-50 pb-20"> {/* pb-20 for FAB space */}
      {hours.map((hour) => {
        const appointmentsInHour = getAppointmentsForHour(hour);
        const timeLabel = `${hour}:00`;

        return (
          <div key={hour} className="flex mb-4">
            <div className="w-14 flex-shrink-0 text-right pr-3 pt-1">
              <span className="text-xs font-semibold text-gray-400">{timeLabel}</span>
            </div>
            <div className="flex-1 pt-1 border-t border-gray-200">
              {appointmentsInHour.length > 0 ? (
                <div className="mt-2">
                  {appointmentsInHour.map((app) => (
                    <AppointmentCard
                      key={app.id}
                      appointment={app}
                      onClick={() => onAppointmentClick(app)}
                    />
                  ))}
                </div>
              ) : (
                <div className="h-8"></div> // Empty slot spacer
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AgendaTimeline;
