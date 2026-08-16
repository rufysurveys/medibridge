// MediBridge Symptom & Condition Knowledge Database

export const CATEGORIZED_SYMPTOMS = {
  "General & Systemic": [
    { id: "fever", label: "High Fever", description: "Elevated body temperature above 38°C / 100.4°F" },
    { id: "fatigue", label: "Severe Fatigue", description: "Extreme tiredness, low energy, weakness" },
    { id: "chills", label: "Chills & Shivering", description: "Sudden feeling of coldness with shivering" },
    { id: "sweats", label: "Night Sweats", description: "Drenching sweats while sleeping" },
    { id: "weight_loss", label: "Unexplained Weight Loss", description: "Losing weight without diet changes" }
  ],
  "Respiratory & Chest": [
    { id: "cough_dry", label: "Persistent Dry Cough", description: "Tickly cough without phlegm" },
    { id: "cough_wet", label: "Productive Cough (Phlegm)", description: "Coughing up yellow, green or clear mucus" },
    { id: "shortness_breath", label: "Shortness of Breath", description: "Difficulty breathing or tightness in chest" },
    { id: "chest_pain", label: "Chest Pain / Pressure", description: "Sharp, dull or squeezing sensation in chest" },
    { id: "sore_throat", label: "Sore Throat", description: "Pain, scratchiness or irritation in throat" },
    { id: "wheezing", label: "Wheezing / Strider", description: "High-pitched whistling sound when breathing" }
  ],
  "Head, ENT & Neurological": [
    { id: "headache", label: "Severe Headache", description: "Throbbing, sharp or tension pain in head" },
    { id: "dizziness", label: "Dizziness & Vertigo", description: "Feeling lightheaded, unsteady or spinning" },
    { id: "stiff_neck", label: "Stiff Neck", description: "Inability to touch chin to chest due to stiffness" },
    { id: "blurred_vision", label: "Blurred / Double Vision", description: "Loss of visual sharpness or altered sight" },
    { id: "loss_smell_taste", label: "Loss of Taste / Smell", description: "Anosmia or ageusia" },
    { id: "runny_nose", label: "Nasal Congestion / Runny Nose", description: "Blocked or dripping sinuses" }
  ],
  "Digestive & Abdominal": [
    { id: "nausea", label: "Nausea & Vomiting", description: "Feeling sick to stomach or throwing up" },
    { id: "abdominal_pain", label: "Abdominal Cramps / Pain", description: "Sharp, dull or burning belly pain" },
    { id: "diarrhea", label: "Frequent Diarrhea", description: "Loose, watery bowel movements" },
    { id: "loss_appetite", label: "Loss of Appetite", description: "No desire to eat" },
    { id: "heartburn", label: "Acid Reflux / Heartburn", description: "Burning sensation in chest after meals" }
  ],
  "Musculoskeletal & Skin": [
    { id: "joint_pain", label: "Joint Pain & Swelling", description: "Aching, stiff or inflamed joints" },
    { id: "muscle_aches", label: "Generalized Muscle Aches", description: "Myalgia or soreness across body" },
    { id: "skin_rash", label: "Skin Rash / Itching", description: "Red spots, hives, bumps or irritated skin" },
    { id: "back_pain", label: "Lower Back Pain", description: "Aching or sharp spinal/lumbar pain" }
  ]
};

export const CONDITIONS_DATABASE = [
  {
    id: "acute_bronchitis",
    name: "Acute Bronchitis",
    category: "Respiratory",
    urgency: "Moderate", // Low, Moderate, High, Emergency
    urgencyBadgeColor: "amber",
    requiredSpecialist: "Pulmonologist / General Practitioner",
    matchedSymptoms: ["cough_wet", "shortness_breath", "chest_pain", "fever", "fatigue", "wheezing"],
    minSymptomCount: 2,
    description: "Inflammation of the lining of your bronchial tubes, which carry air to and from your lungs. Usually caused by viral infections.",
    precautions: [
      "Drink plenty of fluids to thin mucus",
      "Rest adequately and use a humidifier",
      "Avoid smoking and airborne irritants"
    ],
    recommendedMeds: ["Paracetamol 500mg", "Salbutamol Inhaler 100mcg"]
  },
  {
    id: "covid_flu_viral",
    name: "Viral Respiratory Infection / Influenza",
    category: "Infectious Disease",
    urgency: "Moderate",
    urgencyBadgeColor: "amber",
    requiredSpecialist: "General Practitioner / Internal Medicine",
    matchedSymptoms: ["fever", "fatigue", "cough_dry", "chills", "muscle_aches", "sore_throat", "loss_smell_taste", "headache"],
    minSymptomCount: 3,
    description: "Contagious respiratory illness caused by influenza or coronavirus family. Characterized by sudden fever, muscle fatigue, and respiratory distress.",
    precautions: [
      "Isolate to prevent spreading infection",
      "Stay hydrated with warm broths and electrolytes",
      "Monitor oxygen levels if shortness of breath occurs"
    ],
    recommendedMeds: ["Paracetamol 500mg", "Vitamin C + Zinc Complex 1000mg", "Cetirizine 10mg"]
  },
  {
    id: "gastroenteritis",
    name: "Acute Gastroenteritis (Stomach Bug)",
    category: "Gastrointestinal",
    urgency: "Moderate",
    urgencyBadgeColor: "amber",
    requiredSpecialist: "Gastroenterologist / General Practitioner",
    matchedSymptoms: ["nausea", "diarrhea", "abdominal_pain", "loss_appetite", "fever", "chills"],
    minSymptomCount: 2,
    description: "Intestinal infection marked by watery diarrhea, abdominal cramps, nausea or vomiting, and sometimes fever.",
    precautions: [
      "Sip Oral Rehydration Salts (ORS) frequently",
      "Eat bland, easy-to-digest foods (BRAT diet: Banana, Rice, Applesauce, Toast)",
      "Avoid dairy, caffeine, and fatty foods until recovered"
    ],
    recommendedMeds: ["Oral Rehydration Salts", "Paracetamol 500mg"]
  },
  {
    id: "migraine_headache",
    name: "Migraine Headache with Aura",
    category: "Neurology",
    urgency: "Low",
    urgencyBadgeColor: "blue",
    requiredSpecialist: "Neurologist",
    matchedSymptoms: ["headache", "nausea", "blurred_vision", "dizziness", "fatigue"],
    minSymptomCount: 2,
    description: "Neurological condition causing throbbing, pulsing pain usually on one side of the head, often accompanied by sensitivity to light and sound.",
    precautions: [
      "Rest in a quiet, dark room",
      "Apply a cold compress to forehead or temples",
      "Avoid known triggers like bright screens, artificial sweeteners, or stress"
    ],
    recommendedMeds: ["Ibuprofen 400mg", "Paracetamol 500mg"]
  },
  {
    id: "hypertension_crisis",
    name: "Severe Cardiac / Hypertensive Distress Warning",
    category: "Cardiology",
    urgency: "Emergency",
    urgencyBadgeColor: "red",
    requiredSpecialist: "Cardiologist (Emergency SOS)",
    matchedSymptoms: ["chest_pain", "shortness_breath", "dizziness", "blurred_vision", "headache", "fatigue"],
    minSymptomCount: 3,
    description: "Critical combination of symptoms that may indicate severe cardiovascular pressure, angina, or acute heart failure requiring immediate medical evaluation.",
    precautions: [
      "DO NOT DRIVE OR EXERT YOURSELF. Sit down in an upright position.",
      "Loosen tight clothing around neck and waist",
      "Call emergency services or click Emergency Consult immediately!"
    ],
    recommendedMeds: ["Immediate Emergency Referral"]
  },
  {
    id: "meningitis_warning",
    name: "Acute Meningeal Inflammation Warning",
    category: "Neurology / Infectious",
    urgency: "Emergency",
    urgencyBadgeColor: "red",
    requiredSpecialist: "Neurologist / Emergency Doctor",
    matchedSymptoms: ["stiff_neck", "fever", "headache", "dizziness", "nausea", "blurred_vision"],
    minSymptomCount: 3,
    description: "High-risk symptom complex involving stiff neck paired with fever and intense headache, which may indicate meningeal irritation.",
    precautions: [
      "Seek emergency medical evaluation at once",
      "Avoid sudden neck movements",
      "Keep lights dim if photophobic"
    ],
    recommendedMeds: ["Hospital Emergency Triage"]
  },
  {
    id: "allergic_rhinitis",
    name: "Allergic Rhinitis & Sinusitis",
    category: "Allergy & ENT",
    urgency: "Low",
    urgencyBadgeColor: "blue",
    requiredSpecialist: "ENT Specialist / Allergist",
    matchedSymptoms: ["runny_nose", "sore_throat", "headache", "cough_dry", "fatigue"],
    minSymptomCount: 2,
    description: "Inflammation of nasal passages caused by airborne allergens like pollen, dust mites, or pet dander.",
    precautions: [
      "Use saline nasal sprays to flush passages",
      "Keep windows closed during high pollen counts",
      "Take non-drowsy antihistamines"
    ],
    recommendedMeds: ["Cetirizine 10mg", "Saline Nasal Mist"]
  },
  {
    id: "dermatitis_eczema",
    name: "Contact Dermatitis / Skin Allergy",
    category: "Dermatology",
    urgency: "Low",
    urgencyBadgeColor: "blue",
    requiredSpecialist: "Dermatologist",
    matchedSymptoms: ["skin_rash", "muscle_aches", "fatigue"],
    minSymptomCount: 1,
    description: "Red, itchy skin rash caused by direct contact with a substance or an allergic reaction.",
    precautions: [
      "Avoid scratching to prevent secondary bacterial infection",
      "Apply soothing calamine or aloe vera gel",
      "Identify and eliminate contact allergen (soaps, detergents, plants)"
    ],
    recommendedMeds: ["Cetirizine 10mg", "Hydrocortisone Cream"]
  }
];

export function predictConditionsFromSymptoms(selectedSymptomIds) {
  if (!selectedSymptomIds || selectedSymptomIds.length === 0) return [];

  const results = CONDITIONS_DATABASE.map(condition => {
    const matches = condition.matchedSymptoms.filter(s => selectedSymptomIds.includes(s));
    const matchCount = matches.length;
    const totalPossible = condition.matchedSymptoms.length;
    const matchPercentage = Math.round((matchCount / totalPossible) * 100);

    return {
      ...condition,
      matchedSymptomCount: matchCount,
      matchedSymptomIds: matches,
      matchPercentage: Math.min(98, Math.max(25, Math.round((matchCount / selectedSymptomIds.length) * 60 + (matchCount / totalPossible) * 40)))
    };
  })
  .filter(item => item.matchedSymptomCount >= item.minSymptomCount)
  .sort((a, b) => b.matchPercentage - a.matchPercentage);

  return results;
}
