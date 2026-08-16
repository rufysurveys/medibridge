import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_HEALTH_PROFESSIONALS, INITIAL_PHARMACIES, INITIAL_MEDICATIONS, INITIAL_ORDERS } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Current active portal mode: 'patient' | 'professional' | 'pharmacy' | 'admin'
  const [currentRole, setCurrentRole] = useState('patient');

  // Currently logged in user profile
  const [currentUser, setCurrentUser] = useState({
    id: 'user-001',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 234-5678',
    age: 32,
    gender: 'Female',
    bloodType: 'O+',
    allergies: ['Penicillin'],
    address: '742 Evergreen Terrace, Central District',
    walletBalance: 250.00
  });

  // Stateful lists with approval statuses
  const [professionals, setProfessionals] = useState(() => {
    const saved = localStorage.getItem('medibridge_professionals');
    if (saved) return JSON.parse(saved);
    // Set initial mock items as Approved
    return INITIAL_HEALTH_PROFESSIONALS.map(p => ({ ...p, status: 'Approved' }));
  });

  const [pharmacies, setPharmacies] = useState(() => {
    const saved = localStorage.getItem('medibridge_pharmacies');
    if (saved) return JSON.parse(saved);
    return INITIAL_PHARMACIES.map(p => ({ ...p, status: 'Approved' }));
  });

  const [medications, setMedications] = useState(() => {
    const saved = localStorage.getItem('medibridge_medications');
    return saved ? JSON.parse(saved) : INITIAL_MEDICATIONS;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('medibridge_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  // Patient prescriptions wallet
  const [prescriptions, setPrescriptions] = useState([
    {
      id: 'RX-9011',
      date: '2026-08-10',
      doctorName: 'Dr. Alexander Vance',
      doctorSpecialty: 'Cardiologist',
      diagnosis: 'Hypertension Stage 1 Triage',
      medicationName: 'Amoxicillin 500mg',
      dosage: '1 capsule 3x daily after meals',
      duration: '7 Days',
      status: 'Active',
      qrCode: 'RX-VERIFIED-9011'
    }
  ]);

  // Cart State
  const [cart, setCart] = useState([]);
  
  // Video Call State
  const [activeConsultation, setActiveConsultation] = useState(null);

  // Modal triggers
  const [isRegisterProfessionalOpen, setIsRegisterProfessionalOpen] = useState(false);
  const [isRegisterPharmacyOpen, setIsRegisterPharmacyOpen] = useState(false);
  const [pendingConsultDoctor, setPendingConsultDoctor] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState(null);

  // Auto-persist to localStorage
  useEffect(() => {
    localStorage.setItem('medibridge_professionals', JSON.stringify(professionals));
  }, [professionals]);

  useEffect(() => {
    localStorage.setItem('medibridge_pharmacies', JSON.stringify(pharmacies));
  }, [pharmacies]);

  useEffect(() => {
    localStorage.setItem('medibridge_orders', JSON.stringify(orders));
  }, [orders]);

  // Handler: Register a new Health Professional (Default Status: 'Pending')
  const registerProfessional = (newProfData) => {
    const newProf = {
      id: `prof-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      isAvailable: true,
      status: 'Pending', // REQUIRES ADMIN APPROVAL BEFORE APPEARING PUBLICLY
      avatar: newProfData.avatar || `https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80`,
      submittedAt: new Date().toLocaleDateString(),
      ...newProfData
    };
    setProfessionals(prev => [newProf, ...prev]);
    return newProf;
  };

  // Handler: Register a new Pharmacy (Default Status: 'Pending')
  const registerPharmacy = (newPharmacyData) => {
    const newPharma = {
      id: `pharma-${Date.now()}`,
      rating: 5.0,
      distanceKm: (Math.random() * 5 + 1).toFixed(1),
      deliveryAvailable: true,
      coldChainCapable: true,
      status: 'Pending', // REQUIRES ADMIN APPROVAL BEFORE APPEARING PUBLICLY
      submittedAt: new Date().toLocaleDateString(),
      ...newPharmacyData
    };
    setPharmacies(prev => [newPharma, ...prev]);
    return newPharma;
  };

  // Admin Approval Actions
  const approveProfessional = (profId) => {
    setProfessionals(prev => prev.map(p => p.id === profId ? { ...p, status: 'Approved' } : p));
  };

  const rejectProfessional = (profId) => {
    setProfessionals(prev => prev.filter(p => p.id !== profId));
  };

  const approvePharmacy = (pharmaId) => {
    setPharmacies(prev => prev.map(p => p.id === pharmaId ? { ...p, status: 'Approved' } : p));
  };

  const rejectPharmacy = (pharmaId) => {
    setPharmacies(prev => prev.filter(p => p.id !== pharmaId));
  };

  // Public items are only those with status === 'Approved'
  const approvedProfessionals = professionals.filter(p => p.status === 'Approved');
  const pendingProfessionals = professionals.filter(p => p.status === 'Pending');

  const approvedPharmacies = pharmacies.filter(p => p.status === 'Approved');
  const pendingPharmacies = pharmacies.filter(p => p.status === 'Pending');

  // Cart operations
  const addToCart = (medication, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === medication.id);
      if (existing) {
        return prev.map(item => item.id === medication.id ? { ...item, qty: item.qty + qty } : item);
      }
      return [...prev, { ...medication, qty }];
    });
  };

  const updateCartQty = (medId, qty) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(item => item.id !== medId));
    } else {
      setCart(prev => prev.map(item => item.id === medId ? { ...item, qty } : item));
    }
  };

  const clearCart = () => setCart([]);

  // Consultation booking
  const startConsultationBooking = (doctor) => {
    if (doctor.consultationFee === 0) {
      launchVideoRoom(doctor);
    } else {
      setPendingConsultDoctor(doctor);
      setIsPaymentModalOpen(true);
    }
  };

  const launchVideoRoom = (doctor) => {
    setActiveConsultation({
      id: `session-${Date.now()}`,
      doctor: doctor,
      patient: currentUser,
      startTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isLive: true,
      notes: '',
      clinicalSummary: '',
      prescriptionIssued: null
    });
    setIsPaymentModalOpen(false);
    setPendingConsultDoctor(null);
  };

  const endVideoRoom = () => {
    setActiveConsultation(null);
  };

  const issuePrescription = (rxData) => {
    const newRx = {
      id: `RX-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      doctorName: activeConsultation?.doctor?.name || "Dr. TeleHealth",
      doctorSpecialty: activeConsultation?.doctor?.specialty || "General Medicine",
      status: 'Active',
      qrCode: `RX-VERIFIED-${Date.now()}`,
      ...rxData
    };
    setPrescriptions(prev => [newRx, ...prev]);
    if (activeConsultation) {
      setActiveConsultation(prev => ({ ...prev, prescriptionIssued: newRx }));
    }
    return newRx;
  };

  const createOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      customerName: currentUser.name,
      status: 'Confirmed',
      estimatedDelivery: '30-45 mins',
      trackingSteps: [
        { title: 'Order Confirmed', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true },
        { title: 'Packed by Pharmacy', time: 'Processing', completed: false },
        { title: 'Out for Delivery', time: 'Pending', completed: false },
        { title: 'Delivered', time: 'Pending', completed: false }
      ],
      driverInfo: {
        name: 'MediCourier Express Rider',
        phone: '+1 (555) 0199',
        vehicle: 'Insulated Delivery Pod (Plate: MED-552)',
        rating: 4.9,
        lat: 20
      },
      ...orderData
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setActiveTrackingOrder(newOrder);
    return newOrder;
  };

  return (
    <AppContext.Provider value={{
      currentRole,
      setCurrentRole,
      currentUser,
      setCurrentUser,
      professionals,
      approvedProfessionals,
      pendingProfessionals,
      pharmacies,
      approvedPharmacies,
      pendingPharmacies,
      medications,
      prescriptions,
      orders,
      cart,
      addToCart,
      updateCartQty,
      clearCart,
      registerProfessional,
      registerPharmacy,
      approveProfessional,
      rejectProfessional,
      approvePharmacy,
      rejectPharmacy,
      activeConsultation,
      startConsultationBooking,
      launchVideoRoom,
      endVideoRoom,
      issuePrescription,
      createOrder,
      isRegisterProfessionalOpen,
      setIsRegisterProfessionalOpen,
      isRegisterPharmacyOpen,
      setIsRegisterPharmacyOpen,
      pendingConsultDoctor,
      isPaymentModalOpen,
      setIsPaymentModalOpen,
      activeTrackingOrder,
      setActiveTrackingOrder
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
