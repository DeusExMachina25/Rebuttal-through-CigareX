export const wasteFactors = {
  organic: { label: 'Organic / wet waste diverted', factor: 1.0 },
  plastic: { label: 'PET and plastic recycling', factor: 1.5 },
  paper: { label: 'Paper and cardboard recovery', factor: 0.9 },
  ewaste: { label: 'E-waste recovery', factor: 2.0 },
  cigarette: { label: 'Cigarette waste recovery', factor: 0.8 }
};

export function estimateAvoidedCarbonTonnes(wasteType, kgDiverted) {
  const factor = wasteFactors[wasteType]?.factor ?? 0;
  const tonnes = Number(kgDiverted || 0) / 1000;
  return tonnes * factor;
}
