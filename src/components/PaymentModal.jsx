import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, Lock, ShieldCheck, X, Video, DollarSign, Wallet, CheckCircle } from 'lucide-react';

export default function PaymentModal() {
  const { isPaymentModalOpen, setIsPaymentModalOpen, pendingConsultDoctor, launchVideoRoom, currentUser } = useApp();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isPaymentModalOpen || !pendingConsultDoctor) return null;

  const doctor = pendingConsultDoctor;

  const handlePay = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      launchVideoRoom(doctor);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden relative my-8">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Consultation Checkout</h2>
              <p className="text-xs text-slate-400">Secure 256-Bit Encrypted Payment</p>
            </div>
          </div>

          <button 
            onClick={() => setIsPaymentModalOpen(false)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handlePay} className="p-6 space-y-5">
          
          {/* Provider Summary Card */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center space-x-3">
            <img 
              src={doctor.avatar} 
              alt={doctor.name} 
              className="w-12 h-12 rounded-xl object-cover border border-slate-300"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm text-slate-900 truncate">{doctor.name}</h3>
              <p className="text-xs text-slate-500 truncate">{doctor.specialty}</p>
              <span className="text-[10px] font-bold text-teal-700">Fee: ${doctor.consultationFee.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase">Select Payment Method</label>
            
            <div className="grid grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'card' ? 'bg-slate-900 border-slate-900 text-white font-bold shadow-md' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                💳 Card
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('wallet')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'wallet' ? 'bg-slate-900 border-slate-900 text-white font-bold shadow-md' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                👛 Wallet (${currentUser.walletBalance})
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('apple')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'apple' ? 'bg-slate-900 border-slate-900 text-white font-bold shadow-md' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                🍏 Pay
              </button>
            </div>
          </div>

          {/* Card Mock Input Fields */}
          {paymentMethod === 'card' && (
            <div className="space-y-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Cardholder Name</label>
                <input
                  type="text"
                  defaultValue={currentUser.name}
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Card Number</label>
                <input
                  type="text"
                  defaultValue="4532 •••• •••• 8892"
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-teal-500 font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Expiry</label>
                  <input
                    type="text"
                    defaultValue="08 / 28"
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-teal-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">CVV</label>
                  <input
                    type="password"
                    defaultValue="882"
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-teal-500 font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Fee Total */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-slate-900">
            <span className="text-xs font-bold text-slate-600">Total Consultation Fee:</span>
            <span className="text-xl font-black text-teal-700">${doctor.consultationFee.toFixed(2)}</span>
          </div>

          {/* Pay Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-sm rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <span>Processing Payment Gateway...</span>
            ) : (
              <>
                <Video className="w-4 h-4" />
                <span>Pay ${doctor.consultationFee.toFixed(2)} & Launch HD Video Call</span>
              </>
            )}
          </button>

          <p className="text-[10px] text-slate-400 text-center flex items-center justify-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Money-back Guarantee if consultation is canceled by provider.</span>
          </p>

        </form>

      </div>
    </div>
  );
}
