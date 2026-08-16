import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Building2, ShieldCheck, Clock } from 'lucide-react';

export default function PharmacyRegisterModal() {
  const { isRegisterPharmacyOpen, setIsRegisterPharmacyOpen, registerPharmacy } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    licenseNo: '',
    address: '',
    phone: '',
    openingHours: '08:00 AM - 10:00 PM',
    deliveryAvailable: true,
    coldChainCapable: true
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isRegisterPharmacyOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.licenseNo || !formData.address) return;

    registerPharmacy(formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsRegisterPharmacyOpen(false);
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in text-slate-900">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden relative my-8">
        
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-cyan-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Register Licensed Pharmacy</h2>
              <p className="text-xs text-slate-500">Subject to Admin Credential Verification</p>
            </div>
          </div>

          <button 
            onClick={() => setIsRegisterPharmacyOpen(false)}
            className="p-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto animate-bounce border border-amber-300">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Application Sent to Admin!</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              <span className="font-bold text-cyan-800">{formData.name}</span> (<span className="font-mono text-xs">{formData.licenseNo}</span>) has been submitted for Admin Verification.
            </p>
            <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs text-amber-900 font-semibold">
              🛡️ Once verified by Admin, your pharmacy store will appear on the E-Pharmacy fulfillment network.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Pharmacy Business Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Apex BioPharm Direct"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">License / Registration No. *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. PHARM-99402"
                  value={formData.licenseNo}
                  onChange={(e) => setFormData({ ...formData, licenseNo: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Contact Phone</label>
                <input
                  type="text"
                  placeholder="+1 (800) 555-0199"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Physical Address *</label>
              <input
                type="text"
                required
                placeholder="Street address, city, district"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.deliveryAvailable}
                  onChange={(e) => setFormData({ ...formData, deliveryAvailable: e.target.checked })}
                  className="rounded text-cyan-600 focus:ring-cyan-500"
                />
                <span>Enable Home Delivery Logistics Integration</span>
              </label>

              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.coldChainCapable}
                  onChange={(e) => setFormData({ ...formData, coldChainCapable: e.target.checked })}
                  className="rounded text-cyan-600 focus:ring-cyan-500"
                />
                <span>Cold-Chain Storage Capable (Insulin, Biologicals)</span>
              </label>
            </div>

            {/* Submit Action */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsRegisterPharmacyOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-bold shadow-sm"
              >
                Submit Pharmacy for Admin Approval
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
