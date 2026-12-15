export const TODAY_IST = '2026-12-15';

export function formatINR(amount, transactionType = 'Sale') {
  if (amount === null || amount === undefined || amount === '' || Number.isNaN(Number(amount))) {
    return 'Price not mentioned';
  }
  const num = Number(amount);
  const suffix = transactionType === 'Rent' ? ' / mo' : '';

  if (num >= 10000000) {
    const cr = num / 10000000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, '')} Crore${suffix}`;
  }
  if (num >= 100000) {
    const lakh = num / 100000;
    return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(2).replace(/\.?0+$/, '')} Lakh${suffix}`;
  }
  return `₹${num.toLocaleString('en-IN')}${suffix}`;
}

export function formatSize(size, unit) {
  if (!size) return 'Size not mentioned';
  return `${Number(size).toLocaleString('en-IN')} ${unit || 'Sq. Ft.'}`;
}

export function formatLocation(sectorOrVillage, zone) {
  if (!sectorOrVillage && !zone) return 'Location missing';
  if (!sectorOrVillage) return `${zone} (Sector/Village missing)`;
  if (!zone) return sectorOrVillage;
  return `${sectorOrVillage}, ${zone}`;
}

export function getTodayISTFormatted() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date('2026-12-15T15:25:50+05:30'));
  } catch {
    return 'Tue, 15 Dec 2026';
  }
}

export function getNowISTTimestamp() {
  const now = new Date();
  const timePart = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${TODAY_IST} ${timePart}`;
}
