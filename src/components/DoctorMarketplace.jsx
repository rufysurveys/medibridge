import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Stethoscope, 
  Star, 
  Video, 
  ShieldCheck, 
  Clock, 
  Award, 
  UserPlus, 
  Hospital,
  Bot
} from 'lucide-react';

export default function DoctorMarketplace() {
  const { approvedProfessionals, startConsultationBooking, setIsRegisterProfessionalOpen } = useApp();
  const [roleFilter, setRoleFilter] = useState('All');
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const freeAiDoctor = approvedProfessionals.find(p => p.consultationFee === 0) || approvedProfessionals[0];

  const filteredProfessionals = approvedProfessionals.filter(prof => {
    const matchesRole = roleFilter === 'All' || prof.role === roleFilter;
    const matchesAvailability = !availabilityOnly || prof.isAvailable;
    const matchesSearch = prof.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prof.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prof.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesAvailability && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header & AI Demo Call Highlight */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold border border-teal-200">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>Verified Healthcare Professionals (Admin Approved)</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Consult Board-Certified <span className="gradient-text">Doctors & Nurses</span>
          </h1>
          <p className="text-slate-600 text-sm max-w-2xl font-medium">
            Connect face-to-face with licensed physicians and registered nurses via encrypted HD WebRTC video call. Free to register; applications are verified by Admin before publishing live.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => startConsultationBooking(freeAiDoctor)}
            className="flex items-center space-x-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-md transition-all transform active:scale-95"
          >
            <Bot className="w-4 h-4" />
            <span>Try Free AI Video Call</span>
          </button>

          <button
            onClick={() => setIsRegisterProfessionalOpen(true)}
            className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-4 py-3 rounded-2xl border border-slate-300 transition-all"
          >
            <UserPlus className="w-4 h-4 text-teal-600" />
            <span>Register as Provider</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="w-full md:w-96 relative">
          <input
            type="text"
            placeholder="Search by doctor name, specialty, or hospital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-teal-500 text-slate-900"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setRoleFilter('All')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              roleFilter === 'All' ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Verified Providers ({approvedProfessionals.length})
          </button>

          <button
            onClick={() => setRoleFilter('Doctor')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              roleFilter === 'Doctor' ? 'bg-teal-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Doctors Only
          </button>

          <button
            onClick={() => setRoleFilter('Nurse')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              roleFilter === 'Nurse' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Nurses Only
          </button>

          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer ml-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
            <input
              type="checkbox"
              checked={availabilityOnly}
              onChange={(e) => setAvailabilityOnly(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>Available Now Only</span>
          </label>
        </div>

      </div>

      {/* Grid of Doctors & Nurses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfessionals.map((prof) => (
          <div
            key={prof.id}
            className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
          >
            {/* Top Card Body */}
            <div className="p-6 space-y-5">
              
              <div className="flex items-start space-x-4">
                <div className="relative">
                  <img
                    src={prof.avatar}
                    alt={prof.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100 shadow-sm group-hover:scale-105 transition-transform"
                  />
                  <span 
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                      prof.isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
                    }`}
                    title={prof.isAvailable ? 'Available for Video Consultation' : 'Currently Offline'}
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center space-x-1.5">
                    <h3 className="text-base font-bold text-slate-900 truncate">{prof.name}</h3>
                    <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" title={`Verified License: ${prof.licenseNumber}`} />
                  </div>

                  <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                    prof.role === 'Doctor' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}>
                    {prof.title} • {prof.role}
                  </span>

                  <p className="text-xs text-slate-500 font-medium truncate">{prof.specialty}</p>
                </div>
              </div>

              {/* Bio & Details */}
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                {prof.bio}
              </p>

              {/* Hospital & Experience Stats */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-100">
                <div className="flex items-center space-x-1.5 text-slate-600">
                  <Hospital className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{prof.hospital}</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-600">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  <span>{prof.experienceYears} Yrs Exp.</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 bg-amber-50/60 p-2.5 rounded-xl border border-amber-200/50">
                <div className="flex items-center space-x-1 text-amber-700">
                  <Star className="w-4 h-4 fill-amber-400 stroke-amber-500" />
                  <span className="font-bold">{prof.rating}</span>
                  <span className="text-slate-500 font-normal">({prof.reviewsCount} reviews)</span>
                </div>
                <div className="flex items-center space-x-1 text-emerald-700 font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Verified License</span>
                </div>
              </div>

            </div>

            {/* Bottom Card Footer */}
            <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Consultation Charge</span>
                <span className="text-lg font-black text-slate-900">
                  {prof.consultationFee === 0 ? (
                    <span className="text-teal-700 font-bold">FREE DEMO</span>
                  ) : (
                    `$${prof.consultationFee.toFixed(2)}`
                  )}
                </span>
              </div>

              <button
                onClick={() => startConsultationBooking(prof)}
                disabled={!prof.isAvailable}
                className={`flex items-center space-x-2 font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm ${
                  prof.isAvailable 
                    ? 'bg-teal-600 hover:bg-teal-500 text-white shadow-md' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>{prof.consultationFee === 0 ? 'Free AI Video Call' : 'Consult HD Video'}</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
