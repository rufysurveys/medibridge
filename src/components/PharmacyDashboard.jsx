import React from 'react';
import { useApp } from '../context/AppContext';
import { Building2, PackageCheck, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function PharmacyDashboard() {
  const { pharmacies, orders, setActiveTrackingOrder } = useApp();

  const pharmacy = pharmacies[0] || {
    name: "MediExpress Central Pharmacy",
    licenseNo: "PHARM-99402",
    address: "45 Healthcare Boulevard, Central City",
    rating: 4.9
  };

  return (
    <div className="space-y-8">
      
      {/* Pharmacy Header Banner */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold flex items-center justify-center shadow-lg">
            <Building2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-black text-white">{pharmacy.name}</h2>
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-xs text-slate-400">{pharmacy.address} • License: {pharmacy.licenseNo}</p>
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-right">
          <span className="text-xs text-slate-400 block">Fulfillment Hub Rating</span>
          <span className="text-lg font-black text-amber-400">⭐ {pharmacy.rating} / 5.0</span>
        </div>
      </div>

      {/* Incoming Prescription Fulfillment Orders */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Truck className="w-5 h-5 text-cyan-600" />
            <span>Pharmacy Dispatch Queue</span>
          </h3>
          <span className="text-xs font-bold text-cyan-700 bg-cyan-50 px-2.5 py-1 rounded-full">
            {orders.length} Order(s) Received
          </span>
        </div>

        <div className="space-y-4">
          {orders.map((ord) => (
            <div key={ord.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900">{ord.id}</span>
                  <span className="text-xs text-slate-500">• Customer: {ord.customerName}</span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded font-bold">{ord.status}</span>
                </div>

                <div className="text-xs text-slate-600 space-y-0.5">
                  {ord.items?.map((item, idx) => (
                    <p key={idx}>• {item.name} (Qty: {item.qty})</p>
                  ))}
                </div>
                <p className="text-xs text-slate-400">Delivery Address: {ord.deliveryAddress}</p>
              </div>

              <div className="flex items-center space-x-3">
                <span className="font-black text-slate-900 text-sm">${ord.totalCost?.toFixed(2)}</span>

                <button
                  onClick={() => setActiveTrackingOrder(ord)}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center space-x-1.5"
                >
                  <PackageCheck className="w-4 h-4 text-amber-400" />
                  <span>Dispatch & Track Courier</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
