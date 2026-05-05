export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
}

export function formatKg(value) {
  if (value === null || value === undefined) return 'Pending';
  return `${new Intl.NumberFormat('en-IN').format(value)} kg`;
}

export function formatPercent(value) {
  return `${value}%`;
}
