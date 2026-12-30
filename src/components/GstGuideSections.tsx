import React from 'react';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { GST_SLABS, INVOICE_CHECKLIST } from '../data/gstData';

interface GstGuideSectionsProps {
  activeRate: number;
  onSelectSlab: (rate: number) => void;
}

export const GstGuideSections: React.FC<GstGuideSectionsProps> = ({
  activeRate,
  onSelectSlab,
}) => {
  return (
    <div className="space-y-10">
      {/* GST Slab Table */}
      <section
        id="slabs"
        aria-labelledby="slabs-heading"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="slabs-heading"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              India GST Rate Slabs &amp; GST 2.0 Reference
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any slab row or button below to load that GST rate directly into the calculator.
            </p>
          </div>
        </div>

        {/* GST 2.0 Sep 2025 Reform Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-800">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-slate-900">
              India GST 2.0 Note (September 2025 Rate Rationalization)
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              Under India&apos;s GST 2.0 reform enacted in September 2025, the GST Council consolidated most goods into the{' '}
              <strong>5%</strong> (merit/essential) and <strong>18%</strong> (standard) slabs while introducing a unified{' '}
              <strong>40%</strong> demerit rate for sin and ultra-luxury goods. Legacy <strong>12%</strong> and{' '}
              <strong>28%</strong> rates remain selectable here for historical invoices and notified transitional categories.
            </p>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3">GST Slab</th>
                <th className="px-4 py-3">CGST + SGST</th>
                <th className="px-4 py-3">IGST</th>
                <th className="px-4 py-3">Classification &amp; Typical Categories</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {GST_SLABS.map((slab) => {
                const isSelected = activeRate === slab.rate;
                return (
                  <tr
                    key={slab.rate}
                    onClick={() => onSelectSlab(slab.rate)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-emerald-50/60'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-4 py-3.5 align-top">
                      <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                        {slab.rate}%
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-slate-600">
                        {slab.name}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                      {slab.cgstSgst}
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                      {slab.igst}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <p className="text-xs font-semibold text-emerald-800">
                        {slab.gst2Note}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {slab.categories}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 align-top text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSlab(slab.rate);
                        }}
                        className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-700'
                        }`}
                      >
                        {isSelected ? 'Loaded' : `Use ${slab.rate}%`}
                        {!isSelected && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          <strong>Disclaimer:</strong> GST classifications change via CBIC notifications. Always verify the exact HSN (goods) or SAC (services) rate on the official{' '}
          <a
            href="https://www.gst.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-800"
          >
            GST Portal (gst.gov.in)
          </a>{' '}
          before filing returns. This calculator provides instant mathematical estimates and does not constitute formal tax or legal advice.
        </p>
      </section>

      {/* How to Calculate GST */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <h2
          id="how-it-works-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          How to Calculate GST in India (Formulas &amp; Examples)
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Use these two standard formulas whether you are issuing a GST-exclusive B2B quote or extracting tax from an MRP-inclusive B2C receipt.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-base font-bold text-slate-900">
              1. Add GST Formula (Exclusive Price)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Apply when your quoted price does not include GST yet.
            </p>
            <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800">
              <div>GST Amount = (Base Price × GST Rate) ÷ 100</div>
              <div className="mt-1">Grand Total = Base Price + GST Amount</div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Example:</strong> Base value ₹1,000 at 18% GST gives{' '}
              <span className="font-mono font-semibold text-slate-900">₹180.00</span> GST (₹90 CGST + ₹90 SGST) and a Grand Total of{' '}
              <span className="font-mono font-semibold text-slate-900">₹1,180.00</span>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-base font-bold text-slate-900">
              2. Remove GST / Reverse GST Formula (Inclusive Price)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Apply when you know the final GST-inclusive bill and need the taxable base.
            </p>
            <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800">
              <div>Base Price = (Total Price × 100) ÷ (100 + GST Rate)</div>
              <div className="mt-1">GST Amount = Total Price − Base Price</div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Example:</strong> Inclusive total ₹11,800 at 18% GST yields{' '}
              <span className="font-mono font-semibold text-slate-900">₹10,000.00</span> taxable base and{' '}
              <span className="font-mono font-semibold text-slate-900">₹1,800.00</span> GST.
            </p>
          </div>
        </div>
      </section>

      {/* CGST vs SGST vs IGST Explainer */}
      <section
        aria-labelledby="tax-types-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <h2
          id="tax-types-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          CGST vs SGST vs IGST Explained
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          India operates a dual GST model where tax revenue is shared between the Central Government and State/UT Governments based on the place of supply.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <h3 className="text-sm font-bold text-slate-900">
              CGST (Central GST)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Collected by the Central Government on <strong>intra-state</strong> supplies (buyer and seller in the same state). Rate equals exactly <strong>50%</strong> of the applicable GST slab.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <h3 className="text-sm font-bold text-slate-900">
              SGST / UTGST (State GST)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Collected by the State or Union Territory Government alongside CGST on <strong>intra-state</strong> supplies. Also equals <strong>50%</strong> of the total GST rate.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <h3 className="text-sm font-bold text-slate-900">
              IGST (Integrated GST)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Collected by the Centre on <strong>inter-state</strong> supplies, imports, and SEZ transactions at <strong>100%</strong> of the GST rate, then apportioned to the destination state.
            </p>
          </article>
        </div>
      </section>

      {/* GST Invoice Checklist */}
      <section
        aria-labelledby="checklist-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <h2
          id="checklist-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          GST Tax Invoice Compliance Checklist (Rule 46)
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Before issuing a B2B or B2C tax invoice in India, confirm these essential fields so your buyer can smoothly claim Input Tax Credit (ITC).
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {INVOICE_CHECKLIST.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-xs font-bold text-slate-900">{item.title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
