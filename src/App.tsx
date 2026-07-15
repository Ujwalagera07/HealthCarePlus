import { useState } from 'react';
import { Calendar, Clock, Phone, Video, Bell, Activity, Users, BarChart3, AlertCircle, Pill, Brain, Heart, FileText, Stethoscope, MapPin, Plus, X, TrendingUp, CheckCircle, AlertTriangle } from 'lucide-react';

const HealthcareApp = () => {
  const [activeModule, setActiveModule] = useState('patient');
  const [activeTab, setActiveTab] = useState('appointments');

  // Mock data
  const [appointments] = useState([
    { id: 1, doctor: 'Dr. Sarah Johnson', specialty: 'Cardiology', date: '2026-01-25', time: '10:00 AM', status: 'confirmed' },
    { id: 2, doctor: 'Dr. Michael Chen', specialty: 'General Medicine', date: '2026-01-26', time: '2:30 PM', status: 'pending' }
  ]);

  const [medications, setMedications] = useState([
    { id: 1, name: 'Aspirin', dosage: '100mg', frequency: 'Daily at 9:00 AM', taken: false },
    { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', taken: true }
  ]);

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showMentalHealthForm, setShowMentalHealthForm] = useState(false);
  const [showDoctorForm, setShowDoctorForm] = useState(false);
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false);
  const [showStaffForm, setShowStaffForm] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);

  const [staff] = useState([
    { id: 1, name: 'John Smith', role: 'Senior Doctor', department: 'Cardiology' },
    { id: 2, name: 'Emily Davis', role: 'Nurse', department: 'General Medicine' },
    { id: 3, name: 'Michael Johnson', role: 'Receptionist', department: 'Admin' }
  ]);

  const [analyticsData] = useState([
    { month: 'Jan', patients: 340, revenue: 12500 },
    { month: 'Feb', patients: 420, revenue: 15200 },
    { month: 'Mar', patients: 380, revenue: 14100 }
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
      <div className="space-y-8">
        {/* Premium Tab Navigation */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-all duration-300 whitespace-nowrap font-semibold relative group ${
                  activeTab === tab.id 
                    ? 'border-blue-600 text-blue-600 bg-blue-50' 
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <tab.icon size={20} />
                {tab.name}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-t-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Online Appointment Booking */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">My Appointments</h3>
                <p className="text-slate-500 text-sm mt-1">Manage and schedule your medical consultations</p>
              </div>
              <button 
                onClick={() => setShowBookingForm(!showBookingForm)}
                className="bg-gradient-to-br from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2 font-semibold shadow-md hover:scale-105">
                <Plus size={20} />
                Book Appointment
              </button>
            </div>

            {/* Premium Booking Form */}
            {showBookingForm && (
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl p-8 space-y-6 shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-blue-500 text-white p-2 rounded-lg">
                    <Calendar size={20} />
                  </div>
                  <h4 className="font-bold text-lg text-slate-900">Book New Appointment</h4>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Medical Specialty</label>
                    <input type="text" placeholder="e.g., Cardiology, General Medicine" className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Preferred Date</label>
                    <input type="date" className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Preferred Time</label>
                    <input type="time" className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Your Name</label>
                    <input type="text" placeholder="Full name" className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button className="flex-1 bg-gradient-to-br from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-semibold">
                    Confirm Booking
                  </button>
                  <button onClick={() => setShowBookingForm(false)} className="flex-1 bg-slate-200 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-300 transition-all font-semibold">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Appointment Cards */}
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-blue-300 group">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <h4 className="font-bold text-lg text-slate-900">{apt.doctor}</h4>
                      </div>
                      <p className="text-slate-600 font-medium mb-3">{apt.specialty}</p>
                      <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
                        <span className="flex items-center gap-2 font-medium">
                          <Calendar size={16} className="text-blue-500" />
                          {apt.date}
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                          <Clock size={16} className="text-green-500" />
                          {apt.time}
                        </span>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
                      apt.status === 'confirmed' 
                        ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700' 
                        : 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700'
                    }`}>
                      {apt.status === 'confirmed' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
                      {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                    </span>
                  </div>
                  <button className="mt-4 text-blue-600 hover:text-blue-800 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Join Consultation
                    <span className="text-lg">→</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Medication Reminders - Premium Styling */}
        {activeTab === 'medications' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Medication Reminders & Tracking</h3>
              <p className="text-slate-500 text-sm mt-1">Keep track of your medications and adherence schedule</p>
            </div>
            <div className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold opacity-90"><strong>Today's Status:</strong> 1 of 2 medications taken</p>
                  <p className="text-lg font-bold mt-2">Next reminder at 2:30 PM</p>
                </div>
                <Bell size={32} className="opacity-70" />
              </div>
            </div>
            <div className="grid gap-4">
              {medications.map(med => (
                <div key={med.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all hover:border-slate-300 group">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-4 h-4 rounded-full ${med.taken ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                        <h4 className="font-bold text-lg text-slate-900">{med.name}</h4>
                      </div>
                      <p className="text-slate-600 font-medium mb-3">Dosage: <span className="text-blue-600">{med.dosage}</span></p>
                      <p className="text-slate-500 text-sm flex items-center gap-2">
                        <Bell size={16} className={med.taken ? 'text-green-500' : 'text-orange-500'} />
                        {med.frequency}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setMedications(medications.map(m => 
                          m.id === med.id ? {...m, taken: !m.taken} : m
                        ));
                      }}
                      className={`px-5 py-3 rounded-lg transition-all font-bold flex items-center gap-2 whitespace-nowrap shadow-sm ${
                        med.taken 
                          ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white hover:shadow-lg' 
                          : 'bg-gradient-to-br from-slate-200 to-slate-300 text-slate-700 hover:from-slate-300 hover:to-slate-400 hover:shadow-md'
                      }`}
                    >
                      {med.taken ? <CheckCircle size={18} /> : null}
                      {med.taken ? 'Marked ✓' : 'Mark Taken'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mental Health Self-Assessment - Premium */}
        {activeTab === 'mental-health' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Mental Health Assessment</h3>
              <p className="text-slate-500 text-sm mt-1">Monitor and manage your mental wellbeing</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border-2 border-purple-200 rounded-xl p-8 shadow-lg">
              <h4 className="font-bold text-xl mb-6 text-slate-900">How are you feeling today?</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {['😊 Great', '🙂 Good', '😐 Okay', '😔 Not Well'].map(mood => (
                  <button key={mood} className="bg-white border-2 border-slate-200 rounded-xl p-4 hover:border-purple-500 hover:shadow-md hover:scale-105 transition-all text-sm font-bold text-slate-700 hover:text-purple-600">
                    {mood}
                  </button>
                ))}
              </div>
              
              {showMentalHealthForm && (
                <div className="bg-white border-2 border-purple-200 rounded-xl p-6 mb-6 space-y-4 shadow-md">
                  <h5 className="font-bold text-slate-900 text-lg">Assessment Questions</h5>
                  <div className="space-y-3">
                    {['I feel anxious or worried', 'I have difficulty sleeping', 'I feel depressed or sad', 'I struggle with stress'].map((question, idx) => (
                      <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-purple-600 cursor-pointer" />
                        <span className="text-slate-700 font-medium group-hover:text-slate-900">{question}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
              
              <button 
                onClick={() => setShowMentalHealthForm(!showMentalHealthForm)}
                className="w-full bg-gradient-to-br from-purple-500 to-pink-600 text-white px-6 py-4 rounded-lg hover:shadow-lg transition-all font-bold text-lg">
                {showMentalHealthForm ? '✓ Submit Assessment' : 'Start Full Assessment'}
              </button>
              <p className="text-sm text-slate-600 mt-4 font-medium">📋 Regular mental health check-ins help track your wellbeing. Results are completely private.</p>
            </div>
          </div>
        )}

        {/* Elderly Health Dashboard - Premium */}
        {activeTab === 'elderly-dashboard' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Health Monitoring Dashboard</h3>
              <p className="text-slate-500 text-sm mt-1">Real-time tracking of vital signs and health metrics</p>
            </div>
            <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold opacity-90">Last Updated: Jan 23, 2026 at 9:45 AM</p>
                  <p className="text-xl font-bold mt-1 flex items-center gap-2">
                    <CheckCircle size={24} />
                    All Vitals Optimal
                  </p>
                </div>
                <Activity size={40} className="opacity-50" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: Heart, title: 'Heart Rate', value: '72 bpm', status: 'Normal range', color: 'from-red-500 to-red-600' },
                { icon: Activity, title: 'Blood Pressure', value: '120/80', status: 'Optimal', color: 'from-blue-500 to-blue-600' },
                { icon: Pill, title: 'Medication Adherence', value: '85%', status: 'On Track', color: 'from-yellow-500 to-yellow-600' },
                { icon: Calendar, title: 'Next Check-up', value: 'Jan 28, 2026', status: 'With Dr. Sarah Johnson', color: 'from-green-500 to-green-600' }
              ].map((metric, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all hover:border-slate-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`bg-gradient-to-br ${metric.color} text-white p-3 rounded-lg`}>
                      <metric.icon size={24} />
                    </div>
                    <TrendingUp size={18} className="text-green-500" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{metric.title}</h4>
                  <p className="text-3xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent">{metric.value}</p>
                  <p className="text-sm text-green-600 font-semibold mt-2">✓ {metric.status}</p>
                </div>
              ))}
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-4 text-slate-900">Recent Vital Measurements</h4>
              <div className="space-y-3">
                {[
                  { date: 'Jan 23, 9:45 AM', metric: 'Heart Rate: 72 bpm' },
                  { date: 'Jan 22, 3:20 PM', metric: 'BP: 120/80' },
                  { date: 'Jan 21, 8:15 AM', metric: 'Weight: 72 kg' }
                ].map((record, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg border border-slate-100 hover:shadow-md transition-all">
                    <span className="font-semibold text-slate-700">{record.date}</span>
                    <span className="text-green-600 font-bold">{record.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Doctor Module with enhanced features
  const DoctorModule = () => {
    const doctorAppointments = [
      { id: 1, patient: 'John Doe', time: '10:00 AM', status: 'upcoming', type: 'In-person' },
      { id: 2, patient: 'Jane Smith', time: '11:30 AM', status: 'upcoming', type: 'Teleconsultation' },
      { id: 3, patient: 'Robert Brown', time: '2:00 PM', status: 'upcoming', type: 'In-person' }
    ];

    const patientRecords = [
      { id: 1, name: 'John Doe', condition: 'Hypertension', lastVisit: 'Jan 20, 2026' },
      { id: 2, name: 'Jane Smith', condition: 'Diabetes', lastVisit: 'Jan 18, 2026' },
      { id: 3, name: 'Sarah Wilson', condition: 'Asthma', lastVisit: 'Jan 15, 2026' }
    ];

    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-3xl font-black bg-gradient-to-br from-slate-900 to-blue-900 bg-clip-text text-transparent">Doctor Dashboard</h3>
          <p className="text-slate-500 text-sm mt-1">Manage your appointments and patient care efficiently</p>
        </div>
        
        {/* Premium KPI Cards with Gradients */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { gradient: 'from-blue-500 to-cyan-600', icon: Calendar, label: "Today's Appointments", value: '12', subtitle: 'Next patient in 15 minutes' },
            { gradient: 'from-green-500 to-emerald-600', icon: Video, label: 'Teleconsultations', value: '5', subtitle: '2 scheduled today' },
            { gradient: 'from-purple-500 to-indigo-600', icon: FileText, label: 'Digital Prescriptions', value: '28', subtitle: 'This week' },
            { gradient: 'from-orange-500 to-red-600', icon: Users, label: 'Patient Records', value: '156', subtitle: 'Active patients' }
          ].map((kpi, idx) => (
            <div key={idx} className={`bg-gradient-to-br ${kpi.gradient} text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 group`}>
              <kpi.icon size={40} className="mb-4 opacity-80 group-hover:opacity-100 transition-opacity" />
              <h4 className="font-semibold text-sm opacity-90 mb-2">{kpi.label}</h4>
              <p className="text-4xl font-black mb-2">{kpi.value}</p>
              <p className="text-xs opacity-80">{kpi.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Appointments Section */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h4 className="font-bold text-xl mb-6 flex items-center gap-3 text-slate-900">
            <div className="bg-blue-500 text-white p-2.5 rounded-lg">
              <Calendar size={20} />
            </div>
            Today's Appointments Schedule
          </h4>
          <div className="space-y-3">
            {doctorAppointments.map((apt, idx) => (
              <div key={apt.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg hover:shadow-md transition-all border border-slate-100 hover:border-blue-300 group">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    <p className="font-bold text-slate-900">{apt.patient}</p>
                  </div>
                  <p className="text-sm text-slate-600 font-medium mt-1 ml-5">{apt.type}</p>
                </div>
                <span className="text-sm font-black text-blue-600 bg-blue-100 px-4 py-2 rounded-lg">{apt.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Records */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h4 className="font-bold text-xl mb-6 flex items-center gap-3 text-slate-900">
            <div className="bg-green-500 text-white p-2.5 rounded-lg">
              <Stethoscope size={20} />
            </div>
            Patient Health Records
          </h4>
          <div className="space-y-3">
            {patientRecords.map(record => (
              <div key={record.id} className="border-2 border-slate-200 rounded-xl p-5 hover:shadow-lg hover:border-green-300 transition-all cursor-pointer group bg-gradient-to-r from-slate-50 to-green-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-bold text-slate-900 group-hover:text-green-600 transition-colors">{record.name}</p>
                    <p className="text-sm text-slate-600 font-medium mt-2">Condition: <span className="text-green-600 font-bold">{record.condition}</span></p>
                  </div>
                  <p className="text-xs font-semibold text-slate-500 bg-white px-3 py-1.5 rounded-lg">Last visit: {record.lastVisit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6">
          <button 
            onClick={() => setShowPrescriptionForm(!showPrescriptionForm)}
            className="bg-gradient-to-br from-purple-500 to-pink-600 text-white px-8 py-5 rounded-xl hover:shadow-2xl transition-all font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:scale-105 transform">
            <FileText size={24} />
            Create Digital Prescription
          </button>
          <button className="bg-gradient-to-br from-green-500 to-emerald-600 text-white px-8 py-5 rounded-xl hover:shadow-2xl transition-all font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:scale-105 transform">
            <Video size={24} />
            Start Teleconsultation
          </button>
        </div>

        {/* Premium Prescription Form */}
        {showPrescriptionForm && (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-8 space-y-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-500 text-white p-2.5 rounded-lg">
                <FileText size={20} />
              </div>
              <h4 className="font-bold text-lg text-slate-900">Digital Prescription Form</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {['Patient Name', 'Medication Name', 'Dosage', 'Frequency'].map((label, idx) => (
                <div key={idx} className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{label}</label>
                  <input type="text" placeholder={`Enter ${label.toLowerCase()}`} className="w-full border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                </div>
              ))}
              <div className="col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700">Instructions</label>
                <textarea placeholder="Detailed instructions for patient" className="w-full border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"></textarea>
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              <button className="flex-1 bg-gradient-to-br from-purple-500 to-pink-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-bold">Issue Prescription</button>
              <button onClick={() => setShowPrescriptionForm(false)} className="flex-1 bg-slate-200 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-300 transition-all font-bold">Cancel</button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Rural Health Module with enhanced features
  const RuralHealthModule = () => {
    const mobileHealthUnits = [
      { id: 1, location: 'Village A - Community Center', date: 'Jan 27, 2026', time: '9:00 AM - 12:00 PM', status: 'Upcoming' },
      { id: 2, location: 'Village B - Primary School', date: 'Jan 30, 2026', time: '10:00 AM - 1:00 PM', status: 'Scheduled' },
      { id: 3, location: 'Village C - Health Post', date: 'Feb 2, 2026', time: '9:00 AM - 2:00 PM', status: 'Scheduled' }
    ];

    const remoteDiagnosis = [
      { id: 1, patient: 'Ram Kumar', symptoms: 'Fever, Cough', status: 'Pending', submittedDate: 'Jan 22' },
      { id: 2, patient: 'Priya Singh', symptoms: 'Headache, Nausea', status: 'Reviewed', submittedDate: 'Jan 20' }
    ];

    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-3xl font-black bg-gradient-to-br from-slate-900 to-emerald-900 bg-clip-text text-transparent">Rural Health Services</h3>
          <p className="text-slate-500 text-sm mt-1">Bringing quality healthcare to remote communities</p>
        </div>
        
        {/* Services Grid with Premium Design */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: Phone, title: 'Phone Consultation', desc: 'Connect with doctors via phone call', gradient: 'from-blue-500 to-cyan-600', color: 'blue' },
            { icon: Video, title: 'Video Consultation', desc: 'Face-to-face virtual appointments', gradient: 'from-green-500 to-emerald-600', color: 'green' },
            { icon: MapPin, title: 'Mobile Health Units', desc: 'Track nearby mobile clinics', gradient: 'from-orange-500 to-red-600', color: 'orange' },
            { icon: Stethoscope, title: 'Remote Diagnosis', desc: 'Upload symptoms and get expert guidance', gradient: 'from-purple-500 to-indigo-600', color: 'purple' }
          ].map((service, idx) => (
            <div key={idx} className={`bg-gradient-to-br ${service.gradient} text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 cursor-pointer group`}>
              <service.icon size={40} className="mb-4 opacity-90 group-hover:scale-110 transition-transform" />
              <h4 className="font-bold text-xl mb-2">{service.title}</h4>
              <p className="text-sm opacity-90 mb-6">{service.desc}</p>
              <button className={`bg-white text-${service.color}-600 px-4 py-2.5 rounded-lg hover:shadow-lg transition-all font-bold text-sm w-full group-hover:scale-105`}>
                {service.color === 'orange' ? 'View Locations' : service.color === 'purple' ? 'Submit Symptoms' : service.color === 'green' ? 'Start Call' : 'Request Now'}
              </button>
            </div>
          ))}
        </div>

        {/* Phone Consultation Form */}
        {showDoctorForm && (
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl p-8 space-y-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-500 text-white p-2.5 rounded-lg">
                <Phone size={20} />
              </div>
              <h4 className="font-bold text-lg text-slate-900">Request Phone Consultation</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {['Your Name', 'Phone Number', 'Email', 'Select Specialty'].map((label, idx) => (
                <div key={idx} className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{label}</label>
                  {label === 'Select Specialty' ? (
                    <select className="w-full border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                      <option>Select Specialty</option>
                      <option>General Medicine</option>
                      <option>Cardiology</option>
                      <option>Pediatrics</option>
                    </select>
                  ) : (
                    <input type={label === 'Phone Number' ? 'tel' : label === 'Email' ? 'email' : 'text'} placeholder={`Enter ${label.toLowerCase()}`} className="w-full border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  )}
                </div>
              ))}
              <div className="col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700">Describe Your Symptoms</label>
                <textarea placeholder="Detail your symptoms and health concerns..." className="w-full border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"></textarea>
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              <button className="flex-1 bg-gradient-to-br from-blue-500 to-cyan-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-bold">Request Call</button>
              <button onClick={() => setShowDoctorForm(false)} className="flex-1 bg-slate-200 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-300 transition-all font-bold">Cancel</button>
            </div>
          </div>
        )}

        {/* Mobile Health Units Schedule */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h4 className="font-bold text-xl mb-6 flex items-center gap-3 text-slate-900">
            <div className="bg-orange-500 text-white p-2.5 rounded-lg">
              <MapPin size={20} />
            </div>
            Mobile Health Unit Schedule
          </h4>
          <div className="space-y-4">
            {mobileHealthUnits.map(unit => (
              <div key={unit.id} className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 bg-orange-500 rounded-full group-hover:scale-125 transition-transform"></div>
                      <p className="font-bold text-lg text-slate-900">{unit.location}</p>
                    </div>
                    <p className="text-sm text-slate-600 font-medium ml-5">{unit.date}</p>
                  </div>
                  <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg text-xs font-bold">{unit.status}</span>
                </div>
                <p className="text-sm text-slate-700 font-semibold flex items-center gap-2 ml-5">
                  <Clock size={16} className="text-orange-500" />
                  {unit.time}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Remote Diagnosis Requests */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h4 className="font-bold text-xl mb-6 flex items-center gap-3 text-slate-900">
            <div className="bg-purple-500 text-white p-2.5 rounded-lg">
              <Stethoscope size={20} />
            </div>
            Remote Diagnosis Submissions
          </h4>
          <div className="space-y-3">
            {remoteDiagnosis.map(diagnosis => (
              <div key={diagnosis.id} className="flex items-center justify-between p-5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 hover:shadow-md transition-all hover:border-purple-300">
                <div className="flex-1">
                  <p className="font-bold text-slate-900">{diagnosis.patient}</p>
                  <p className="text-sm text-slate-600 font-medium mt-1">Symptoms: <span className="text-purple-600 font-bold">{diagnosis.symptoms}</span></p>
                  <p className="text-xs text-slate-500 mt-2">Submitted: {diagnosis.submittedDate}</p>
                </div>
                <span className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap ${
                  diagnosis.status === 'Reviewed' 
                    ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700' 
                    : 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700'
                }`}>
                  {diagnosis.status === 'Reviewed' ? '✓' : '⏳'} {diagnosis.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Admin Module with enhanced features
  const AdminModule = () => {
    const queueData = [
      { department: 'General Medicine', waiting: 12, avgWaitTime: '25 min', capacity: 85 },
      { department: 'Cardiology', waiting: 5, avgWaitTime: '15 min', capacity: 60 },
      { department: 'Pediatrics', waiting: 8, avgWaitTime: '20 min', capacity: 75 }
    ];

    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-3xl font-black bg-gradient-to-br from-slate-900 to-purple-900 bg-clip-text text-transparent">Admin Dashboard</h3>
          <p className="text-slate-500 text-sm mt-1">Hospital operations and performance monitoring</p>
        </div>

        {/* Premium KPI Section */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { gradient: 'from-blue-500 to-cyan-600', icon: Users, label: 'Total Staff', value: '47' },
            { gradient: 'from-orange-500 to-red-600', icon: Clock, label: 'Avg Wait Time', value: '22 min' },
            { gradient: 'from-green-500 to-emerald-600', icon: Activity, label: 'Patients Today', value: '128' },
            { gradient: 'from-red-500 to-pink-600', icon: AlertCircle, label: 'Active Alerts', value: '3' }
          ].map((kpi, idx) => (
            <div key={idx} className={`bg-gradient-to-br ${kpi.gradient} text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 group`}>
              <kpi.icon size={40} className="mb-4 opacity-80 group-hover:opacity-100 transition-opacity" />
              <p className="text-sm opacity-90 mb-2 font-semibold">{kpi.label}</p>
              <p className="text-3xl font-black">{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* Queue Monitoring */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-xl flex items-center gap-3 text-slate-900">
              <div className="bg-orange-500 text-white p-2.5 rounded-lg">
                <Clock size={20} />
              </div>
              Real-time Queue Monitoring
            </h4>
            <button className="text-blue-500 hover:text-blue-700 font-bold text-sm">↻ Refresh</button>
          </div>
          <div className="space-y-5">
            {queueData.map((dept, idx) => (
              <div key={idx} className="border-2 border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all hover:border-slate-300 bg-gradient-to-r from-slate-50 to-blue-50">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-bold text-lg text-slate-900">{dept.department}</p>
                  <span className="text-sm font-black text-red-600 bg-red-100 px-4 py-2 rounded-lg">{dept.waiting} waiting</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-slate-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-300 ${
                          dept.capacity > 80 ? 'bg-gradient-to-r from-red-500 to-pink-500' : 
                          dept.capacity > 60 ? 'bg-gradient-to-r from-orange-500 to-red-500' : 
                          'bg-gradient-to-r from-green-500 to-emerald-500'
                        }`}
                        style={{width: `${dept.capacity}%`}}>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-700 w-16">{dept.capacity}%</span>
                  </div>
                  <p className="text-sm text-slate-600 font-semibold flex items-center gap-2">
                    <Clock size={16} className="text-blue-500" />
                    Average wait: <span className="font-black text-blue-600">{dept.avgWaitTime}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Management */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-xl flex items-center gap-3 text-slate-900">
              <div className="bg-blue-500 text-white p-2.5 rounded-lg">
                <Users size={20} />
              </div>
              Staff Management
            </h4>
            <button 
              onClick={() => setShowStaffForm(!showStaffForm)}
              className="bg-gradient-to-br from-blue-500 to-blue-600 text-white px-4 py-2.5 rounded-lg text-sm hover:shadow-lg font-bold flex items-center gap-2 transition-all hover:scale-105">
              <Plus size={18} />
              Add Staff
            </button>
          </div>

          {/* Add Staff Form */}
          {showStaffForm && (
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl p-6 mb-6 space-y-4 shadow-md">
              <h5 className="font-bold text-slate-900">Add New Staff Member</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Staff Name</label>
                  <input type="text" placeholder="Full name" className="w-full border-2 border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Role</label>
                  <input type="text" placeholder="Doctor, Nurse, etc." className="w-full border-2 border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Department</label>
                  <select className="w-full border-2 border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                    <option>Select Department</option>
                    <option>General Medicine</option>
                    <option>Cardiology</option>
                    <option>Pediatrics</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email</label>
                  <input type="email" placeholder="staff@hospital.com" className="w-full border-2 border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="flex-1 bg-gradient-to-br from-blue-500 to-blue-600 text-white px-4 py-2.5 rounded-lg hover:shadow-lg font-bold transition-all text-sm">Add Staff</button>
                <button onClick={() => setShowStaffForm(false)} className="flex-1 bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg hover:bg-slate-300 font-bold text-sm transition-all">Cancel</button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {staff.map(member => (
              <div key={member.id} className="flex items-center justify-between p-5 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200 hover:shadow-md transition-all hover:border-blue-300 group">
                <div className="flex-1">
                  <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{member.name}</p>
                  <p className="text-sm text-slate-600 font-medium mt-1">{member.role} • <span className="text-blue-600 font-bold">{member.department}</span></p>
                </div>
                <button className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-all">
                  <X size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Data Analytics */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h4 className="font-bold text-xl mb-6 flex items-center gap-3 text-slate-900">
            <div className="bg-purple-500 text-white p-2.5 rounded-lg">
              <BarChart3 size={20} />
            </div>
            Monthly Analytics
          </h4>
          <div className="grid md:grid-cols-3 gap-6">
            {analyticsData.map((data, idx) => (
              <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <p className="text-sm font-bold text-slate-600 mb-4 uppercase tracking-wide">{data.month} 2026</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                    <div className="bg-purple-100 p-2.5 rounded-lg">
                      <Activity size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 font-semibold">Patients</p>
                      <p className="font-black text-xl text-slate-900">{data.patients}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                    <div className="bg-green-100 p-2.5 rounded-lg">
                      <TrendingUp size={20} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 font-semibold">Revenue</p>
                      <p className="font-black text-xl text-green-600">${data.revenue}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full bg-gradient-to-br from-purple-500 to-pink-600 text-white px-6 py-4 rounded-xl hover:shadow-xl transition-all mt-6 font-bold text-lg flex items-center justify-center gap-2">
            <BarChart3 size={20} />
            View Detailed Analytics
          </button>
        </div>

        {/* Emergency Alert System */}
        <div className="bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-300 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all">
          <h4 className="font-bold text-xl mb-3 flex items-center gap-3 text-red-700">
            <div className="bg-red-500 text-white p-2.5 rounded-lg">
              <AlertCircle size={20} />
            </div>
            Emergency Alert System
          </h4>
          <p className="text-slate-600 font-medium mb-6">Critical incidents require immediate attention and response. Activate emergency protocols now.</p>
          <button 
            onClick={() => setShowEmergencyAlert(!showEmergencyAlert)}
            className="bg-gradient-to-br from-red-500 to-rose-600 text-white px-8 py-4 rounded-lg hover:shadow-xl transition-all font-bold flex items-center gap-2 hover:scale-105 transform">
            <AlertCircle size={20} />
            Trigger Emergency Alert
          </button>

          {showEmergencyAlert && (
            <div className="bg-white border-2 border-red-300 rounded-xl p-6 mt-6 space-y-4 shadow-md">
              <h5 className="font-bold text-red-700 text-lg">Create Emergency Alert</h5>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Alert Type</label>
                  <select className="w-full border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium">
                    <option>Select Alert Type</option>
                    <option>Medical Emergency</option>
                    <option>Security Breach</option>
                    <option>System Failure</option>
                    <option>Natural Disaster</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Description</label>
                  <textarea placeholder="Describe the emergency in detail..." className="w-full border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"></textarea>
                </div>
                <div className="flex gap-3 pt-2">
                  <button className="flex-1 bg-gradient-to-br from-red-500 to-rose-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-bold">Send Alert</button>
                  <button onClick={() => setShowEmergencyAlert(false)} className="flex-1 bg-slate-200 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-300 transition-all font-bold">Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Premium Header with Gradient */}
      <div className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-lg backdrop-blur-sm bg-opacity-95">
        <div className="mx-auto px-6 py-6" style={{maxWidth: '1280px'}}>
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-pink-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative bg-white rounded-xl p-2.5">
                  <Heart className="text-gradient bg-gradient-to-br from-red-500 to-pink-600 bg-clip-text text-transparent" size={28} />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-br from-slate-900 to-blue-900 bg-clip-text text-transparent">HealthCare+</h1>
                <p className="text-xs text-slate-500 font-semibold tracking-widest mt-0.5">Premium Healthcare Management</p>
              </div>
            </div>

            {/* Navigation Buttons */}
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
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all duration-300 text-sm ${
                      activeModule === module.id
                        ? `${module.color} text-white shadow-lg scale-105 hover:shadow-xl`
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md'
                    }`}
                    title={module.name}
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

      {/* Main Content with 1280px width constraint */}
      <div className="mx-auto px-6 py-10" style={{maxWidth: '1280px'}}>
        {renderModule()}
      </div>

      {/* Premium Footer */}
      <div className="bg-gradient-to-t from-slate-900 via-slate-800 to-slate-900 text-white mt-16 py-8 border-t border-slate-700">
        <div className="mx-auto px-6" style={{maxWidth: '1280px'}}>
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-slate-700">
            <div>
              <h3 className="font-bold text-lg mb-3">HealthCare+</h3>
              <p className="text-slate-300 text-sm">Advanced healthcare management platform for modern medical practice.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><a href="#" className="hover:text-white transition-colors">Patient Management</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Doctor Portal</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Rural Health</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 text-center text-sm text-slate-400">
            <p>&copy; 2026 HealthCare+ Systems. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthcareApp;
