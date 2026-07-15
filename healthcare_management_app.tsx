import React, { useState } from 'react';
import { Calendar, Clock, Phone, Video, Bell, Activity, Users, BarChart3, AlertCircle, Pill, Brain, Heart, FileText, Stethoscope, MapPin } from 'lucide-react';

const HealthcareApp = () => {
  const [activeModule, setActiveModule] = useState('patient');
  const [activeTab, setActiveTab] = useState('appointments');

  // Mock data
  const [appointments, setAppointments] = useState([
    { id: 1, doctor: 'Dr. Sarah Johnson', specialty: 'Cardiology', date: '2026-01-25', time: '10:00 AM', status: 'confirmed' },
    { id: 2, doctor: 'Dr. Michael Chen', specialty: 'General Medicine', date: '2026-01-26', time: '2:30 PM', status: 'pending' }
  ]);

  const [medications, setMedications] = useState([
    { id: 1, name: 'Aspirin', dosage: '100mg', frequency: 'Daily at 9:00 AM', taken: false },
    { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', taken: true }
  ]);

  const [queueData, setQueueData] = useState([
    { department: 'General Medicine', waiting: 12, avgWaitTime: '25 min' },
    { department: 'Cardiology', waiting: 5, avgWaitTime: '15 min' },
    { department: 'Pediatrics', waiting: 8, avgWaitTime: '20 min' }
  ]);

  const modules = [
    { id: 'patient', name: 'Patient', icon: Heart, color: 'bg-blue-500' },
    { id: 'doctor', name: 'Doctor', icon: Stethoscope, color: 'bg-green-500' },
    { id: 'rural', name: 'Rural Health', icon: MapPin, color: 'bg-orange-500' },
    { id: 'admin', name: 'Admin', icon: Users, color: 'bg-purple-500' }
  ];

  // Patient Module Components
  const PatientModule = () => {
    const tabs = [
      { id: 'appointments', name: 'Appointments', icon: Calendar },
      { id: 'medications', name: 'Medications', icon: Pill },
      { id: 'mental-health', name: 'Mental Health', icon: Brain },
      { id: 'elderly-dashboard', name: 'Health Dashboard', icon: Activity }
    ];

    return (
      <div className="space-y-6">
        <div className="flex gap-2 border-b overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id ? 'border-blue-500 text-blue-600' : 'border-transparent hover:text-blue-500'
              }`}
            >
              <tab.icon size={18} />
              {tab.name}
            </button>
          ))}
        </div>

        {activeTab === 'appointments' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">My Appointments</h3>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                Book New Appointment
              </button>
            </div>
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt.id} className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-lg">{apt.doctor}</h4>
                      <p className="text-gray-600">{apt.specialty}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={16} />
                          {apt.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={16} />
                          {apt.time}
                        </span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'medications' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Medication Reminders</h3>
            <div className="grid gap-4">
              {medications.map(med => (
                <div key={med.id} className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold">{med.name}</h4>
                      <p className="text-gray-600 text-sm">{med.dosage}</p>
                      <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                        <Bell size={14} />
                        {med.frequency}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setMedications(medications.map(m => 
                          m.id === med.id ? {...m, taken: !m.taken} : m
                        ));
                      }}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        med.taken ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {med.taken ? 'Taken ✓' : 'Mark Taken'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'mental-health' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Mental Health Self-Assessment</h3>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 border rounded-lg p-6">
              <h4 className="font-semibold mb-4">How are you feeling today?</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {['😊 Great', '🙂 Good', '😐 Okay', '😔 Not Well'].map(mood => (
                  <button key={mood} className="bg-white border-2 border-gray-200 rounded-lg p-3 hover:border-purple-500 transition-colors">
                    {mood}
                  </button>
                ))}
              </div>
              <button className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors w-full">
                Start Full Assessment
              </button>
              <p className="text-sm text-gray-600 mt-4">Regular mental health check-ins help track your wellbeing. Results are private and can be shared with your therapist.</p>
            </div>
          </div>
        )}

        {activeTab === 'elderly-dashboard' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Health Monitoring Dashboard</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <Heart size={24} className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Heart Rate</h4>
                    <p className="text-2xl font-bold">72 bpm</p>
                  </div>
                </div>
                <p className="text-sm text-green-600">Normal range</p>
              </div>
              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Activity size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Blood Pressure</h4>
                    <p className="text-2xl font-bold">120/80</p>
                  </div>
                </div>
                <p className="text-sm text-green-600">Optimal</p>
              </div>
              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-yellow-100 p-2 rounded-lg">
                    <Pill size={24} className="text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Medication Adherence</h4>
                    <p className="text-2xl font-bold">85%</p>
                  </div>
                </div>
                <p className="text-sm text-yellow-600">Could be improved</p>
              </div>
              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Calendar size={24} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Next Check-up</h4>
                    <p className="text-lg font-bold">Jan 28, 2026</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Dr. Sarah Johnson</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Doctor Module
  const DoctorModule = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Doctor Dashboard</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <Calendar size={32} className="text-blue-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Today's Appointments</h4>
          <p className="text-3xl font-bold text-blue-600">12</p>
          <p className="text-sm text-gray-600 mt-2">Next patient in 15 minutes</p>
        </div>
        <div className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <Video size={32} className="text-green-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Teleconsultations</h4>
          <p className="text-3xl font-bold text-green-600">5</p>
          <p className="text-sm text-gray-600 mt-2">2 scheduled today</p>
        </div>
        <div className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <FileText size={32} className="text-purple-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Digital Prescriptions</h4>
          <p className="text-3xl font-bold text-purple-600">28</p>
          <p className="text-sm text-gray-600 mt-2">This week</p>
        </div>
        <div className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <Activity size={32} className="text-orange-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Patient Records</h4>
          <p className="text-3xl font-bold text-orange-600">156</p>
          <p className="text-sm text-gray-600 mt-2">Active patients</p>
        </div>
      </div>
      <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2">
        <Video size={20} />
        Start Teleconsultation
      </button>
    </div>
  );

  // Rural Health Module
  const RuralHealthModule = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Rural Health Services</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <Phone size={32} className="text-blue-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Phone Consultation</h4>
          <p className="text-gray-600 mb-4">Connect with doctors via phone call</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full">
            Request Call
          </button>
        </div>
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <Video size={32} className="text-green-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Video Consultation</h4>
          <p className="text-gray-600 mb-4">Face-to-face virtual appointments</p>
          <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors w-full">
            Start Video Call
          </button>
        </div>
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <MapPin size={32} className="text-orange-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Mobile Health Units</h4>
          <p className="text-gray-600 mb-4">Track nearby mobile clinics</p>
          <div className="text-sm text-gray-600">
            <p className="font-semibold mb-2">Next visit to your area:</p>
            <p>📍 Community Center - Jan 27, 2026</p>
          </div>
        </div>
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <Stethoscope size={32} className="text-purple-500 mb-3" />
          <h4 className="font-semibold text-lg mb-2">Remote Diagnosis</h4>
          <p className="text-gray-600 mb-4">Upload symptoms and get expert guidance</p>
          <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors w-full">
            Submit Symptoms
          </button>
        </div>
      </div>
    </div>
  );

  // Admin Module
  const AdminModule = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Admin Dashboard</h3>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <Users size={24} className="text-blue-500 mb-2" />
          <p className="text-sm text-gray-600">Total Staff</p>
          <p className="text-2xl font-bold">47</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <Clock size={24} className="text-orange-500 mb-2" />
          <p className="text-sm text-gray-600">Avg Wait Time</p>
          <p className="text-2xl font-bold">22 min</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <Activity size={24} className="text-green-500 mb-2" />
          <p className="text-sm text-gray-600">Patients Today</p>
          <p className="text-2xl font-bold">128</p>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold text-lg">Queue Monitoring</h4>
          <button className="text-blue-500 hover:text-blue-700">Refresh</button>
        </div>
        <div className="space-y-3">
          {queueData.map((dept, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-semibold">{dept.department}</p>
                <p className="text-sm text-gray-600">{dept.waiting} patients waiting</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Avg Wait</p>
                <p className="font-semibold text-orange-600">{dept.avgWaitTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <button className="bg-purple-500 text-white px-6 py-4 rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center gap-2">
          <BarChart3 size={20} />
          View Analytics
        </button>
        <button className="bg-red-500 text-white px-6 py-4 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2">
          <AlertCircle size={20} />
          Emergency Alert
        </button>
      </div>
    </div>
  );

  const renderModule = () => {
    switch(activeModule) {
      case 'patient': return <PatientModule />;
      case 'doctor': return <DoctorModule />;
      case 'rural': return <RuralHealthModule />;
      case 'admin': return <AdminModule />;
      default: return <PatientModule />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="text-red-500" size={32} />
              <h1 className="text-2xl font-bold text-gray-800">HealthCare+</h1>
            </div>
            <div className="flex gap-2">
              {modules.map(module => {
                const Icon = module.icon;
                return (
                  <button
                    key={module.id}
                    onClick={() => {
                      setActiveModule(module.id);
                      setActiveTab('appointments');
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      activeModule === module.id
                        ? `${module.color} text-white`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="hidden md:inline">{module.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {renderModule()}
      </div>
    </div>
  );
};

export default HealthcareApp;