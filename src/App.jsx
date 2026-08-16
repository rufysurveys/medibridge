import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import SymptomChecker from './components/SymptomChecker';
import DoctorMarketplace from './components/DoctorMarketplace';
import PharmacyMarketplace from './components/PharmacyMarketplace';
import DashboardContainer from './components/DashboardContainer';
import ProfessionalRegisterModal from './components/ProfessionalRegisterModal';
import PharmacyRegisterModal from './components/PharmacyRegisterModal';
import VideoCallModal from './components/VideoCallModal';
import PaymentModal from './components/PaymentModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import { HeartPulse, ShieldCheck, PhoneCall, Sparkles, AlertTriangle } from 'lucide-react';

function MainContent() {
  const [activeTab, setActiveTab] = useState('symptom-checker');
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-teal-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main View Router */}
      <main className="flex-1 pb-16">
        {activeTab === 'symptom-checker' && <SymptomChecker onConsultDoctor={() => setActiveTab('doctors')} />}
        {activeTab === 'doctors' && <DoctorMarketplace />}
        {activeTab === 'pharmacy' && <PharmacyMarketplace isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />}
        {activeTab === 'dashboard' && <DashboardContainer />}
      </main>

      {/* Global Modals */}
      <ProfessionalRegisterModal />
      <PharmacyRegisterModal />
      <VideoCallModal />
      <PaymentModal />
      <OrderTrackingModal />

      {/* Light Ash Footer */}
      <footer className="bg-slate-100 text-slate-800 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center">
                <HeartPulse className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <span className="text-xl font-black text-slate-900">Medi<span className="text-teal-600">Bridge</span></span>
                <p className="text-xs text-slate-500 font-medium">Smart Telemedicine & Diagnostics Platform</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
              <span className="flex items-center space-x-1 text-teal-700">
                <ShieldCheck className="w-4 h-4" />
                <span>256-Bit Encrypted WebRTC</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1 text-cyan-700">
                <Sparkles className="w-4 h-4" />
                <span>AI Symptom Predictor</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1 text-amber-700">
                <PhoneCall className="w-4 h-4" />
                <span>24/7 Clinical Support</span>
              </span>
            </div>
          </div>

          <div className="text-center text-xs text-slate-500 space-y-2">
            <p className="font-semibold">© {new Date().getFullYear()} MediBridge Health Technologies Inc. All rights reserved.</p>
            <p className="max-w-3xl mx-auto text-[11px] leading-relaxed">
              ⚠️ MediBridge is a digital health triage software. AI diagnostic predictions are intended for clinical guidance. AI recommendations are liable to mistakes; consulting a human physician is recommended for official diagnosis and treatment.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
