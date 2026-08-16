// MediBridge Dynamic Shipping & Freight Cost Engine

export const SHIPPING_METHODS = {
  standard: {
    id: "standard",
    name: "Standard Ground Delivery",
    baseFee: 3.50,
    perKmFee: 0.75,
    perKgFee: 1.20,
    etaText: "1 - 2 Hours",
    description: "Reliable eco-friendly delivery by MediBridge local riders."
  },
  express: {
    id: "express",
    name: "Priority Express (Cold-Chain Ready)",
    baseFee: 6.50,
    perKmFee: 1.15,
    perKgFee: 1.80,
    etaText: "30 - 45 Mins",
    description: "Urgent medicine dispatch with temperature-controlled insulated packaging."
  },
  drone: {
    id: "drone",
    name: "Autonomous SkyDrone Priority",
    baseFee: 12.00,
    perKmFee: 1.50,
    perKgFee: 2.50,
    etaText: "15 - 25 Mins",
    description: "Ultra-fast direct air dispatch for critical medication under 2.5kg."
  }
};

/**
 * Calculates shipping breakdown
 * @param {number} distanceKm - Distance from pharmacy to user
 * @param {number} totalWeightKg - Total weight of cart items
 * @param {string} methodId - Selected shipping method key
 * @param {boolean} requiresColdChain - Whether items require refrigeration
 */
export function calculateShippingFee({
  distanceKm = 3.5,
  totalWeightKg = 0.5,
  methodId = "express",
  requiresColdChain = false
}) {
  const method = SHIPPING_METHODS[methodId] || SHIPPING_METHODS.express;
  
  const distanceCost = distanceKm * method.perKmFee;
  const weightCost = totalWeightKg * method.perKgFee;
  const coldChainSurcharge = requiresColdChain ? 2.50 : 0.00;

  const totalShipping = method.baseFee + distanceCost + weightCost + coldChainSurcharge;

  return {
    methodName: method.name,
    etaText: method.etaText,
    baseFee: Number(method.baseFee.toFixed(2)),
    distanceCost: Number(distanceCost.toFixed(2)),
    weightCost: Number(weightCost.toFixed(2)),
    coldChainSurcharge: Number(coldChainSurcharge.toFixed(2)),
    totalShippingFee: Number(totalShipping.toFixed(2)),
    distanceKm: Number(distanceKm.toFixed(1)),
    totalWeightKg: Number(totalWeightKg.toFixed(2))
  };
}
