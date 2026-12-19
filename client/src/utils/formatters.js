export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatBatchTimestamp(batch = 'BATCH 001') {
  return `${batch} · 20ML EAU DE PARFUM · RICHKIDD INDIA`;
}
