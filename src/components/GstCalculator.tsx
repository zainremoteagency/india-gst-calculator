import React, { useState } from 'react';
import { Check, Copy, Printer, RotateCcw } from 'lucide-react';
import { GST_RATES, QUICK_EXAMPLES, type QuickExample } from '../data/gstData';
import {
  buildCopySummary,
  calculateGST,
  formatINR,
  formatPercent,
  type CalculationMode,
  type SupplyType,
} from '../utils/gstMath';
import { TaxBreakdownChart } from './TaxBreakdownChart';

interface GstCalculatorProps {
  mode: CalculationMode;
  setMode: (mode: CalculationMode) => void;
  amountStr: string;
  setAmountStr: (val: string) => void;
  quantityStr: string;
  setQuantityStr: (val: string) => void;
  discountStr: string;
  setDiscountStr: (val: string) => void;
  gstRate: number;
  setGstRate: (rate: number) => void;
  customRateStr: string;
  setCustomRateStr: (val: string) => void;
  isCustomRate: boolean;
  setIsCustomRate: (val: boolean) => void;
  supplyType: SupplyType;
  setSupplyType: (type: SupplyType) => void;
  onReset: () => void;
}

export const GstCalculator: React.FC<GstCalculatorProps> = ({
  mode,
  setMode,
  amountStr,
  setAmountStr,
  quantityStr,
  setQuantityStr,
  discountStr,
  setDiscountStr,
  gstRate,
  setGstRate,
  customRateStr,
  setCustomRateStr,
  isCustomRate,
  setIsCustomRate,
  supplyType,
  setSupplyType,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);

  const parsedAmount = parseFloat(amountStr);
  const amount = Number.isFinite(parsedAmount) && parsedAmount >= 0 ? parsedAmount : 0;

  const parsedQty = parseInt(quantityStr, 10);
  const quantity = Number.isFinite(parsedQty) && parsedQty >= 1 ? parsedQty : 1;

  const parsedDiscount = parseFloat(discountStr);
  const discountPct =
    Number.isFinite(parsedDiscount) && parsedDiscount >= 0
      ? Math.min(100, parsedDiscount)
      : 0;

  const parsedCustom = parseFloat(customRateStr);
  const activeRate = isCustomRate
    ? Number.isFinite(parsedCustom) && parsedCustom >= 0
      ? Math.min(100, parsedCustom)
      : 0
    : gstRate;

  const result = calculateGST({
    amount,
    quantity,
    discountPct,
    gstRate: activeRate,
    mode,
    supplyType,
  });

  const handleLoadExample = (example: QuickExample) => {
    setMode(example.mode);
    setAmountStr(String(example.amount));
    setQuantityStr(String(example.quantity));
    setDiscountStr(String(example.discountPct));
    setGstRate(example.gstRate);
    setCustomRateStr(String(example.gstRate));
    setIsCustomRate(false);
    setSupplyType(example.supplyType);
  };

  const handleCopySummary = async () => {
    const summaryText = buildCopySummary(
      {
        amount,
        quantity,
        discountPct,
        gstRate: activeRate,
        mode,
        supplyType,
      },
      result
    );

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="scroll-mt-20"
    >
      <div className="print-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Top Mode Bar */}
        <div className="no-print flex flex-col gap-4 border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h2
              id="calculator-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Live GST Calculator
            </h2>
            <p className="text-xs text-slate-500">
              Instant Indian ₹ computation · FY 2026–27 &amp; GST 2.0 ready
            </p>
          </div>

          <div
            role="tablist"
            aria-label="GST Calculation Mode"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'add'}
              onClick={() => setMode('add')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                mode === 'add'
                  ? 'bg-[#0B162C] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Add GST (Exclusive)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'remove'}
              onClick={() => setMode('remove')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                mode === 'remove'
                  ? 'bg-[#0B162C] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Remove GST (Inclusive)
            </button>
          </div>
        </div>

        {/* Main 2-Column Calculator Body */}
        <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left Column: Inputs */}
          <div className="no-print space-y-6 p-5 sm:p-7 lg:col-span-6">
            {/* Quick Examples Strip */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Quick Examples
                </span>
                <span className="text-[11px] text-slate-400">
                  Click any preset to test
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                {QUICK_EXAMPLES.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handleLoadExample(ex)}
                    className="group flex flex-col items-start rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-left transition-colors hover:border-emerald-600/50 hover:bg-emerald-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <span className="font-mono text-xs font-semibold text-slate-900 group-hover:text-emerald-800 whitespace-nowrap">
                      {ex.label}
                    </span>
                    <span className="text-[11px] text-slate-500 whitespace-nowrap truncate max-w-full">
                      {ex.sublabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount, Quantity, Discount */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="gst-amount"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  {mode === 'add'
                    ? 'Base Amount per Unit (Exclusive of GST)'
                    : 'Total Amount per Unit (Inclusive of GST)'}
                </label>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 font-mono text-base font-semibold text-slate-500"
                  >
                    ₹
                  </span>
                  <input
                    id="gst-amount"
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    value={amountStr}
                    onChange={(e) => setAmountStr(e.target.value)}
                    placeholder="1000"
                    className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-8 font-mono text-base font-semibold text-slate-900 tabular-nums transition-colors placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="gst-quantity"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Quantity
                  </label>
                  <input
                    id="gst-quantity"
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    value={quantityStr}
                    onChange={(e) => setQuantityStr(e.target.value)}
                    placeholder="1"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 tabular-nums transition-colors focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gst-discount"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Pre-GST Discount (%)
                  </label>
                  <div className="relative">
                    <input
                      id="gst-discount"
                      type="number"
                      min="0"
                      max="100"
                      step="any"
                      inputMode="decimal"
                      value={discountStr}
                      onChange={(e) => setDiscountStr(e.target.value)}
                      placeholder="0"
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-9 pl-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums transition-colors focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 font-mono text-sm font-medium text-slate-500"
                    >
                      %
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* GST Rate Chips + Custom Rate */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">
                  GST Slab Rate
                </span>
                <span className="text-xs text-slate-500">
                  Active: <strong className="font-mono text-emerald-700">{formatPercent(activeRate)}</strong>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
                {GST_RATES.map((rate) => {
                  const selected = !isCustomRate && gstRate === rate;
                  return (
                    <button
                      key={rate}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setGstRate(rate);
                        setCustomRateStr(String(rate));
                        setIsCustomRate(false);
                      }}
                      className={`min-h-[42px] rounded-xl border px-2 py-2 font-mono text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                        selected
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {rate}%
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-pressed={isCustomRate}
                  onClick={() => setIsCustomRate(true)}
                  className={`min-h-[42px] rounded-xl border px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                    isCustomRate
                      ? 'border-[#0B162C] bg-[#0B162C] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  Custom
                </button>
              </div>

              {isCustomRate && (
                <div className="mt-3">
                  <label
                    htmlFor="custom-gst-rate"
                    className="mb-1 block text-xs font-medium text-slate-600"
                  >
                    Enter Custom GST Rate (%)
                  </label>
                  <div className="relative max-w-[200px]">
                    <input
                      id="custom-gst-rate"
                      type="number"
                      min="0"
                      max="100"
                      step="any"
                      inputMode="decimal"
                      value={customRateStr}
                      onChange={(e) => setCustomRateStr(e.target.value)}
                      className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-white py-2 pr-8 pl-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 font-mono text-sm text-slate-500"
                    >
                      %
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Supply Type Toggle */}
            <div>
              <span className="mb-2 block text-sm font-semibold text-slate-800">
                Supply Type (Tax Jurisdiction)
              </span>
              <div
                role="radiogroup"
                aria-label="Supply Type"
                className="grid grid-cols-1 gap-2 sm:grid-cols-2"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={supplyType === 'intra'}
                  onClick={() => setSupplyType('intra')}
                  className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                    supplyType === 'intra'
                      ? 'border-emerald-600 bg-emerald-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 whitespace-nowrap">
                      Intra-state Supply
                    </div>
                    <div className="text-[11px] text-slate-500 whitespace-nowrap">
                      CGST ({formatPercent(activeRate / 2)}) + SGST ({formatPercent(activeRate / 2)})
                    </div>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 shrink-0 ${
                      supplyType === 'intra'
                        ? 'border-emerald-600 bg-emerald-600'
                        : 'border-slate-300 bg-white'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={supplyType === 'inter'}
                  onClick={() => setSupplyType('inter')}
                  className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                    supplyType === 'inter'
                      ? 'border-emerald-600 bg-emerald-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 whitespace-nowrap">
                      Inter-state Supply
                    </div>
                    <div className="text-[11px] text-slate-500 whitespace-nowrap">
                      IGST ({formatPercent(activeRate)} full)
                    </div>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 shrink-0 ${
                      supplyType === 'inter'
                        ? 'border-emerald-600 bg-emerald-600'
                        : 'border-slate-300 bg-white'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Results & Print Invoice Summary */}
          <div className="flex flex-col justify-between space-y-6 p-5 sm:p-7 lg:col-span-6">
            <div className="space-y-5">
              {/* Print Header (visible on print) */}
              <div className="hidden print-only border-b border-slate-300 pb-3">
                <p className="text-base font-bold text-slate-900">
                  GSTCalc India — GST Calculation &amp; Invoice Summary
                </p>
                <p className="text-xs text-slate-600">
                  Mode: {mode === 'add' ? 'Add GST (Exclusive)' : 'Remove GST / Reverse GST (Inclusive)'} ·{' '}
                  {supplyType === 'intra' ? 'Intra-state (CGST + SGST)' : 'Inter-state (IGST)'} ·{' '}
                  Qty: {quantity} · Discount: {formatPercent(discountPct)}
                </p>
              </div>

              {/* Headline Grand Total & Total GST */}
              <div className="rounded-xl bg-[#0B162C] p-5 text-white">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span className="block text-xs font-medium text-slate-300">
                      Grand Total (Invoice Value)
                    </span>
                    <span className="mt-1 block font-mono text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                      {formatINR(result.grandTotal)}
                    </span>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="block text-xs font-medium text-emerald-300">
                      Total GST ({formatPercent(activeRate)})
                    </span>
                    <span className="mt-1 block font-mono text-xl font-bold text-emerald-400 tabular-nums">
                      {formatINR(result.totalGst)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-slate-300">
                  <span>
                    Effective GST on Base:{' '}
                    <strong className="font-mono text-white tabular-nums">
                      {formatPercent(result.effectiveRate)}
                    </strong>
                  </span>
                  <span>
                    Unit {mode === 'add' ? 'Base' : 'Inclusive'}:{' '}
                    <strong className="font-mono text-white tabular-nums">
                      {formatINR(amount)}
                    </strong>{' '}
                    × {quantity}
                  </span>
                </div>
              </div>

              {/* Detailed Tax Line Items */}
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {discountPct > 0 && (
                  <>
                    <div className="flex items-center justify-between px-4 py-3 text-sm">
                      <span className="text-slate-600">Gross Amount (Before Discount)</span>
                      <span className="font-mono font-medium text-slate-800 tabular-nums">
                        {formatINR(result.grossAmount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 text-sm">
                      <span className="text-slate-600">
                        Pre-GST Discount ({formatPercent(discountPct)})
                      </span>
                      <span className="font-mono font-medium text-emerald-700 tabular-nums">
                        −{formatINR(result.discountAmount)}
                      </span>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="font-medium text-slate-700">
                    Taxable Value (Base Amount)
                  </span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {formatINR(result.taxableAmount)}
                  </span>
                </div>

                {supplyType === 'intra' ? (
                  <>
                    <div className="flex items-center justify-between px-4 py-3 text-sm">
                      <span className="text-slate-600">
                        CGST ({formatPercent(result.halfRate)})
                      </span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {formatINR(result.cgstAmount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 text-sm">
                      <span className="text-slate-600">
                        SGST ({formatPercent(result.halfRate)})
                      </span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {formatINR(result.sgstAmount)}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="text-slate-600">
                      IGST ({formatPercent(activeRate)})
                    </span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {formatINR(result.igstAmount)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between bg-slate-50/80 px-4 py-3 text-sm">
                  <span className="font-semibold text-slate-800">Total GST Amount</span>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums">
                    {formatINR(result.totalGst)}
                  </span>
                </div>
              </div>

              {/* Donut & Stacked Proportion Visual */}
              <TaxBreakdownChart
                result={result}
                supplyType={supplyType}
                gstRate={activeRate}
              />

              {/* Worked Formula Line */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="block text-[11px] font-semibold tracking-wide text-slate-500">
                  Worked Formula
                </span>
                <p className="mt-1 font-mono text-xs leading-relaxed text-slate-800 tabular-nums">
                  {result.formulaSummary}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="no-print flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied Summary
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Summary
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print Invoice Summary
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
