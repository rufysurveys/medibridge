import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Stethoscope, 
  Building2, 
  Award, 
  Hospital, 
  Check, 
  X,
  AlertCircle
} from 'lucide-react';

export default function AdminDashboard() {
  const { 
    pendingProfessionals, 
    approvedProfessionals, 
    approveProfessional, 
    rejectProfessional,
    pendingPharmacies,
    approvedPharmacies,
    approvePharmacy,
    rejectPharmacy
  } = useApp();

  return (
    <div className="space-y-8">
      
      {/* Admin Banner */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold border border-teal-200">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>MediBridge Administrative Verification Desk</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Compliance & <span className="gradient-text">Approval Portal</span>
          </h1>
          <p className="text-slate-600 text-sm max-w-xl font-medium">
            Review submitted medical licenses and pharmacy registrations. Approved providers and pharmacy stores will instantly publish live to the public patient dashboard.
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="text-center">
            <span className="text-[10px] font-bold text-amber-700 uppercase block">Pending Reviews</span>
            <span className="text-xl font-black text-amber-900">{pendingProfessionals.length + pendingPharmacies.length} Items</span>
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div className="text-center">
            <span className="text-[10px] font-bold text-emerald-700 uppercase block">Live Verified</span>
            <span className="text-xl font-black text-emerald-900">{approvedProfessionals.length + approvedPharmacies.length} Live</span>
          </div>
        </div>
      </div>

      {/* 1. Pending Healthcare Professionals Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <Stethoscope className="w-5 h-5 text-teal-600" />
            <h2 className="text-xl font-bold text-slate-900">Pending Doctor & Nurse Registrations</h2>
          </div>
          <span className="bg-amber-100 text-amber-900 text-xs px-3 py-1 rounded-full font-bold border border-amber-300">
            {pendingProfessionals.length} Awaiting Approval
          </span>
        </div>

        {pendingProfessionals.length === 0 ? (
          <div className="py-12 text-center space-y-2 text-slate-400">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
            <p className="font-semibold text-slate-700">No Pending Provider Applications</p>
            <p className="text-xs text-slate-500">All registered doctors and nurses have been verified.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pendingProfessionals.map((prof) => (
              <div 
                key={prof.id} 
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4 shadow-sm hover:border-amber-400 transition-all"
              >
                <div className="flex items-start space-x-4">
                  <img 
                    src={prof.avatar} 
                    alt={prof.name} 
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-300"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">{prof.name}</h3>
                      <span className="bg-amber-100 text-amber-900 text-[10px] px-2 py-0.5 rounded font-bold">
                        Pending Admin
                      </span>
                    </div>
                    <p className="text-xs text-teal-800 font-semibold">{prof.role} • {prof.specialty}</p>
                    <p className="text-[11px] text-slate-500 font-mono">License: {prof.licenseNumber}</p>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1 font-medium">
                  <p><span className="font-bold text-slate-700">Hospital:</span> {prof.hospital || 'Private Telehealth Practice'}</p>
                  <p><span className="font-bold text-slate-700">Experience:</span> {prof.experienceYears} Years</p>
                  <p><span className="font-bold text-slate-700">Consultation Charge:</span> ${prof.consultationFee.toFixed(2)}</p>
                  {prof.bio && <p className="text-[11px] italic text-slate-500 pt-1">"{prof.bio}"</p>}
                </div>

                {/* Approve / Reject Buttons */}
                <div className="pt-2 flex items-center justify-end space-x-3">
                  <button
                    onClick={() => rejectProfessional(prof.id)}
                    className="flex items-center space-x-1 text-xs font-bold text-red-600 hover:text-red-700 px-3 py-2 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>

                  <button
                    onClick={() => approveProfessional(prof.id)}
                    className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm transition-all"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Approve & Publish Live</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Pending Pharmacy Registrations Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-cyan-600" />
            <h2 className="text-xl font-bold text-slate-900">Pending Pharmacy Partner Applications</h2>
          </div>
          <span className="bg-amber-100 text-amber-900 text-xs px-3 py-1 rounded-full font-bold border border-amber-300">
            {pendingPharmacies.length} Awaiting Approval
          </span>
        </div>

        {pendingPharmacies.length === 0 ? (
          <div className="py-12 text-center space-y-2 text-slate-400">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
            <p className="font-semibold text-slate-700">No Pending Pharmacy Applications</p>
            <p className="text-xs text-slate-500">All registered pharmacies have been verified and active.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pendingPharmacies.map((pharma) => (
              <div 
                key={pharma.id} 
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4 shadow-sm hover:border-amber-400 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900">{pharma.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">License: {pharma.licenseNo}</p>
                  </div>
                  <span className="bg-amber-100 text-amber-900 text-[10px] px-2 py-0.5 rounded font-bold">
                    Pending Verification
                  </span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                  <p><span className="font-bold text-slate-700">Address:</span> {pharma.address}</p>
                  <p><span className="font-bold text-slate-700">Phone:</span> {pharma.phone || 'N/A'}</p>
                </div>

                {/* Approve / Reject Buttons */}
                <div className="pt-2 flex items-center justify-end space-x-3">
                  <button
                    onClick={() => rejectPharmacy(pharma.id)}
                    className="flex items-center space-x-1 text-xs font-bold text-red-600 hover:text-red-700 px-3 py-2 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>

                  <button
                    onClick={() => approvePharmacy(pharma.id)}
                    className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm transition-all"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Approve Pharmacy</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
