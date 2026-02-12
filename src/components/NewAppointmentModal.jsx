import React, { useState, useEffect } from 'react';

const NewAppointmentModal = ({ isOpen, onClose, onSave, onDelete, services, stylists, appointment }) => {
  const [customerName, setCustomerName] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [stylistId, setStylistId] = useState('');
  const [timeSlots, setTimeSlots] = useState([]);

  useEffect(() => {
    if (appointment) {
      setCustomerName(appointment.client_name || '');
      setService(appointment.service.name || '');
      setDate(appointment.date || '');
      setTime(appointment.start_time || '');
      setStylistId(appointment.stylist_id || '');
    } else {
      // Reset form when there is no appointment (for new appointments)
      setCustomerName('');
      setService('');
      setDate('');
      setTime('');
      setStylistId('');
    }
  }, [appointment]);

  useEffect(() => {
    if (service) {
      const selectedService = services.find(s => s.name === service);
      if (selectedService) {
        const duration = selectedService.duration;
        const slots = [];
        for (let h = 9; h <= 20; h++) {
          for (let m = 0; m < 60; m += duration) {
            const hour = h.toString().padStart(2, '0');
            const minute = m.toString().padStart(2, '0');
            slots.push(`${hour}:${minute}`);
          }
        }
        setTimeSlots(slots);
      }
    } else {
      setTimeSlots([]);
    }
  }, [service, services]);

  const handleSave = () => {
    if (!customerName || !service || !date || !time || !stylistId) {
      alert('Por favor complete todos los campos.');
      return;
    }
    const selectedStylist = stylists.find(s => s.id === parseInt(stylistId, 10));
    const appointmentData = {
      ...(appointment || {}),
      client_name: customerName,
      service: { name: service }, // Assuming service object structure
      date,
      start_time: time,
      stylist_id: selectedStylist.id,
      staff: selectedStylist
    };
    onSave(appointmentData);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      onDelete(appointment.id);
      onClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">{appointment ? 'Edit Appointment' : 'New Appointment'}</h2>
        <form>
          {/* Form fields... */}
          <div className="mb-4">
            <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">Nombre del Cliente</label>
            <input type="text" id="customerName" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div className="mb-4">
            <label htmlFor="service" className="block text-sm font-medium text-gray-700">Servicio</label>
            <select id="service" value={service} onChange={(e) => setService(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <option value="">Seleccione un servicio</option>
              {services.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Fecha</label>
              <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700">Hora</label>
              <select id="time" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" disabled={!service}>
                <option value="">Seleccione una hora</option>
                {timeSlots.map(slot => <option key={slot} value={slot}>{slot}</option>)}
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="staff" className="block text-sm font-medium text-gray-700">Estilista</label>
            <select id="staff" value={stylistId} onChange={(e) => setStylistId(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <option value="">Seleccione un estilista</option>
              {stylists.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="flex justify-between items-center">
            <div>
              {appointment && (
                <button type="button" onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
                  Delete
                </button>
              )}
            </div>
            <div className="flex justify-end space-x-4">
              <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
                Cancelar
              </button>
              <button type="button" onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Guardar Cita
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewAppointmentModal;
