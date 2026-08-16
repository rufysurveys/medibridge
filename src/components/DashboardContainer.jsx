import React from 'react';
import { useApp } from '../context/AppContext';
import PatientDashboard from './PatientDashboard';
import DoctorDashboard from './DoctorDashboard';
import PharmacyDashboard from './PharmacyDashboard';
import AdminDashboard from './AdminDashboard';
import { UserCheck, Stethoscope, Building2, ShieldCheck } from 'lucide-react';

export default function DashboardContainer() {
  const { currentRole, setCurrentRole, pendingProfessionals, pendingPharmacies } = useApp();

  const totalPending = pendingProfessionals.length + pendingPharmacies.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Role Switcher Toolbar */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200 flex items-center justify-between gap-2 max-w-3xl mx-auto shadow-sm">
        <button
          onClick={() => setCurrentRole('patient')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
            currentRole === 'patient' 
              ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm' 
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Patient Portal</span>
        </button>

        <button
          onClick={() => setCurrentRole('professional')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
            currentRole === 'professional' 
              ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm' 
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Stethoscope className="w-4 h-4" />
          <span>Doctor/Nurse Portal</span>
        </button>

        <button
          onClick={() => setCurrentRole('pharmacy')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
            currentRole === 'pharmacy' 
              ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm' 
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Pharmacy Portal</span>
        </button>

        <button
          onClick={() => setCurrentRole('admin')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all relative ${
            currentRole === 'admin' 
              ? 'bg-slate-900 text-white shadow-sm' 
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-teal-500" />
          <span>Admin Portal</span>
          {totalPending > 0 && (
            <span className="bg-amber-500 text-slate-950 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow">
              {totalPending}
            </span>
          )}
        </button>
      </div>

      {/* Render Portal View based on active role */}
      {currentRole === 'patient' && <PatientDashboard />}
      {currentRole === 'professional' && <DoctorDashboard />}
      {currentRole === 'pharmacy' && <PharmacyDashboard />}
      {currentRole === 'admin' && <AdminDashboard />}

    </div>
  );
}
