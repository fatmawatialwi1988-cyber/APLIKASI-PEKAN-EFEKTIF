import React, { useState } from 'react';
import { MonthRow } from '../types/calendar';

interface OverviewChartProps {
  months: MonthRow[];
}

export const OverviewChart: React.FC<OverviewChartProps> = ({ months }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [metricMode, setMetricMode] = useState<'days' | 'weeks'>('days');

  const maxVal =
    metricMode === 'days'
      ? Math.max(25, ...months.map((m) => Math.max(m.hes, m.heb)))
      : Math.max(5, ...months.map((m) => m.totalWeeks));

  const yTicks =
    metricMode === 'days' ? [0, 5, 10, 15, 20, 25].filter((t) => t <= Math.ceil(maxVal / 5) * 5) : [0, 1, 2, 3, 4, 5, 6].filter((t) => t <= maxVal);
  const scaleMax = yTicks[yTicks.length - 1] || maxVal;

  const hoveredMonth = months.find((m) => m.id === hoveredId) ?? null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 no-print">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Grafik Perbandingan Bulanan
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {hoveredMonth
              ? `${hoveredMonth.name} · HES ${hoveredMonth.hes} hari · HEB ${hoveredMonth.heb} hari · Efektif ${hoveredMonth.effectiveWeeks}/${hoveredMonth.totalWeeks} pekan`
              : 'Arahkan kursor pada batang bulan untuk melihat rincian angka.'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMetricMode('days')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              metricMode === 'days'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            HES vs HEB (Hari)
          </button>
          <button
            type="button"
            onClick={() => setMetricMode('weeks')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              metricMode === 'weeks'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pekan Efektif
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-5 pt-4 text-xs text-slate-600">
        {metricMode === 'days' ? (
          <>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-blue-700 inline-block" aria-hidden="true" />
              HES (Hari Efektif Sekolah)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" aria-hidden="true" />
              HEB (Hari Efektif Belajar)
            </span>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" aria-hidden="true" />
              Pekan Efektif
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-rose-500 inline-block" aria-hidden="true" />
              Pekan Tidak Efektif
            </span>
          </>
        )}
      </div>

      {/* Responsive Bar Chart */}
      <div className="mt-5 overflow-x-auto">
        <div className="min-w-[520px]">
          <div className="relative h-52 flex items-end gap-2 sm:gap-3 pl-8 pr-2 pb-7">
            {/* Horizontal grid lines */}
            {yTicks.map((tick) => {
              const bottomPct = (tick / scaleMax) * 100;
              return (
                <div
                  key={tick}
                  className="absolute left-0 right-0 flex items-center pointer-events-none"
                  style={{ bottom: `calc(${bottomPct}% * 0.85 + 1.75rem)` }}
                >
                  <span className="w-6 text-right text-[11px] font-mono tabular-nums text-slate-400 pr-2">
                    {tick}
                  </span>
                  <div className="flex-1 border-t border-slate-100" />
                </div>
              );
            })}

            {/* Bars */}
            {months.map((m) => {
              const isHovered = hoveredId === m.id;
              const valA = metricMode === 'days' ? m.hes : m.effectiveWeeks;
              const valB = metricMode === 'days' ? m.heb : m.ineffectiveWeeks;
              const hA = Math.max(2, (valA / scaleMax) * 85);
              const hB = valB === 0 ? 0 : Math.max(2, (valB / scaleMax) * 85);

              return (
                <button
                  type="button"
                  key={m.id}
                  onMouseEnter={() => setHoveredId(m.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(m.id)}
                  onBlur={() => setHoveredId(null)}
                  className={`relative z-10 flex-1 h-full flex flex-col justify-end items-center rounded-md px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isHovered ? 'bg-slate-50' : ''
                  }`}
                  aria-label={`${m.name}: ${
                    metricMode === 'days'
                      ? `HES ${m.hes} hari, HEB ${m.heb} hari`
                      : `Efektif ${m.effectiveWeeks} pekan, tidak efektif ${m.ineffectiveWeeks} pekan`
                  }`}
                >
                  <div className="w-full max-w-[44px] h-[85%] flex items-end justify-center gap-1">
                    <div
                      className={`w-1/2 rounded-t-sm transition-opacity ${
                        metricMode === 'days' ? 'bg-blue-700' : 'bg-emerald-600'
                      } ${hoveredId && !isHovered ? 'opacity-45' : 'opacity-100'}`}
                      style={{ height: `${hA}%` }}
                      title={`${metricMode === 'days' ? 'HES' : 'Efektif'}: ${valA}`}
                    />
                    <div
                      className={`w-1/2 rounded-t-sm transition-opacity ${
                        metricMode === 'days' ? 'bg-emerald-600' : 'bg-rose-500'
                      } ${hoveredId && !isHovered ? 'opacity-45' : 'opacity-100'}`}
                      style={{ height: `${hB}%` }}
                      title={`${metricMode === 'days' ? 'HEB' : 'Tidak Efektif'}: ${valB}`}
                    />
                  </div>
                  <span className="absolute bottom-1 text-[11px] font-medium text-slate-600 whitespace-nowrap">
                    {m.shortName}
                    {months.length > 6 ? ` '${String(m.year).slice(2)}` : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
