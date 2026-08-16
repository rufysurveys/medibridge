import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Activity, 
  Stethoscope, 
  ShoppingBag, 
  UserPlus, 
  Building2, 
  Video, 
  UserCheck, 
  HeartPulse,
  Bot
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, setIsCartOpen }) {
  const { 
    currentRole, 
    setCurrentRole, 
    cart,
    approvedProfessionals,
    startConsultationBooking,
    setIsRegisterProfessionalOpen,
    setIsRegisterPharmacyOpen
  } = useApp();

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const freeAiDoctor = approvedProfessionals.find(p => p.consultationFee === 0) || approvedProfessionals[0];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-800 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('symptom-checker')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 via-cyan-600 to-emerald-500 p-0.5 shadow-md group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <HeartPulse className="w-7 h-7 text-teal-600 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-2xl font-black tracking-tight text-slate-900">Medi<span className="text-teal-600">Bridge</span></span>
                <span className="bg-teal-50 text-teal-700 text-xs px-2 py-0.5 rounded-full font-bold border border-teal-200">AI Care</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Smart Telemedicine & Care</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => setActiveTab('symptom-checker')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                activeTab === 'symptom-checker' 
                  ? 'bg-white text-teal-800 shadow-sm border border-slate-200' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Activity className="w-4 h-4 text-teal-600" />
              <span>AI Symptom Predictor</span>
            </button>

            {/* EXPLICIT TAB REQUESTED BY USER */}
            <button
              onClick={() => setActiveTab('doctors')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                activeTab === 'doctors' 
                  ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md' 
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Stethoscope className="w-4 h-4 text-cyan-500" />
              <span>Consult with a Doctor</span>
            </button>

            <button
              onClick={() => setActiveTab('pharmacy')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                activeTab === 'pharmacy' 
                  ? 'bg-white text-teal-800 shadow-sm border border-slate-200' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-emerald-600" />
              <span>E-Pharmacy & Meds</span>
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-white text-teal-800 shadow-sm border border-slate-200' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <UserCheck className="w-4 h-4 text-amber-600" />
              <span>My Portal</span>
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            
            {/* Free AI Video Consultation Call Trigger */}
            <button
              onClick={() => startConsultationBooking(freeAiDoctor)}
              className="flex items-center space-x-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-md transition-all transform hover:scale-105"
              title="Launch free interactive AI Video Consultation Demo"
            >
              <Bot className="w-4 h-4 text-white" />
              <span>🤖 Free AI Video Call</span>
            </button>

            {/* Role Switcher */}
            <div className="relative group hidden lg:block">
              <select
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value)}
                className="bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl px-3 py-2 outline-none cursor-pointer focus:ring-2 focus:ring-teal-500"
              >
                <option value="patient">👤 Patient Mode</option>
                <option value="professional">🩺 Doctor/Nurse Portal</option>
                <option value="pharmacy">💊 Pharmacy Portal</option>
                <option value="admin">🛡️ Admin Portal</option>
              </select>
            </div>

            {/* Register Provider */}
            <button
              onClick={() => setIsRegisterProfessionalOpen(true)}
              className="hidden xl:flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 transition-all"
              title="Register as a Doctor or Nurse"
            >
              <UserPlus className="w-3.5 h-3.5 text-teal-600" />
              <span>Join Provider</span>
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-300 text-slate-700 transition-colors"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-emerald-600" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center justify-around py-2.5 bg-white border-t border-slate-200 text-xs font-medium">
        <button 
          onClick={() => setActiveTab('symptom-checker')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'symptom-checker' ? 'text-teal-700 font-bold' : 'text-slate-500'}`}
        >
          <Activity className="w-4 h-4" />
          <span>Symptoms</span>
        </button>
        <button 
          onClick={() => setActiveTab('doctors')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'doctors' ? 'text-teal-700 font-bold' : 'text-slate-500'}`}
        >
          <Stethoscope className="w-4 h-4" />
          <span>Consult Doctor</span>
        </button>
        <button 
          onClick={() => startConsultationBooking(freeAiDoctor)}
          className="flex flex-col items-center space-y-1 text-teal-700 font-bold"
        >
          <Bot className="w-4 h-4" />
          <span>AI Free Call</span>
        </button>
        <button 
          onClick={() => setActiveTab('pharmacy')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'pharmacy' ? 'text-teal-700 font-bold' : 'text-slate-500'}`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Pharmacy</span>
        </button>
      </div>
    </header>
  );
}
