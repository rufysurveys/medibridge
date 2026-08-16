// Mock Initial Data for MediBridge Platform

export const INITIAL_HEALTH_PROFESSIONALS = [
  {
    id: "doc-000-free",
    name: "Dr. MediBridge Free Demo Specialist",
    role: "Doctor",
    specialty: "Telehealth Demo & Virtual Care",
    title: "MD, Telehealth Lead",
    licenseNumber: "DEMO-FREE-2026",
    experienceYears: 15,
    consultationFee: 0.00, // FREE CONSULTATION
    rating: 5.0,
    reviewsCount: 500,
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80",
    isAvailable: true,
    hospital: "MediBridge Demonstration Center",
    bio: "FREE DEMO CONSULTANT. Click 'Free Video Call' to instantly experience HD WebRTC Video Calling without any charges.",
    education: "MediBridge Innovation Lab",
    languages: ["English", "Spanish", "French"]
  },
  {
    id: "doc-101",
    name: "Dr. Alexander Vance",
    role: "Doctor",
    specialty: "Cardiologist & Internal Medicine",
    title: "MD, FACC",
    licenseNumber: "MDCN-884920",
    experienceYears: 14,
    consultationFee: 50.00,
    rating: 4.9,
    reviewsCount: 128,
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&auto=format&fit=crop&q=80",
    isAvailable: true,
    hospital: "St. Jude Heart Institute",
    bio: "Board-certified cardiologist specializing in preventive cardiology, hypertension, and telehealth consultations.",
    education: "Johns Hopkins School of Medicine",
    languages: ["English", "Spanish"]
  },
  {
    id: "doc-102",
    name: "Dr. Elena Rostova",
    role: "Doctor",
    specialty: "Neurologist & Headache Specialist",
    title: "MD, PhD",
    licenseNumber: "MDCN-773104",
    experienceYears: 10,
    consultationFee: 45.00,
    rating: 4.85,
    reviewsCount: 94,
    avatar: "https://images.unsplash.com/photo-1594824813566-88855ce78347?w=300&auto=format&fit=crop&q=80",
    isAvailable: true,
    hospital: "NeuroCare Global Center",
    bio: "Passionate about treating complex migraines, nerve disorders, and dizziness using evidence-based digital health diagnostics.",
    education: "Harvard Medical School",
    languages: ["English", "Russian", "French"]
  },
  {
    id: "nurse-201",
    name: "Nurse Sarah Jenkins",
    role: "Nurse",
    specialty: "Senior Clinical Nurse Specialist",
    title: "BSN, RN, CCRN",
    licenseNumber: "NMC-994821",
    experienceYears: 8,
    consultationFee: 0.00, // FREE FOR DEMO
    rating: 4.92,
    reviewsCount: 210,
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=80",
    isAvailable: true,
    hospital: "MediBridge Rapid Response Team",
    bio: "Expert in symptom triage, post-op patient care monitoring, chronic illness lifestyle management, and wellness coaching.",
    education: "Columbia University School of Nursing",
    languages: ["English"]
  },
  {
    id: "doc-103",
    name: "Dr. Marcus Thorne",
    role: "Doctor",
    specialty: "General Practitioner / Primary Care",
    title: "MD",
    licenseNumber: "MDCN-662910",
    experienceYears: 16,
    consultationFee: 35.00,
    rating: 5.0,
    reviewsCount: 312,
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80",
    isAvailable: true,
    hospital: "Apex Family Medicine",
    bio: "Dedicated family physician treating acute respiratory infections, flu, digestive problems, and metabolic health.",
    education: "Oxford Medical Sciences Division",
    languages: ["English", "German"]
  },
  {
    id: "doc-104",
    name: "Dr. Amara Eze",
    role: "Doctor",
    specialty: "Dermatologist & Skin Health",
    title: "MD, FAAD",
    licenseNumber: "MDCN-551029",
    experienceYears: 9,
    consultationFee: 40.00,
    rating: 4.78,
    reviewsCount: 86,
    avatar: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&auto=format&fit=crop&q=80",
    isAvailable: false,
    hospital: "Dermatology Specialist Clinic",
    bio: "Expert skin care telehealth consultant for eczema, allergic reactions, acne vulgaris, and suspicious lesion evaluations.",
    education: "Stanford University School of Medicine",
    languages: ["English", "Igbo"]
  }
];

export const INITIAL_PHARMACIES = [
  {
    id: "pharma-01",
    name: "MediExpress Central Pharmacy",
    licenseNo: "PHARM-99402",
    address: "45 Healthcare Boulevard, Central City",
    rating: 4.9,
    distanceKm: 2.4,
    deliveryAvailable: true,
    estimatedMinutes: 30,
    coldChainCapable: true,
    phone: "+1 (800) 555-MEDS",
    openingHours: "Open 24/7"
  },
  {
    id: "pharma-02",
    name: "Horizon Wellness Chemists",
    licenseNo: "PHARM-88311",
    address: "102 Northern Plaza, Suite 4",
    rating: 4.8,
    distanceKm: 5.8,
    deliveryAvailable: true,
    estimatedMinutes: 45,
    coldChainCapable: true,
    phone: "+1 (800) 555-HORIZON",
    openingHours: "07:00 AM - 11:00 PM"
  },
  {
    id: "pharma-03",
    name: "Apex BioPharm Direct",
    licenseNo: "PHARM-77290",
    address: "18 Westside Innovation Hub",
    rating: 5.0,
    distanceKm: 9.1,
    deliveryAvailable: true,
    estimatedMinutes: 25,
    coldChainCapable: true,
    phone: "+1 (800) 555-APEX",
    openingHours: "Open 24/7 (Express Drone & Courier)"
  }
];

export const INITIAL_MEDICATIONS = [
  {
    id: "med-01",
    name: "Amoxicillin 500mg (21 Capsules)",
    category: "Antibiotics",
    price: 14.99,
    weightKg: 0.15,
    requiresPrescription: true,
    pharmacyId: "pharma-01",
    pharmacyName: "MediExpress Central Pharmacy",
    inStock: true,
    stockQuantity: 150,
    description: "Broad-spectrum penicillin antibiotic used to treat bacterial respiratory and ear infections.",
    dosageGuide: "Take 1 capsule 3 times daily after meals for 7 days as prescribed."
  },
  {
    id: "med-02",
    name: "Paracetamol Extra 500mg (20 Tablets)",
    category: "Pain Relief & Fever",
    price: 5.99,
    weightKg: 0.10,
    requiresPrescription: false,
    pharmacyId: "pharma-01",
    pharmacyName: "MediExpress Central Pharmacy",
    inStock: true,
    stockQuantity: 500,
    description: "Fast-acting analgesic and antipyretic for effective headache, fever, and bodily aches reduction.",
    dosageGuide: "1-2 tablets every 6 hours as needed. Max 8 tablets in 24 hours."
  },
  {
    id: "med-03",
    name: "Ibuprofen 400mg Ultra (16 Liqui-Gels)",
    category: "Anti-Inflammatory",
    price: 7.49,
    weightKg: 0.12,
    requiresPrescription: false,
    pharmacyId: "pharma-02",
    pharmacyName: "Horizon Wellness Chemists",
    inStock: true,
    stockQuantity: 320,
    description: "NSAID providing fast relief from inflammation, joint stiffness, and migraine symptoms.",
    dosageGuide: "Take 1 tablet with water after food."
  },
  {
    id: "med-04",
    name: "Cetirizine Hydrochloride 10mg (30 Tabs)",
    category: "Allergy Care",
    price: 8.99,
    weightKg: 0.08,
    requiresPrescription: false,
    pharmacyId: "pharma-01",
    pharmacyName: "MediExpress Central Pharmacy",
    inStock: true,
    stockQuantity: 240,
    description: "24-Hour non-drowsy allergy relief for hives, hay fever, and allergic rhinitis symptoms.",
    dosageGuide: "1 tablet daily."
  },
  {
    id: "med-05",
    name: "Salbutamol Inhaler 100mcg (200 Doses)",
    category: "Respiratory & Asthma",
    price: 24.99,
    weightKg: 0.25,
    requiresPrescription: true,
    pharmacyId: "pharma-03",
    pharmacyName: "Apex BioPharm Direct",
    inStock: true,
    stockQuantity: 85,
    description: "Quick-relief bronchodilator inhaler for sudden asthma tightness or bronchospasm.",
    dosageGuide: "1-2 puffs as required for acute bronchospasm."
  },
  {
    id: "med-06",
    name: "Vitamin C 1000mg + Zinc Effervescent (20 Tabs)",
    category: "Immune Boosters",
    price: 12.99,
    weightKg: 0.20,
    requiresPrescription: false,
    pharmacyId: "pharma-02",
    pharmacyName: "Horizon Wellness Chemists",
    inStock: true,
    stockQuantity: 410,
    description: "High-potency immune support formula for cold recovery and cellular health.",
    dosageGuide: "Dissolve 1 tablet in a glass of water daily."
  }
];

export const INITIAL_ORDERS = [
  {
    id: "ORD-99824",
    date: "2026-08-13",
    customerName: "Jane Doe (Patient)",
    pharmacyName: "MediExpress Central Pharmacy",
    items: [
      { name: "Paracetamol Extra 500mg", qty: 2, price: 5.99 },
      { name: "Vitamin C 1000mg + Zinc", qty: 1, price: 12.99 }
    ],
    subtotal: 24.97,
    shippingCost: 4.80,
    totalCost: 29.77,
    status: "In Transit",
    deliveryAddress: "742 Evergreen Terrace, Central District",
    estimatedDelivery: "30 mins",
    trackingSteps: [
      { title: "Order Confirmed", time: "16:30 PM", completed: true },
      { title: "Packed by Pharmacy", time: "16:42 PM", completed: true },
      { title: "Out for Delivery", time: "16:55 PM", completed: true },
      { title: "Delivered to Doorstep", time: "Pending", completed: false }
    ],
    driverInfo: {
      name: "Marcus Speed (MediRider)",
      phone: "+1 555-0192",
      vehicle: "Honda Electric Scooter (Plate: MEDI-882)",
      rating: 4.95,
      lat: 60
    }
  }
];
