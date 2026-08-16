import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Stethoscope, 
  UserCheck, 
  Clock, 
  DollarSign, 
  Video, 
  CheckCircle, 
  Pill, 
  FileText, 
  ToggleLeft, 
  ToggleRight,
  ShieldCheck
} from 'lucide-react';

export default function DoctorDashboard() {
  const { professionals, startConsultationBooking } = useApp();
  const [isAvailableToggle, setIsAvailableToggle] = useState(true);

  // Active doctor mock profile
  const doctor = professionals[0] || {
    name: 'Dr. Alexander Vance',
    specialty: 'Cardiologist & Internal Medicine',
    licenseNumber: 'MDCN-884920',
    consultationFee: 50.00,
    rating: 4.9
  };

  const sampleAppointments = [
    { id: 'APT-101', patientName: 'Jane Doe', time: '17:30 PM (Today)', status: 'Pending Video Launch', symptoms: 'Fever, Severe Headache, Fatigue', fee: 50.00 },
    { id: 'APT-102', patientName: 'Michael Brown', time: '18:15 PM (Today)', status: 'Scheduled', symptoms: 'Chest Pressure, Shortness of Breath', fee: 50.00 },
    { id: 'APT-103', patientName: 'Emily Clark', time: '19:00 PM (Today)', status: 'Completed', symptoms: 'Migraine with Aura', fee: 50.00 }
  ];

  return (
    <div className="space-y-8">
      
      {/* Doctor Header Banner */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img 
            src={doctor.avatar} 
            alt={doctor.name} 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-500 shadow-lg"
          />
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-black text-white">{doctor.name}</h2>
              <ShieldCheck className="w-5 h-5 text-teal-400" />
            </div>
            <p className="text-xs text-slate-400">{doctor.specialty} • License: {doctor.licenseNumber}</p>
          </div>
        </div>

        {/* Live Availability Toggle Switch */}
        <div className="flex items-center space-x-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className="text-right">
            <span className="text-xs font-bold text-slate-300 block">Consultation Availability</span>
            <span className={`text-[11px] font-bold ${isAvailableToggle ? 'text-emerald-400' : 'text-slate-500'}`}>
              {isAvailableToggle ? '🟢 Available for Virtual Calls' : '🔴 Offline / Busy'}
            </span>
          </div>

          <button 
            onClick={() => setIsAvailableToggle(!isAvailableToggle)}
            className="text-teal-400 hover:text-teal-300 transition-colors"
          >
            {isAvailableToggle ? <ToggleRight className="w-10 h-10 text-emerald-400" /> : <ToggleLeft className="w-10 h-10 text-slate-600" />}
          </button>
        </div>
      </div>

      {/* Doctor Analytics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Consultation Earnings</span>
          <p className="text-2xl font-black text-slate-900 mt-1">$1,450.00</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase">Completed Sessions</span>
          <p className="text-2xl font-black text-teal-700 mt-1">29 Patients</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase">Patient Rating</span>
          <p className="text-2xl font-black text-amber-500 mt-1">4.9 / 5.0 ⭐</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase">Per Session Charge</span>
          <p className="text-2xl font-black text-emerald-700 mt-1">${doctor.consultationFee.toFixed(2)}</p>
        </div>
      </div>

      {/* Incoming Patient Consultation Queue */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Video className="w-5 h-5 text-teal-600" />
            <span>Incoming Consultation Patient Queue</span>
          </h3>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
            {sampleAppointments.length} Booked Today
          </span>
        </div>

        <div className="space-y-4">
          {sampleAppointments.map((apt) => (
            <div key={apt.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-base text-slate-900">{apt.patientName}</span>
                  <span className="text-xs font-mono text-slate-500">({apt.id})</span>
                  <span className="bg-amber-100 text-amber-900 text-[10px] px-2 py-0.5 rounded font-bold">{apt.status}</span>
                </div>
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-700">Triage Symptoms:</span> {apt.symptoms}
                </p>
                <p className="text-xs text-slate-400">Scheduled Time: {apt.time}</p>
              </div>

              <div className="flex items-center space-x-3">
                <span className="font-black text-slate-900 text-sm">${apt.fee.toFixed(2)} Fee</span>
                
                <button
                  onClick={() => startConsultationBooking(doctor)}
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-1.5"
                >
                  <Video className="w-4 h-4" />
                  <span>Start HD Consultation</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
