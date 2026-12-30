import React from 'react';
import { formatINR, formatPercent, type GstResult, type SupplyType } from '../utils/gstMath';

interface TaxBreakdownChartProps {
  result: GstResult;
  supplyType: SupplyType;
  gstRate: number;
}

export const TaxBreakdownChart: React.FC<TaxBreakdownChartProps> = ({
  result,
  supplyType,
  gstRate,
}) => {
  const total = result.grandTotal > 0 ? result.grandTotal : 1;
  const basePct = Math.max(0, Math.min(100, (result.taxableAmount / total) * 100));
  const gstPct = Math.max(0, 100 - basePct);

  // SVG Donut math
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const baseStroke = (basePct / 100) * circumference;

  const cgstPct = supplyType === 'intra' ? gstPct / 2 : 0;
  const sgstPct = supplyType === 'intra' ? gstPct / 2 : 0;
  const igstPct = supplyType === 'inter' ? gstPct : 0;

  const cgstStroke = (cgstPct / 100) * circumference;
  const sgstStroke = (sgstPct / 100) * circumference;
  const igstStroke = (igstPct / 100) * circumference;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Donut SVG */}
        <div className="relative mx-auto flex h-36 w-36 shrink-0 items-center justify-center sm:mx-0">
          <svg
            viewBox="0 0 132 132"
            className="h-36 w-36 -rotate-90"
            role="img"
            aria-label={`Tax breakdown chart: Base value ${formatPercent(basePct)}, GST ${formatPercent(gstPct)}`}
          >
            {/* Background track */}
            <circle
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="16"
            />
            {/* Taxable Base Segment */}
            {basePct > 0 && (
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="#0F1E38"
                strokeWidth="16"
                strokeDasharray={`${baseStroke} ${circumference}`}
                strokeDashoffset={0}
                className="transition-[stroke-dasharray,stroke-dashoffset] duration-200"
              />
            )}
            {/* Tax Segments */}
            {supplyType === 'intra' ? (
              <>
                {cgstPct > 0 && (
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="16"
                    strokeDasharray={`${cgstStroke} ${circumference}`}
                    strokeDashoffset={-baseStroke}
                    className="transition-[stroke-dasharray,stroke-dashoffset] duration-200"
                  />
                )}
                {sgstPct > 0 && (
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="16"
                    strokeDasharray={`${sgstStroke} ${circumference}`}
                    strokeDashoffset={-(baseStroke + cgstStroke)}
                    className="transition-[stroke-dasharray,stroke-dashoffset] duration-200"
                  />
                )}
              </>
            ) : (
              igstPct > 0 && (
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="16"
                  strokeDasharray={`${igstStroke} ${circumference}`}
                  strokeDashoffset={-baseStroke}
                  className="transition-[stroke-dasharray,stroke-dashoffset] duration-200"
                />
              )
            )}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[11px] font-medium text-slate-500">Tax Share</span>
            <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
              {formatPercent(result.taxSharePct)}
            </span>
          </div>
        </div>

        {/* Horizontal Bar + Legend */}
        <div className="flex-1 space-y-3.5">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-600">
              <span>Invoice Value Split</span>
              <span className="font-mono tabular-nums text-slate-700">
                {formatPercent(basePct)} Base · {formatPercent(gstPct)} GST
              </span>
            </div>
            <div
              className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200"
              aria-hidden="true"
            >
              <div
                style={{ width: `${basePct}%` }}
                className="bg-[#0F1E38] transition-[width] duration-200"
              />
              {supplyType === 'intra' ? (
                <>
                  <div
                    style={{ width: `${cgstPct}%` }}
                    className="bg-emerald-600 transition-[width] duration-200"
                  />
                  <div
                    style={{ width: `${sgstPct}%` }}
                    className="bg-emerald-400 transition-[width] duration-200"
                  />
                </>
              ) : (
                <div
                  style={{ width: `${igstPct}%` }}
                  className="bg-emerald-600 transition-[width] duration-200"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/80">
              <span className="flex items-center gap-2 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#0F1E38]" aria-hidden="true" />
                Taxable Base
              </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {formatINR(result.taxableAmount)}
              </span>
            </div>

            {supplyType === 'intra' ? (
              <>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/80">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
                    CGST ({formatPercent(result.halfRate)})
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(result.cgstAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/80 sm:col-span-2">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-xs bg-emerald-400" aria-hidden="true" />
                    SGST ({formatPercent(result.halfRate)})
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(result.sgstAmount)}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/80">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
                  IGST ({formatPercent(gstRate)})
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatINR(result.igstAmount)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
