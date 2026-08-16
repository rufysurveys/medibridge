import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Heart, 
  FileText, 
  Pill, 
  Clock, 
  ShieldCheck, 
  QrCode, 
  PackageCheck, 
  Plus,
  Activity,
  Calendar
} from 'lucide-react';

export default function PatientDashboard() {
  const { currentUser, prescriptions, orders, setActiveTrackingOrder } = useApp();

  return (
    <div className="space-y-8">
      
      {/* Patient Profile Card */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white font-black text-xl flex items-center justify-center shadow-lg">
            {currentUser.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-black text-slate-900">{currentUser.name}</h2>
              <span className="bg-teal-100 text-teal-800 text-xs px-2.5 py-0.5 rounded-full font-bold">Patient ID: {currentUser.id}</span>
            </div>
            <p className="text-xs text-slate-500">{currentUser.email} • {currentUser.phone}</p>
          </div>
        </div>

        {/* Quick Health Vitals Stats */}
        <div className="grid grid-cols-3 gap-4 text-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Age / Gender</span>
            <p className="font-bold text-sm text-slate-900">{currentUser.age} yrs • {currentUser.gender}</p>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Blood Type</span>
            <p className="font-bold text-sm text-red-600">{currentUser.bloodType}</p>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Allergies</span>
            <p className="font-bold text-sm text-amber-700">{currentUser.allergies.join(', ') || 'None'}</p>
          </div>
        </div>
      </div>

      {/* Grid: Prescriptions Wallet (Left), Order History & EHR (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Active Digital Prescriptions Wallet */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <Pill className="w-5 h-5 text-teal-600" />
                <span>Digital Prescriptions Wallet</span>
              </h3>
              <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                {prescriptions.length} Active Rx
              </span>
            </div>

            <div className="space-y-4">
              {prescriptions.map((rx) => (
                <div key={rx.id} className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-5 border border-slate-800 space-y-3 shadow-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-teal-400 uppercase">{rx.id} • Issued {rx.date}</span>
                      <h4 className="font-bold text-base text-white">{rx.medicationName}</h4>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2 py-0.5 rounded font-mono border border-emerald-500/30">
                      {rx.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300 space-y-1 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <p><span className="text-slate-400 font-semibold">Dosage:</span> {rx.dosage}</p>
                    <p><span className="text-slate-400 font-semibold">Duration:</span> {rx.duration}</p>
                    <p><span className="text-slate-400 font-semibold">Prescribed By:</span> {rx.doctorName} ({rx.doctorSpecialty})</p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center space-x-1.5 font-mono">
                      <QrCode className="w-4 h-4 text-teal-400" />
                      <span>{rx.qrCode}</span>
                    </div>
                    <span className="text-emerald-400 font-semibold">Verified Electronic Signature</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Right: Pharmacy Orders & Delivery Tracking History */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <PackageCheck className="w-5 h-5 text-amber-600" />
                <span>Pharmacy Orders & Tracking</span>
              </h3>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                {orders.length} Order(s)
              </span>
            </div>

            <div className="space-y-4">
              {orders.map((ord) => (
                <div key={ord.id} className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-xs font-bold text-slate-500">{ord.id} • {ord.date}</span>
                      <h4 className="font-bold text-sm text-slate-900">{ord.pharmacyName}</h4>
                    </div>
                    <span className="bg-amber-100 text-amber-900 text-xs px-2.5 py-0.5 rounded-full font-bold">
                      {ord.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    {ord.items?.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>• {item.name} (x{item.qty})</span>
                        <span className="font-mono">${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">Total: ${ord.totalCost?.toFixed(2)}</span>

                    <button
                      onClick={() => setActiveTrackingOrder(ord)}
                      className="flex items-center space-x-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-xl transition-all shadow-sm"
                    >
                      <PackageCheck className="w-3.5 h-3.5" />
                      <span>Track Package Live</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
