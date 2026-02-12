import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DateSelector from './components/DateSelector';
import StaffFilter from './components/StaffFilter';
import AgendaTimeline from './components/AgendaTimeline';
import FloatingActionButton from './components/FloatingActionButton';
import NewAppointmentModal from './components/NewAppointmentModal';
import ServiceConfiguration from './components/ServiceConfiguration';
import StaffConfiguration from './components/StaffConfiguration';
import { mockData } from './data/mock_data';
import { GoogleLogin } from '@react-oauth/google';

const initialServices = [
  { name: 'Corte de pelo', duration: 45 },
  { name: 'Manicura', duration: 60 },
  { name: 'Pedicura', duration: 75 },
  { name: 'Tinte', duration: 120 },
];

function App() {
  const [services, setServices] = useState(initialServices);
  const [stylists, setStylists] = useState(mockData.stylists);

  const handleAddService = (newService) => {
    setServices([...services, newService]);
  };

  const handleAddStylist = (newStylist) => {
    setStylists([...stylists, newStylist]);
  };

  return (
    <Router>
      <div className="flex flex-col h-screen bg-gray-50 text-gray-900 front-inter">
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-800">Agenda Peluquería</h1>
            <nav>
              <Link to="/" className="px-4 py-2 text-gray-600 hover:text-gray-900">Agenda</Link>
              <Link to="/services" className="px-4 py-2 text-gray-600 hover:text-gray-900">Services</Link>
              <Link to="/staff" className="px-4 py-2 text-gray-600 hover:text-gray-900">Stylists</Link>
            </nav>
            <GoogleLogin
              onSuccess={credentialResponse => {
                console.log("Login exitoso:", credentialResponse);
              }}
              onError={() => {
                console.log('Login fallido');
              }}
            />
          </div>
        </header>

        <Routes>
          <Route path="/" element={<AgendaView services={services} stylists={stylists} />} />
          <Route path="/services" element={<ServiceConfiguration services={services} onAddService={handleAddService} />} />
          <Route path="/staff" element={<StaffConfiguration stylists={stylists} onAddStylist={handleAddStylist} />} />
        </Routes>
      </div>
    </Router>
  );
}

const AgendaView = ({ services, stylists }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedStylistId, setSelectedStylistId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [appointments, setAppointments] = useState(mockData.appointments);

  const filteredAppointments = selectedStylistId
    ? appointments.filter(app => app.stylist_id === selectedStylistId)
    : appointments;

  const handleNewAppointment = () => {
    setSelectedAppointment(null);
    setIsModalOpen(true);
  };

  const handleAppointmentClick = (appointment) => {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

  const handleSaveAppointment = (appointmentData) => {
    if (appointmentData.id) {
      // Update existing appointment
      setAppointments(appointments.map(app => (app.id === appointmentData.id ? appointmentData : app)));
    } else {
      // Create new appointment
      const newId = Math.max(...appointments.map(a => a.id)) + 1;
      setAppointments([...appointments, { ...appointmentData, id: newId }]);
    }
  };

  const handleDeleteAppointment = (appointmentId) => {
    setAppointments(appointments.filter(app => app.id !== appointmentId));
  };

  return (
    <>
      <DateSelector selectedDate={selectedDate} onSelectDate={setSelectedDate} />
      <StaffFilter 
        stylists={stylists}
        selectedStylistId={selectedStylistId}
        onSelectStylist={setSelectedStylistId}
      />
      <main className="flex-1 overflow-y-auto relative">
        <AgendaTimeline 
          appointments={filteredAppointments} 
          onAppointmentClick={handleAppointmentClick}
        />
        <FloatingActionButton onClick={handleNewAppointment} />
        <NewAppointmentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveAppointment}
          onDelete={handleDeleteAppointment}
          services={services} 
          stylists={stylists}
          appointment={selectedAppointment}
        />
      </main>
    </>
  );
};

export default App;
