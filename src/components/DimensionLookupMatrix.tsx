import React, { useState } from 'react';
import { Grid3X3, Copy, Check, ArrowRight, Sparkles, Scale } from 'lucide-react';
import { MATRIX_DATA, DimensionPreset } from '../data/dimensionMatrixData';

export type { DimensionPreset };

interface DimensionLookupMatrixProps {
  calculatorId: string;
  onApplyPreset?: (params: Record<string, string | number>) => void;
  system?: 'imperial' | 'metric';
}

export const DimensionLookupMatrix: React.FC<DimensionLookupMatrixProps> = ({
  calculatorId,
  onApplyPreset,
  system = 'imperial',
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const presets = MATRIX_DATA[calculatorId];
  if (!presets || presets.length === 0) return null;

  const handleCopyLink = async (preset: DimensionPreset) => {
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.materialyardage.com';
      const path = window.location.pathname;
      const params = new URLSearchParams();
      Object.entries(preset.queryParams).forEach(([k, v]) => params.set(k, String(v)));
      const fullUrl = `${origin}${path}?${params.toString()}#matrix-${preset.id}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopiedId(preset.id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      // Fallback
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 my-8 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100/70 text-emerald-800">
              <Grid3X3 className="w-4 h-4" />
            </span>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Common Dimensions &amp; Instant Quantity Matrix
            </h2>
            <span className="text-[11px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold hidden md:inline-block">
              Verified Quantities
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Pre-computed engineering quantities for popular project dimensions. Click any row to load into the calculator or copy a direct share link.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 shrink-0">
          <Scale className="w-3.5 h-3.5 text-emerald-700" />
          <span>Dual-Unit Display ({system === 'imperial' ? 'US Imperial Primary' : 'Metric Primary'})</span>
        </div>
      </div>

      <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-slate-600 bg-slate-50/70">
              <th className="py-2.5 px-3 font-semibold rounded-l-lg">Project Type &amp; Size</th>
              <th className="py-2.5 px-3 font-semibold">Dimensions ({system === 'imperial' ? 'US' : 'Metric'})</th>
              <th className="py-2.5 px-3 font-semibold">Volume / Requirement</th>
              <th className="py-2.5 px-3 font-semibold">Packaging &amp; Bag Count</th>
              <th className="py-2.5 px-3 font-semibold text-right rounded-r-lg">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {presets.map(item => {
              const isCopied = copiedId === item.id;
              return (
                <tr
                  key={item.id}
                  className="hover:bg-emerald-50/40 transition-colors group"
                >
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-900 group-hover:text-emerald-950">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {item.coverageDetail}
                    </div>
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-700">
                    <div>{system === 'imperial' ? item.dimensions : item.metricDimensions}</div>
                    {item.depthOrThick && (
                      <div className="text-[10px] text-slate-500">{item.depthOrThick}</div>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-bold text-emerald-900 text-xs">
                      {system === 'imperial' ? item.primaryYield : item.primaryMetric}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      ({system === 'imperial' ? item.primaryMetric : item.primaryYield})
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 text-xs">
                    {item.packagingSummary}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {onApplyPreset && (
                        <button
                          type="button"
                          onClick={() => onApplyPreset(item.queryParams)}
                          className="px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-[11px] inline-flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                          title="Load this dimension preset into the calculator"
                        >
                          <span>Load</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopyLink(item)}
                        className={`p-1.5 rounded border text-[11px] inline-flex items-center gap-1 transition-colors ${
                          isCopied
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                        title="Copy shareable direct link to this specific calculation"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span className="sr-only sm:not-sr-only text-[10px]">
                          {isCopied ? 'Copied' : 'Share'}
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200/70 gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>
            <strong>SEO Tip:</strong> Each dimension row creates a crawlable direct configuration for search engines, matching long-tail search intent like <em>"concrete for 10x10 patio"</em>.
          </span>
        </div>
        <span className="font-mono text-emerald-800 font-semibold text-[10px]">
          100% Geometry &amp; Bulk Density Verified
        </span>
      </div>
    </section>
  );
};
