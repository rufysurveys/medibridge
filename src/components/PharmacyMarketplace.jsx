import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { calculateShippingFee, SHIPPING_METHODS } from '../data/shippingCalculator';
import { 
  ShoppingBag, 
  Building2, 
  Truck, 
  Search, 
  Plus, 
  Minus, 
  X, 
  ShieldCheck 
} from 'lucide-react';

export default function PharmacyMarketplace({ isCartOpen, setIsCartOpen }) {
  const { 
    medications, 
    pharmacies, 
    cart, 
    addToCart, 
    updateCartQty, 
    createOrder,
    setIsRegisterPharmacyOpen 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [prescriptionOnlyFilter, setPrescriptionOnlyFilter] = useState(false);

  // Cart Checkout Form State
  const [deliveryMethod, setDeliveryMethod] = useState('express');
  const [deliveryAddress, setDeliveryAddress] = useState('742 Evergreen Terrace, Central District');
  const [selectedPharmacyId, setSelectedPharmacyId] = useState(pharmacies[0]?.id || 'pharma-01');

  // Compute Cart Financials
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCartWeight = cart.reduce((sum, item) => sum + (item.weightKg || 0.15) * item.qty, 0);
  const hasPrescriptionItem = cart.some(item => item.requiresPrescription);

  const activePharmacy = pharmacies.find(p => p.id === selectedPharmacyId) || pharmacies[0];
  const distanceKm = activePharmacy?.distanceKm || 3.5;

  const shippingBreakdown = calculateShippingFee({
    distanceKm: distanceKm,
    totalWeightKg: totalCartWeight,
    methodId: deliveryMethod,
    requiresColdChain: hasPrescriptionItem
  });

  const grandTotal = cartSubtotal + shippingBreakdown.totalShippingFee;

  // Filter drug catalog
  const filteredMeds = medications.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          med.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
    const matchesRx = !prescriptionOnlyFilter || med.requiresPrescription;
    return matchesSearch && matchesCategory && matchesRx;
  });

  const categories = ['All', 'Antibiotics', 'Pain Relief & Fever', 'Anti-Inflammatory', 'Allergy Care', 'Respiratory & Asthma', 'Immune Boosters'];

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    createOrder({
      pharmacyName: activePharmacy.name,
      items: cart,
      subtotal: cartSubtotal,
      shippingCost: shippingBreakdown.totalShippingFee,
      totalCost: grandTotal,
      deliveryAddress: deliveryAddress,
      shippingBreakdown: shippingBreakdown
    });

    setIsCartOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header & Pharmacy Registry Info */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 text-slate-900 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>Integrated E-Pharmacy Fulfillment Network</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            Order Prescriptions & OTC Drugs <span className="gradient-text">Directly Delivered</span>
          </h1>
          <p className="text-slate-600 text-sm max-w-xl font-medium">
            Order from verified partner pharmacies with real-time freight cost calculations based on distance, package weight, and delivery priority.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsRegisterPharmacyOpen(true)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold px-4 py-3 rounded-2xl transition-all"
          >
            + Add Pharmacy Store
          </button>
          
          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-md transition-all flex items-center space-x-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>View Cart ({cart.length})</span>
          </button>
        </div>
      </div>

      {/* Catalog Search & Category Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="w-full md:w-96 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search drugs, antibiotics, pain relief..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
            />
          </div>

          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
            <input
              type="checkbox"
              checked={prescriptionOnlyFilter}
              onChange={(e) => setPrescriptionOnlyFilter(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>Prescription Required Only</span>
          </label>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Drug Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMeds.map((med) => {
          const inCart = cart.find(i => i.id === med.id);

          return (
            <div
              key={med.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-lg transition-all p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md ${
                    med.requiresPrescription ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}>
                    {med.requiresPrescription ? '🔒 Prescription Required' : '🌿 OTC Available'}
                  </span>

                  <span className="text-xs text-slate-500 font-mono font-bold">{med.category}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">{med.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{med.description}</p>
                </div>

                <div className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center space-x-1.5">
                  <Building2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span className="truncate">{med.pharmacyName}</span>
                </div>
              </div>

              {/* Price & Add Button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Price per Unit</span>
                  <span className="text-xl font-black text-slate-900">${med.price.toFixed(2)}</span>
                </div>

                {inCart ? (
                  <div className="flex items-center space-x-2 bg-emerald-50 border border-emerald-300 p-1 rounded-xl">
                    <button
                      onClick={() => updateCartQty(med.id, inCart.qty - 1)}
                      className="p-1 rounded-lg bg-white text-slate-700 hover:bg-slate-100 shadow-sm"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-emerald-900 px-1">{inCart.qty}</span>
                    <button
                      onClick={() => addToCart(med, 1)}
                      className="p-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(med, 1)}
                    className="flex items-center space-x-1.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Shopping Cart & Shipping Calculator Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-left border-l border-slate-200">
            
            {/* Cart Header */}
            <div className="bg-slate-50 border-b border-slate-200 p-6 text-slate-900 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-6 h-6 text-emerald-600" />
                <div>
                  <h2 className="text-lg font-bold">Pharmacy Order Checkout</h2>
                  <p className="text-xs text-slate-500">{cart.length} item(s) in order list</p>
                </div>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl bg-slate-200 text-slate-600 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items & Shipping Freight Calculator */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3 text-slate-400">
                  <ShoppingBag className="w-12 h-12 mx-auto text-slate-300" />
                  <p className="font-semibold text-slate-600">Your prescription cart is empty</p>
                  <p className="text-xs text-slate-400">Browse medications and tap "Add to Cart".</p>
                </div>
              ) : (
                <>
                  {/* Selected Drug Items List */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ordered Medications</h3>
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-200">
                        <div className="space-y-0.5">
                          <p className="font-bold text-sm text-slate-900">{item.name}</p>
                          <p className="text-xs text-slate-500">${item.price.toFixed(2)} x {item.qty}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="font-black text-slate-900 text-sm">${(item.price * item.qty).toFixed(2)}</span>
                          <button
                            onClick={() => updateCartQty(item.id, 0)}
                            className="text-slate-400 hover:text-red-500 text-xs font-bold"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Freight & Shipping Cost Calculator Component */}
                  <div className="bg-slate-50 text-slate-900 p-5 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <h4 className="text-sm font-bold flex items-center space-x-2 text-teal-700">
                        <Truck className="w-4 h-4" />
                        <span>Shipping Freight Calculator</span>
                      </h4>
                      <span className="text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-mono font-bold">Distance Matrix</span>
                    </div>

                    {/* Pharmacy Dispatch Selection */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Dispatching Pharmacy</label>
                      <select
                        value={selectedPharmacyId}
                        onChange={(e) => setSelectedPharmacyId(e.target.value)}
                        className="w-full p-2 bg-white border border-slate-300 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 font-semibold"
                      >
                        {pharmacies.map(p => (
                          <option key={p.id} value={p.id}>
                            {p.name} ({p.distanceKm} km away)
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Delivery Address */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Delivery Address</label>
                      <input
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full p-2 bg-white border border-slate-300 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
                      />
                    </div>

                    {/* Shipping Speed Method */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Shipping Priority</label>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        {Object.values(SHIPPING_METHODS).map(method => (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setDeliveryMethod(method.id)}
                            className={`p-2.5 rounded-xl border text-left transition-all ${
                              deliveryMethod === method.id 
                                ? 'bg-emerald-600 border-emerald-500 text-white font-bold shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            <p className="text-[11px] truncate">{method.name}</p>
                            <p className="text-[10px] opacity-80 font-mono">{method.etaText}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Financial Breakdown Table */}
                    <div className="space-y-1.5 pt-3 border-t border-slate-200 text-xs text-slate-700 font-mono">
                      <div className="flex justify-between">
                        <span>Items Subtotal:</span>
                        <span>${cartSubtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Base Freight Fee:</span>
                        <span>${shippingBreakdown.baseFee.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Distance Fee ({shippingBreakdown.distanceKm} km):</span>
                        <span>${shippingBreakdown.distanceCost.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Package Weight Fee ({shippingBreakdown.totalWeightKg} kg):</span>
                        <span>${shippingBreakdown.weightCost.toFixed(2)}</span>
                      </div>
                      {hasPrescriptionItem && (
                        <div className="flex justify-between text-teal-700 font-bold">
                          <span>Cold-Chain Protection Fee:</span>
                          <span>+${shippingBreakdown.coldChainSurcharge.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold text-emerald-700 text-sm pt-2 border-t border-slate-200">
                        <span>Total Shipping Cost:</span>
                        <span>${shippingBreakdown.totalShippingFee.toFixed(2)}</span>
                      </div>
                    </div>

                  </div>
                </>
              )}

            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between text-slate-900">
                  <span className="font-bold text-sm">Grand Total (Products + Shipping):</span>
                  <span className="text-2xl font-black text-emerald-700">${grandTotal.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm rounded-2xl shadow-md transition-all transform active:scale-95 flex items-center justify-center space-x-2"
                >
                  <Truck className="w-5 h-5" />
                  <span>Place Order & Track Delivery</span>
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
