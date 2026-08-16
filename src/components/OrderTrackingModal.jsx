import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  PackageCheck, 
  Truck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Building2, 
  X, 
  Navigation
} from 'lucide-react';

export default function OrderTrackingModal() {
  const { activeTrackingOrder, setActiveTrackingOrder } = useApp();
  const [progressPercent, setProgressPercent] = useState(65);

  useEffect(() => {
    if (!activeTrackingOrder) return;
    
    // Simulate live movement along delivery route
    const interval = setInterval(() => {
      setProgressPercent(prev => (prev >= 95 ? 20 : prev + 2));
    }, 2000);

    return () => clearInterval(interval);
  }, [activeTrackingOrder]);

  if (!activeTrackingOrder) return null;

  const order = activeTrackingOrder;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden relative my-8 text-slate-900">
        
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center">
              <PackageCheck className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold text-slate-900">Live Prescription Order Tracking</h2>
                <span className="bg-amber-100 text-amber-900 text-[10px] px-2 py-0.5 rounded font-mono font-bold border border-amber-200">
                  {order.id}
                </span>
              </div>
              <p className="text-xs text-slate-500">Real-time GPS dispatch monitor</p>
            </div>
          </div>

          <button 
            onClick={() => setActiveTrackingOrder(null)}
            className="p-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Simulated Map Canvas */}
          <div className="relative h-64 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 p-4 shadow-inner flex flex-col justify-between">
            {/* Grid pattern background */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:16px_16px]"></div>

            {/* Map Top Bar */}
            <div className="relative z-10 flex justify-between items-center bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200 text-xs shadow-sm">
              <div className="flex items-center space-x-2 text-teal-700 font-bold">
                <Navigation className="w-4 h-4 animate-spin text-teal-600" />
                <span>Live Dispatch Route</span>
              </div>
              <div className="text-amber-700 font-bold font-mono">
                ETA: ~{order.estimatedDelivery}
              </div>
            </div>

            {/* Live Progress Line with Pins */}
            <div className="relative z-10 my-auto px-8">
              <div className="relative w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>

              {/* Pharmacy Pin */}
              <div className="absolute left-6 -top-4 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-md">
                  <Building2 className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-slate-700 mt-1 bg-white px-1.5 py-0.5 rounded shadow-sm border border-slate-200">Pharmacy</span>
              </div>

              {/* Moving Courier Pin */}
              <div 
                className="absolute -top-5 flex flex-col items-center transition-all duration-500"
                style={{ left: `calc(${progressPercent}% - 12px)` }}
              >
                <div className="relative">
                  <div className="radar-ping"></div>
                  <div className="w-9 h-9 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg border-2 border-white">
                    <Truck className="w-5 h-5" />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-amber-900 mt-1 bg-amber-100 px-1.5 py-0.5 rounded font-mono border border-amber-300">Courier</span>
              </div>

              {/* Patient Pin */}
              <div className="absolute right-6 -top-4 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-slate-700 mt-1 bg-white px-1.5 py-0.5 rounded shadow-sm border border-slate-200">Destination</span>
              </div>
            </div>

            {/* Rider Info Bar */}
            <div className="relative z-10 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-900 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 font-bold">
                  🏍️
                </div>
                <div>
                  <p className="font-bold text-slate-900">{order.driverInfo?.name || 'MediCourier Rider'}</p>
                  <p className="text-[11px] text-slate-500">{order.driverInfo?.vehicle}</p>
                </div>
              </div>

              <a 
                href={`tel:${order.driverInfo?.phone}`}
                className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg font-bold transition-all shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Driver</span>
              </a>
            </div>

          </div>

          {/* Timeline */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Tracking Timeline Status</h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              {order.trackingSteps?.map((step, index) => (
                <div 
                  key={index}
                  className={`p-3 rounded-xl border space-y-1 ${
                    step.completed 
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold' 
                      : 'bg-white border-slate-200 text-slate-400'
                  }`}
                >
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className={`w-4 h-4 ${step.completed ? 'text-emerald-600' : 'text-slate-300'}`} />
                    <span className="font-bold">{step.title}</span>
                  </div>
                  <p className="text-[11px] opacity-75">{step.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Summary */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Cost Summary Breakdown</h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Dispatched Pharmacy:</span>
                <span className="font-bold text-slate-900">{order.pharmacyName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Delivery Address:</span>
                <span className="font-semibold text-slate-800">{order.deliveryAddress}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Medications Subtotal:</span>
                <span className="font-mono text-slate-900">${order.subtotal?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Calculated Freight & Shipping Fee:</span>
                <span className="font-mono text-emerald-700 font-bold">${order.shippingCost?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 font-black text-base text-slate-900">
                <span>Grand Total Paid:</span>
                <span className="text-emerald-700">${order.totalCost?.toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
