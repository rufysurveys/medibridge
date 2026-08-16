import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Stethoscope, ShieldCheck, CheckCircle, Clock } from 'lucide-react';

export default function ProfessionalRegisterModal() {
  const { isRegisterProfessionalOpen, setIsRegisterProfessionalOpen, registerProfessional } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    role: 'Doctor',
    title: 'MD',
    specialty: '',
    licenseNumber: '',
    experienceYears: 5,
    consultationFee: 40.00,
    hospital: '',
    bio: '',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isRegisterProfessionalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.specialty || !formData.licenseNumber) return;

    registerProfessional(formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsRegisterProfessionalOpen(false);
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in text-slate-900">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden relative my-8">
        
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Health Professional Registration</h2>
              <p className="text-xs text-slate-500">Free registration • Subject to Admin Credential Verification</p>
            </div>
          </div>

          <button 
            onClick={() => setIsRegisterProfessionalOpen(false)}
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
            <h3 className="text-2xl font-bold text-slate-900">Application Submitted for Admin Approval!</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-bold text-teal-800">{formData.name}</span>. Your license credentials (<span className="font-mono text-xs">{formData.licenseNumber}</span>) have been queued in the **Admin Verification Portal**. 
            </p>
            <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs text-amber-900 font-semibold">
              🛡️ Once approved by the MediBridge Admin, your profile will be published live on the public dashboard.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm max-h-[75vh] overflow-y-auto">
            
            {/* Role & Title */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Professional Role *</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({
                    ...formData, 
                    role: e.target.value,
                    title: e.target.value === 'Doctor' ? 'MD' : 'RN, BSN'
                  })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="Doctor">Doctor (Physician)</option>
                  <option value="Nurse">Registered Nurse (RN)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Title / Honorific</label>
                <input
                  type="text"
                  placeholder="e.g. MD, FACC, BSN, RN"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name & Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Samuel Sterling / Nurse Rebecca Vance"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* Specialty & License */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Medical Specialty *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cardiologist, Neurologist, Triage Nurse"
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Medical License No. *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MDCN-992014"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 font-mono"
                />
              </div>
            </div>

            {/* Experience, Hospital, Consultation Fee */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Experience (Yrs)</label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={formData.experienceYears}
                  onChange={(e) => setFormData({ ...formData, experienceYears: parseInt(e.target.value) || 1 })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Consult Fee ($) *</label>
                <input
                  type="number"
                  step="5"
                  min="0"
                  required
                  value={formData.consultationFee}
                  onChange={(e) => setFormData({ ...formData, consultationFee: parseFloat(e.target.value) || 0 })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 font-bold text-teal-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Primary Hospital</label>
                <input
                  type="text"
                  placeholder="e.g. St. Jude Hospital"
                  value={formData.hospital}
                  onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Professional Bio</label>
              <textarea
                rows="3"
                placeholder="Describe your clinical background, telemedicine care philosophy, and sub-specialties..."
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 text-xs"
              />
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-center space-x-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Note: Registrations are held in pending status until approved by Admin.</span>
            </div>

            {/* Submit Action */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsRegisterProfessionalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold shadow-sm"
              >
                Submit Application for Admin Approval
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
