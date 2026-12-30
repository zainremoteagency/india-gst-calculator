import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { GstCalculator } from './components/GstCalculator';
import { GstGuideSections } from './components/GstGuideSections';
import { TrustAndFaqSections, type TrustTab } from './components/TrustAndFaqSections';
import type { CalculationMode, SupplyType } from './utils/gstMath';

export default function App() {
  const [mode, setMode] = useState<CalculationMode>('add');
  const [amountStr, setAmountStr] = useState<string>('1000');
  const [quantityStr, setQuantityStr] = useState<string>('1');
  const [discountStr, setDiscountStr] = useState<string>('0');
  const [gstRate, setGstRate] = useState<number>(18);
  const [customRateStr, setCustomRateStr] = useState<string>('18');
  const [isCustomRate, setIsCustomRate] = useState<boolean>(false);
  const [supplyType, setSupplyType] = useState<SupplyType>('intra');
  const [activeTrustTab, setActiveTrustTab] = useState<TrustTab>('about');

  const activeRate = isCustomRate
    ? Math.min(100, Math.max(0, parseFloat(customRateStr) || 0))
    : gstRate;

  const handleReset = () => {
    setMode('add');
    setAmountStr('1000');
    setQuantityStr('1');
    setDiscountStr('0');
    setGstRate(18);
    setCustomRateStr('18');
    setIsCustomRate(false);
    setSupplyType('intra');
  };

  const handleSelectSlabFromTable = (rate: number) => {
    setGstRate(rate);
    setCustomRateStr(String(rate));
    setIsCustomRate(false);
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenTrustTab = (tab: TrustTab) => {
    setActiveTrustTab(tab);
    const el = document.getElementById('trust');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900">
      {/* Top Navigation Bar (3-Zone Contract) */}
      <header className="no-print border-b border-white/10 bg-[#0B162C] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
          >
            GSTCalc India
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#calculator"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Calculator
            </a>
            <a
              href="#slabs"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              GST Slabs
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#faqs"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              FAQs
            </a>
            <a
              href="#trust"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Trust
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <a
              href="#calculator"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              Calculate GST
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="no-print bg-gradient-to-b from-[#0B162C] to-[#112240] pb-12 pt-9 text-white sm:pb-14 sm:pt-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-emerald-300">
              GST 2.0 Updated (0% · 5% · 12% · 18% · 28% · 40%) · Instant ₹ en-IN Precision
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              India GST Calculator — Add &amp; Remove GST Instantly
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Calculate exact Goods and Services Tax in Indian Rupees with live CGST, SGST, and IGST splits, pre-GST discounts, quantity scaling, and printable invoice summaries.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 sm:px-6 lg:px-8">
        {/* Ad Slot 1: 728x90 Leaderboard below Hero */}
        <AdSlot variant="leaderboard" slotId="adsterra-top-leaderboard-728x90" />

        {/* Live GST Calculator */}
        <GstCalculator
          mode={mode}
          setMode={setMode}
          amountStr={amountStr}
          setAmountStr={setAmountStr}
          quantityStr={quantityStr}
          setQuantityStr={setQuantityStr}
          discountStr={discountStr}
          setDiscountStr={setDiscountStr}
          gstRate={gstRate}
          setGstRate={setGstRate}
          customRateStr={customRateStr}
          setCustomRateStr={setCustomRateStr}
          isCustomRate={isCustomRate}
          setIsCustomRate={setIsCustomRate}
          supplyType={supplyType}
          setSupplyType={setSupplyType}
          onReset={handleReset}
        />

        {/* Content + Sidebar Grid */}
        <div className="no-print mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Primary Column: Slabs + Guides + In-Content Ad + FAQ + Related + Trust */}
          <div className="space-y-10 lg:col-span-8">
            <GstGuideSections
              activeRate={activeRate}
              onSelectSlab={handleSelectSlabFromTable}
            />

            {/* Ad Slot 3: In-content between Slab Table/Guides and FAQ */}
            <AdSlot variant="in-content" slotId="adsterra-in-content-between-slabs-faq" />

            <TrustAndFaqSections
              activeTrustTab={activeTrustTab}
              setActiveTrustTab={setActiveTrustTab}
            />
          </div>

          {/* Sidebar Column */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Ad Slot 2: 300x250 Sidebar Rectangle */}
            <AdSlot variant="rectangle" slotId="adsterra-sidebar-300x250" />

            {/* Compact Reference Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="text-base font-bold text-slate-900">
                GST 2.0 Quick Reference
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Key rate benchmarks following the September 2025 GST Council rationalization:
              </p>
              <dl className="mt-4 divide-y divide-slate-100 text-xs">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="font-medium text-slate-700">Essential &amp; Merit</dt>
                  <dd className="font-mono font-bold text-emerald-700">5%</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="font-medium text-slate-700">Standard Goods &amp; Services</dt>
                  <dd className="font-mono font-bold text-slate-900">18%</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="font-medium text-slate-700">Demerit &amp; Luxury Slab</dt>
                  <dd className="font-mono font-bold text-slate-900">40%</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="font-medium text-slate-700">Legacy Transitional Slabs</dt>
                  <dd className="font-mono font-medium text-slate-600">12% / 28%</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => handleSelectSlabFromTable(18)}
                className="mt-4 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                Load Standard 18% Slab
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-slate-200 bg-[#0B162C] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-base font-bold text-white">
                GSTCalc India
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Free Indian GST Calculator · Client-side computation · No data stored
              </p>
            </div>

            <nav aria-label="Trust and legal links" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
              <button
                type="button"
                onClick={() => handleOpenTrustTab('about')}
                className="text-slate-300 transition-colors hover:text-white"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleOpenTrustTab('privacy')}
                className="text-slate-300 transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => handleOpenTrustTab('terms')}
                className="text-slate-300 transition-colors hover:text-white"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => handleOpenTrustTab('disclaimer')}
                className="text-slate-300 transition-colors hover:text-white"
              >
                Disclaimer
              </button>
              <button
                type="button"
                onClick={() => handleOpenTrustTab('contact')}
                className="text-slate-300 transition-colors hover:text-white"
              >
                Contact
              </button>
            </nav>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 GSTCalc India. Verify HSN/SAC rates on gst.gov.in before filing.</p>
            <a
              href="mailto:nexusempire48@gmail.com"
              className="text-emerald-400 transition-colors hover:text-emerald-300"
            >
              nexusempire48@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
