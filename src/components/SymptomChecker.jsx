import React, { useState } from 'react';
import { CATEGORIZED_SYMPTOMS, predictConditionsFromSymptoms } from '../data/symptomDb';
import { useApp } from '../context/AppContext';
import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Stethoscope, 
  RotateCcw, 
  Pill, 
  Search, 
  Sparkles, 
  Thermometer, 
  Check,
  Bot
} from 'lucide-react';

export default function SymptomChecker({ onConsultDoctor }) {
  const { professionals, startConsultationBooking } = useApp();
  const [selectedSymptoms, setSelectedSymptoms] = useState(['fever', 'headache', 'fatigue']);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [predictions, setPredictions] = useState(() => predictConditionsFromSymptoms(['fever', 'headache', 'fatigue']));
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Toggle symptom selection
  const toggleSymptom = (symptomId) => {
    let updated;
    if (selectedSymptoms.includes(symptomId)) {
      updated = selectedSymptoms.filter(id => id !== symptomId);
    } else {
      updated = [...selectedSymptoms, symptomId];
    }
    setSelectedSymptoms(updated);
  };

  // Run prediction engine
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const results = predictConditionsFromSymptoms(selectedSymptoms);
      setPredictions(results);
      setIsAnalyzing(false);
    }, 500);
  };

  const handleReset = () => {
    setSelectedSymptoms([]);
    setPredictions([]);
  };

  // Filter symptoms list
  const allSymptomItems = Object.entries(CATEGORIZED_SYMPTOMS).flatMap(([category, items]) => 
    items.map(item => ({ ...item, category }))
  );

  const filteredSymptoms = allSymptomItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Light Ash Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-100 via-white to-slate-100 border border-slate-200 p-8 md:p-12 overflow-hidden shadow-sm">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-teal-600" />
            <span>MediBridge AI Symptom Diagnostic Engine</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Select Your Symptoms. <br />
            <span className="gradient-text">Predict & Triage Instantly.</span>
          </h1>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-medium">
            Select reported symptoms to estimate diagnostic probabilities, triage urgency risk, immediate self-care advice, and direct consultation with matched healthcare providers.
          </p>
        </div>
      </div>

      {/* Main Grid: Left Selector, Right Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Symptom Database (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-teal-600" />
                  <span>Symptom Database</span>
                </h2>
                <p className="text-xs text-slate-500">Tap to select all symptoms you are currently experiencing</p>
              </div>

              {selectedSymptoms.length > 0 && (
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-1.5 text-xs text-slate-500 hover:text-red-600 font-semibold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear All ({selectedSymptoms.length})</span>
                </button>
              )}
            </div>

            {/* Search & Filter Bar */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search symptoms (e.g. fever, headache, cough)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-900"
                />
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  onClick={() => setActiveCategory('All')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === 'All'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All Categories
                </button>
                {Object.keys(CATEGORIZED_SYMPTOMS).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      activeCategory === cat
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Symptom Selection Tags Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
              {filteredSymptoms.map((symptom) => {
                const isSelected = selectedSymptoms.includes(symptom.id);
                return (
                  <div
                    key={symptom.id}
                    onClick={() => toggleSymptom(symptom.id)}
                    className={`cursor-pointer rounded-2xl p-3.5 border transition-all flex items-start justify-between space-x-3 ${
                      isSelected
                        ? 'bg-teal-50/80 border-teal-500 shadow-sm ring-2 ring-teal-500/20'
                        : 'bg-slate-50/80 border-slate-200 hover:bg-slate-100/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`font-bold text-sm ${isSelected ? 'text-teal-900' : 'text-slate-800'}`}>
                          {symptom.label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{symptom.description}</p>
                    </div>

                    <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                      isSelected ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300 bg-white'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Analyze Action Bar */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500 font-medium">
                Selected: <span className="text-teal-700 font-bold">{selectedSymptoms.length} symptom(s)</span>
              </div>
              <button
                onClick={handleAnalyze}
                disabled={selectedSymptoms.length === 0 || isAnalyzing}
                className="flex items-center space-x-2 bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 disabled:opacity-50 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md transition-all transform active:scale-95"
              >
                <Sparkles className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
                <span>{isAnalyzing ? 'Analyzing AI Database...' : 'Predict Diagnostics'}</span>
              </button>
            </div>

          </div>
        </div>

        {/* Right Column: Predicted Diagnosis (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 text-slate-900 shadow-md border border-slate-200 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="text-xl font-bold flex items-center space-x-2 text-slate-900">
                <Thermometer className="w-5 h-5 text-teal-600" />
                <span>AI Diagnostic Prediction</span>
              </h3>
              <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-mono font-bold">
                {predictions.length} Match(es)
              </span>
            </div>

            {predictions.length === 0 ? (
              <div className="py-12 text-center space-y-4 text-slate-400">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <Activity className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-slate-600">No predictions generated yet</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Select 1 or more symptoms from the database on the left and tap "Predict Diagnostics".
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6 max-h-[600px] overflow-y-auto pr-1">
                {predictions.map((item) => {
                  let badgeBg = "bg-amber-100 text-amber-800 border-amber-300";
                  if (item.urgency === "Emergency") badgeBg = "bg-red-100 text-red-800 border-red-300 animate-pulse";
                  if (item.urgency === "Low") badgeBg = "bg-blue-100 text-blue-800 border-blue-300";

                  return (
                    <div 
                      key={item.id}
                      className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4 shadow-sm hover:border-teal-400 transition-all"
                    >
                      {/* Title & Urgency */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs text-teal-700 font-bold uppercase tracking-wider">{item.category}</span>
                          <h4 className="text-lg font-bold text-slate-900">{item.name}</h4>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-bold border ${badgeBg}`}>
                          {item.urgency} Triage
                        </span>
                      </div>

                      {/* Confidence Match Bar */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500">Predicted AI Match</span>
                          <span className="text-teal-700 font-mono font-bold">{item.matchPercentage}% Confidence</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-teal-500 to-cyan-500 h-full rounded-full transition-all duration-500"
                            style={{ width: `${item.matchPercentage}%` }}
                          ></div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                        {item.description}
                      </p>

                      {/* Immediate Precautions */}
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Recommended Actions:</span>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {item.precautions.map((prec, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                              <span>{prec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Recommended Medications */}
                      {item.recommendedMeds && (
                        <div className="pt-2 flex items-center space-x-2">
                          <Pill className="w-3.5 h-3.5 text-cyan-600" />
                          <span className="text-xs text-slate-500 font-medium">Suggested OTC Meds:</span>
                          <div className="flex flex-wrap gap-1">
                            {item.recommendedMeds.map((med, i) => (
                              <span key={i} className="bg-white text-slate-800 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-slate-200">
                                {med}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Action: Consult Specialist */}
                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                        <div className="text-xs text-slate-500">
                          Specialist: <span className="text-slate-900 font-semibold">{item.requiredSpecialist}</span>
                        </div>

                        <button
                          onClick={() => {
                            const matchedDoc = professionals.find(p => p.isAvailable) || professionals[0];
                            startConsultationBooking(matchedDoc);
                          }}
                          className="flex items-center space-x-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-sm"
                        >
                          <Stethoscope className="w-3.5 h-3.5" />
                          <span>Consult Doctor</span>
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

            <div className="text-center pt-2 border-t border-slate-200">
              <p className="text-[11px] text-slate-500 leading-normal">
                ⚠️ MediBridge AI predictions are for guidance and clinical triage support. AI recommendations are liable to mistakes; consulting a human physician is recommended for official treatment.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
