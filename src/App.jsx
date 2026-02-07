import React, { useState } from 'react';
import DateSelector from './components/DateSelector';
import StaffFilter from './components/StaffFilter';
import AgendaTimeline from './components/AgendaTimeline';
import FloatingActionButton from './components/FloatingActionButton';
import { mockData } from './data/mock_data';
import { GoogleLogin } from '@react-oauth/google';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedStylistId, setSelectedStylistId] = useState(null);

  // Filter appointments based on selected stylist
  const filteredAppointments = selectedStylistId
    ? mockData.appointments.filter(app => app.stylist_id === selectedStylistId)
    : mockData.appointments;

  const handleNewAppointment = () => {
    alert('Abrir modal de nueva cita');
  };

  const handleAppointmentClick = (appointment) => {
    alert(`Editar cita de ${appointment.client_name}`);
  };

  return (
    
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900 front-inter">
      {/* Header */}
      <header className="bg-white shadow-sm z-10">
        <div className="px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">Agenda Peluquería</h1>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        <header className="p-4 border-b flex justify-between items-center bg-white">
  <h1 className="text-xl font-bold text-gray-800">Agenda Pelu</h1>
  <GoogleLogin
    onSuccess={credentialResponse => {
      console.log("Login exitoso:", credentialResponse);
    }}
    onError={() => {
      console.log('Login fallido');
    }}
  />
</header>
        {/* Date Selector */}
        <DateSelector 
          selectedDate={selectedDate} 
          onSelectDate={setSelectedDate} 
        />

        {/* Staff Filter */}
        <StaffFilter 
          stylists={mockData.stylists}
          selectedStylistId={selectedStylistId}
          onSelectStylist={setSelectedStylistId}
        />
      </header>

      {/* Main Content: Agenda Timeline */}
      <main className="flex-1 overflow-hidden relative">
        <AgendaTimeline 
          appointments={filteredAppointments} 
          onAppointmentClick={handleAppointmentClick}
        />
        
        {/* Floating Action Button */}
        <FloatingActionButton onClick={handleNewAppointment} />
      </main>
    </div>
  );
}

export default App;
