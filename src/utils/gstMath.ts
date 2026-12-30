export type CalculationMode = 'add' | 'remove';
export type SupplyType = 'intra' | 'inter';

export interface GstInput {
  amount: number;
  quantity: number;
  discountPct: number;
  gstRate: number;
  mode: CalculationMode;
  supplyType: SupplyType;
}

export interface GstResult {
  grossAmount: number;
  discountAmount: number;
  taxableAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalGst: number;
  grandTotal: number;
  effectiveRate: number;
  taxSharePct: number;
  baseSharePct: number;
  halfRate: number;
  formulaSummary: string;
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const compactInrFormatter = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatINR(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `₹${inrFormatter.format(safe)}`;
}

export function formatCompactINR(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `₹${compactInrFormatter.format(safe)}`;
}

export function formatPercent(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${Number(safe.toFixed(2))}%`;
}

export function calculateGST(input: GstInput): GstResult {
  const safeAmount = Math.max(0, Number.isFinite(input.amount) ? input.amount : 0);
  const safeQuantity = Math.max(1, Math.floor(Number.isFinite(input.quantity) ? input.quantity : 1));
  const safeDiscount = Math.min(100, Math.max(0, Number.isFinite(input.discountPct) ? input.discountPct : 0));
  const safeRate = Math.min(100, Math.max(0, Number.isFinite(input.gstRate) ? input.gstRate : 0));

  const grossAmount = safeAmount * safeQuantity;
  const discountAmount = grossAmount * (safeDiscount / 100);
  const netEnteredAmount = Math.max(0, grossAmount - discountAmount);

  let taxableAmount = 0;
  let totalGst = 0;
  let grandTotal = 0;

  if (input.mode === 'add') {
    taxableAmount = netEnteredAmount;
    totalGst = (taxableAmount * safeRate) / 100;
    grandTotal = taxableAmount + totalGst;
  } else {
    grandTotal = netEnteredAmount;
    taxableAmount = safeRate === 0 ? grandTotal : (grandTotal * 100) / (100 + safeRate);
    totalGst = grandTotal - taxableAmount;
  }

  const halfRate = safeRate / 2;
  const cgstAmount = input.supplyType === 'intra' ? totalGst / 2 : 0;
  const sgstAmount = input.supplyType === 'intra' ? totalGst / 2 : 0;
  const igstAmount = input.supplyType === 'inter' ? totalGst : 0;

  const effectiveRate = taxableAmount > 0 ? (totalGst / taxableAmount) * 100 : safeRate;
  const taxSharePct = grandTotal > 0 ? (totalGst / grandTotal) * 100 : 0;
  const baseSharePct = grandTotal > 0 ? (taxableAmount / grandTotal) * 100 : 100;

  let formulaSummary = '';
  if (input.mode === 'add') {
    formulaSummary = `Base = ${formatINR(taxableAmount)} | GST = ${formatINR(taxableAmount)} × ${formatPercent(safeRate)} = ${formatINR(totalGst)} | Grand Total = ${formatINR(taxableAmount)} + ${formatINR(totalGst)} = ${formatINR(grandTotal)}`;
  } else {
    formulaSummary = `Base = ${formatINR(grandTotal)} × 100 / (100 + ${Number(safeRate.toFixed(2))}) = ${formatINR(taxableAmount)} | GST = ${formatINR(grandTotal)} − ${formatINR(taxableAmount)} = ${formatINR(totalGst)}`;
  }

  return {
    grossAmount,
    discountAmount,
    taxableAmount,
    cgstAmount,
    sgstAmount,
    igstAmount,
    totalGst,
    grandTotal,
    effectiveRate,
    taxSharePct,
    baseSharePct,
    halfRate,
    formulaSummary,
  };
}

export function buildCopySummary(input: GstInput, result: GstResult): string {
  const modeLabel = input.mode === 'add' ? 'Add GST (Exclusive)' : 'Remove GST / Reverse GST (Inclusive)';
  const supplyLabel =
    input.supplyType === 'intra'
      ? `Intra-state (CGST ${formatPercent(result.halfRate)} + SGST ${formatPercent(result.halfRate)})`
      : `Inter-state (IGST ${formatPercent(input.gstRate)})`;

  const lines = [
    'GSTCalc India — GST Calculation Summary',
    `Mode: ${modeLabel}`,
    `Supply Type: ${supplyLabel}`,
    `Unit Amount: ${formatINR(input.amount)} × Qty ${input.quantity}`,
  ];

  if (input.discountPct > 0) {
    lines.push(`Discount (${formatPercent(input.discountPct)}): -${formatINR(result.discountAmount)}`);
  }

  lines.push(`Taxable / Base Value: ${formatINR(result.taxableAmount)}`);

  if (input.supplyType === 'intra') {
    lines.push(`CGST (${formatPercent(result.halfRate)}): ${formatINR(result.cgstAmount)}`);
    lines.push(`SGST (${formatPercent(result.halfRate)}): ${formatINR(result.sgstAmount)}`);
  } else {
    lines.push(`IGST (${formatPercent(input.gstRate)}): ${formatINR(result.igstAmount)}`);
  }

  lines.push(
    `Total GST (${formatPercent(input.gstRate)}): ${formatINR(result.totalGst)}`,
    `Grand Total: ${formatINR(result.grandTotal)}`,
    `Formula: ${result.formulaSummary}`,
    'Calculated via https://india-gst-calculator.pages.dev/'
  );

  return lines.join('\n');
}
