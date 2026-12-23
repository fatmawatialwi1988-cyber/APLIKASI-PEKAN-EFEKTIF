import React from 'react';
import {
  AlertTriangle,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { OFFICIAL_REFERENCE } from '../data/defaultData';
import {
  JpAllocationItem,
  MonthRow,
  SchoolDaysMode,
  SemesterId,
} from '../types/calendar';
import { getSemesterLabel, sumMonths } from '../utils/calendarMath';
import { OverviewChart } from './OverviewChart';

interface CalculatorViewProps {
  months: MonthRow[];
  semester: SemesterId;
  schoolDaysMode: SchoolDaysMode;
  jpPerWeek: number;
  jpAllocations: JpAllocationItem[];
  onUpdateMonthField: (
    monthId: string,
    field: 'totalWeeks' | 'ineffectiveWeeks' | 'effectiveWeeks' | 'hes' | 'heb',
    value: number
  ) => void;
  onUpdateMonthNotes: (monthId: string, notes: string) => void;
  onSyncFromCalendar: () => void;
  onAddAllocation: () => void;
  onUpdateAllocation: (
    id: string,
    patch: Partial<Pick<JpAllocationItem, 'label' | 'weeks' | 'note'>>
  ) => void;
  onRemoveAllocation: (id: string) => void;
}

export const CalculatorView: React.FC<CalculatorViewProps> = ({
  months,
  semester,
  schoolDaysMode,
  jpPerWeek,
  jpAllocations,
  onUpdateMonthField,
  onUpdateMonthNotes,
  onSyncFromCalendar,
  onAddAllocation,
  onUpdateAllocation,
  onRemoveAllocation,
}) => {
  const totals = sumMonths(months);
  const totalJp = totals.effectiveWeeks * jpPerWeek;
  const allocatedWeeks = jpAllocations.reduce((sum, item) => sum + item.weeks, 0);
  const allocatedJp = allocatedWeeks * jpPerWeek;
  const remainingWeeks = totals.effectiveWeeks - allocatedWeeks;
  const remainingJp = remainingWeeks * jpPerWeek;

  const ref = OFFICIAL_REFERENCE[semester];
  const diffWeeks = totals.effectiveWeeks - ref.effectiveWeeks;
  const diffHes = totals.hes - ref.hes;
  const diffHeb = totals.heb - ref.heb;

  const ineffectivePct =
    totals.totalWeeks > 0
      ? Math.round((totals.effectiveWeeks / totals.totalWeeks) * 100)
      : 0;

  const formatDelta = (val: number, unit: string) => {
    if (val === 0) return 'Sesuai acuan';
    return `${val > 0 ? '+' : ''}${val} ${unit}`;
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Strip — Single-level flat hairline surfaces */}
      <section aria-label="Ringkasan perhitungan" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500">Total Pekan</div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-900">
              {totals.totalWeeks}
            </span>
            <span className="text-xs text-slate-500">pekan</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {months.length} bulan · {schoolDaysMode} hari/pekan
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-emerald-700">Pekan Efektif</div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-emerald-700">
              {totals.effectiveWeeks}
            </span>
            <span className="text-xs text-slate-500">pekan</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
            {ineffectivePct}% dari total pekan
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-rose-700">Pekan Tidak Efektif</div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-rose-700">
              {totals.ineffectiveWeeks}
            </span>
            <span className="text-xs text-slate-500">pekan</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Libur, ujian &amp; kegiatan
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-blue-800">Hari Efektif Sekolah</div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-blue-800">
              {totals.hes}
            </span>
            <span className="text-xs text-slate-500">hari (HES)</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Acuan: <span className="font-mono tabular-nums">{ref.hes}</span> hari
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-900">HEB &amp; Total JP</div>
          <div className="mt-2 flex items-baseline gap-2 flex-wrap">
            <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-900">
              {totals.heb}
            </span>
            <span className="text-xs text-slate-500">hari</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-lg font-bold text-blue-700">
              {totalJp}
            </span>
            <span className="text-xs text-slate-500">JP</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {totals.effectiveWeeks} pekan × {jpPerWeek} JP
          </div>
        </div>
      </section>

      {/* Main Editable Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Rincian Pekan Efektif, HES &amp; HEB
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {getSemesterLabel(semester)} · Setiap angka dan keterangan dapat diedit langsung dan tersimpan otomatis.
            </p>
          </div>
          <button
            type="button"
            onClick={onSyncFromCalendar}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Hitung Ulang dari Kalender
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 pl-5 pr-2 w-10 text-center">No</th>
                <th className="py-3 px-3 min-w-[140px]">Bulan &amp; Tahun</th>
                <th className="py-3 px-2 text-center w-24">Total Pekan</th>
                <th className="py-3 px-2 text-center w-28">Tidak Efektif</th>
                <th className="py-3 px-2 text-center w-24">Efektif</th>
                <th className="py-3 px-2 text-center w-24">HES (Hari)</th>
                <th className="py-3 px-2 text-center w-24">HEB (Hari)</th>
                <th className="py-3 px-3 text-right w-24">Total JP</th>
                <th className="py-3 pl-3 pr-5 min-w-[260px]">Keterangan / Kegiatan Utama</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {months.map((m, idx) => {
                const rowJp = m.effectiveWeeks * jpPerWeek;
                const weekMismatch = m.effectiveWeeks + m.ineffectiveWeeks !== m.totalWeeks;
                const dayMismatch = m.heb > m.hes;

                return (
                  <tr
                    key={m.id}
                    className={`transition-colors hover:bg-slate-50/80 ${
                      weekMismatch || dayMismatch ? 'bg-amber-50/40' : ''
                    }`}
                  >
                    <td className="py-2.5 pl-5 pr-2 text-center text-xs font-mono tabular-nums text-slate-400">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{m.name}</div>
                      <div className="text-xs text-slate-500">
                        {m.semester === 'sem1' ? 'Semester I' : 'Semester II'}
                      </div>
                    </td>
                    <td className="py-2 px-2 text-center">
                      <input
                        type="number"
                        min={0}
                        max={6}
                        value={m.totalWeeks}
                        aria-label={`Jumlah pekan ${m.name}`}
                        onChange={(e) =>
                          onUpdateMonthField(m.id, 'totalWeeks', Number(e.target.value))
                        }
                        className="w-16 h-9 text-center font-mono tabular-nums text-sm font-medium text-slate-900 bg-white border border-slate-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-blue-600"
                      />
                    </td>
                    <td className="py-2 px-2 text-center">
                      <input
                        type="number"
                        min={0}
                        max={6}
                        value={m.ineffectiveWeeks}
                        aria-label={`Pekan tidak efektif ${m.name}`}
                        onChange={(e) =>
                          onUpdateMonthField(m.id, 'ineffectiveWeeks', Number(e.target.value))
                        }
                        className="w-16 h-9 text-center font-mono tabular-nums text-sm font-semibold text-rose-700 bg-white border border-rose-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:border-rose-500"
                      />
                    </td>
                    <td className="py-2 px-2 text-center">
                      <input
                        type="number"
                        min={0}
                        max={6}
                        value={m.effectiveWeeks}
                        aria-label={`Pekan efektif ${m.name}`}
                        onChange={(e) =>
                          onUpdateMonthField(m.id, 'effectiveWeeks', Number(e.target.value))
                        }
                        className="w-16 h-9 text-center font-mono tabular-nums text-sm font-semibold text-emerald-700 bg-white border border-emerald-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:border-emerald-600"
                      />
                    </td>
                    <td className="py-2 px-2 text-center">
                      <input
                        type="number"
                        min={0}
                        max={31}
                        value={m.hes}
                        aria-label={`HES ${m.name}`}
                        onChange={(e) =>
                          onUpdateMonthField(m.id, 'hes', Number(e.target.value))
                        }
                        className="w-16 h-9 text-center font-mono tabular-nums text-sm font-semibold text-blue-800 bg-white border border-blue-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-blue-600"
                      />
                    </td>
                    <td className="py-2 px-2 text-center">
                      <input
                        type="number"
                        min={0}
                        max={31}
                        value={m.heb}
                        aria-label={`HEB ${m.name}`}
                        onChange={(e) =>
                          onUpdateMonthField(m.id, 'heb', Number(e.target.value))
                        }
                        className="w-16 h-9 text-center font-mono tabular-nums text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-blue-600"
                      />
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                      {rowJp} JP
                    </td>
                    <td className="py-2 pl-3 pr-5">
                      <input
                        type="text"
                        value={m.notes}
                        aria-label={`Keterangan ${m.name}`}
                        onChange={(e) => onUpdateMonthNotes(m.id, e.target.value)}
                        placeholder="Tambahkan agenda atau catatan bulan ini..."
                        className="w-full h-9 px-2.5 text-xs text-slate-700 bg-transparent hover:bg-white focus:bg-white border border-transparent hover:border-slate-200 focus:border-blue-500 rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                      />
                      {(weekMismatch || dayMismatch) && (
                        <div className="mt-1 flex items-center gap-1 text-[11px] font-medium text-amber-800">
                          <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>
                            {weekMismatch
                              ? `Efektif + tidak efektif (${m.effectiveWeeks + m.ineffectiveWeeks}) ≠ total pekan (${m.totalWeeks})`
                              : `HEB (${m.heb}) melebihi HES (${m.hes})`}
                          </span>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 border-t-2 border-slate-200 text-sm font-semibold text-slate-900">
                <td colSpan={2} className="py-3.5 pl-5 pr-3 text-right text-xs text-slate-600">
                  Jumlah Total
                </td>
                <td className="py-3.5 px-2 text-center font-mono tabular-nums">
                  {totals.totalWeeks}
                </td>
                <td className="py-3.5 px-2 text-center font-mono tabular-nums text-rose-700">
                  {totals.ineffectiveWeeks}
                </td>
                <td className="py-3.5 px-2 text-center font-mono tabular-nums text-emerald-700">
                  {totals.effectiveWeeks}
                </td>
                <td className="py-3.5 px-2 text-center font-mono tabular-nums text-blue-800">
                  {totals.hes}
                </td>
                <td className="py-3.5 px-2 text-center font-mono tabular-nums text-slate-900">
                  {totals.heb}
                </td>
                <td className="py-3.5 px-3 text-right font-mono tabular-nums text-blue-800 whitespace-nowrap">
                  {totalJp} JP
                </td>
                <td className="py-3.5 pl-3 pr-5 text-xs font-normal text-slate-500">
                  {getSemesterLabel(semester)} · {jpPerWeek} JP / pekan
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* Monthly Visual Chart */}
      <OverviewChart months={months} />

      {/* Bottom 2-column grid: Distribusi JP (Prota/Promes) + Rekonsiliasi Acuan Resmi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Distribusi Alokasi JP */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Distribusi Alokasi Jam Pelajaran (JP)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Rencanakan pembagian pekan efektif ke KBM inti, asesmen, remedial, dan cadangan.
              </p>
            </div>
            <button
              type="button"
              onClick={onAddAllocation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Tambah Pos
            </button>
          </div>

          <div className="divide-y divide-slate-100 mt-1 flex-1">
            {jpAllocations.map((item) => (
              <div
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3"
              >
                <div className="flex-1 min-w-0 space-y-1">
                  <input
                    type="text"
                    value={item.label}
                    aria-label="Nama pos alokasi JP"
                    onChange={(e) =>
                      onUpdateAllocation(item.id, { label: e.target.value })
                    }
                    className="w-full text-sm font-medium text-slate-900 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 rounded px-1.5 py-0.5 focus-visible:outline-none"
                  />
                  <input
                    type="text"
                    value={item.note}
                    aria-label="Catatan pos alokasi JP"
                    onChange={(e) =>
                      onUpdateAllocation(item.id, { note: e.target.value })
                    }
                    placeholder="Keterangan singkat..."
                    className="w-full text-xs text-slate-500 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 rounded px-1.5 py-0.5 focus-visible:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 shrink-0 pl-1.5 sm:pl-0">
                  <input
                    type="number"
                    min={0}
                    max={52}
                    value={item.weeks}
                    aria-label={`Jumlah pekan untuk ${item.label}`}
                    onChange={(e) =>
                      onUpdateAllocation(item.id, {
                        weeks: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-16 h-8 text-center font-mono tabular-nums text-xs font-semibold text-slate-900 border border-slate-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  />
                  <span className="text-xs text-slate-500 w-9">pekan</span>
                  <span className="font-mono tabular-nums text-xs font-semibold text-blue-800 w-16 text-right">
                    {item.weeks * jpPerWeek} JP
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveAllocation(item.id)}
                    aria-label={`Hapus ${item.label}`}
                    className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 mt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="text-slate-600">
              Terdistribusi:{' '}
              <strong className="font-mono tabular-nums text-slate-900">
                {allocatedWeeks} pekan ({allocatedJp} JP)
              </strong>{' '}
              dari {totals.effectiveWeeks} pekan efektif ({totalJp} JP)
            </div>
            <div
              className={`font-semibold font-mono tabular-nums ${
                remainingWeeks === 0
                  ? 'text-emerald-700'
                  : remainingWeeks > 0
                  ? 'text-amber-700'
                  : 'text-rose-700'
              }`}
            >
              {remainingWeeks === 0
                ? 'Pas · Sisa 0 JP'
                : remainingWeeks > 0
                ? `Belum terbagi: ${remainingWeeks} pekan (${remainingJp} JP)`
                : `Melebihi: ${Math.abs(remainingWeeks)} pekan (${Math.abs(remainingJp)} JP)`}
            </div>
          </div>
        </section>

        {/* Acuan Resmi Dokumen Sumber & Rekonsiliasi */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Acuan Resmi Dokumen Sumber
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan langsung antara tabel Anda dengan rekap resmi kalender pendidikan TA 2026/2027.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 text-left font-medium">Komponen</th>
                    <th className="py-2 text-right font-medium">Tabel Anda</th>
                    <th className="py-2 text-right font-medium">Acuan Resmi</th>
                    <th className="py-2 text-right font-medium">Selisih</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2.5 text-slate-700 font-medium">Pekan Efektif</td>
                    <td className="py-2.5 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {totals.effectiveWeeks} pkn
                    </td>
                    <td className="py-2.5 text-right font-mono tabular-nums text-slate-600">
                      {ref.effectiveWeeks} pkn
                    </td>
                    <td
                      className={`py-2.5 text-right font-mono tabular-nums font-medium ${
                        diffWeeks === 0 ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {formatDelta(diffWeeks, 'pkn')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-700 font-medium">HES</td>
                    <td className="py-2.5 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {totals.hes} hari
                    </td>
                    <td className="py-2.5 text-right font-mono tabular-nums text-slate-600">
                      {ref.hes} hari
                    </td>
                    <td
                      className={`py-2.5 text-right font-mono tabular-nums font-medium ${
                        diffHes === 0 ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {formatDelta(diffHes, 'hari')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-700 font-medium">HEB</td>
                    <td className="py-2.5 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {totals.heb} hari
                    </td>
                    <td className="py-2.5 text-right font-mono tabular-nums text-slate-600">
                      {ref.heb} hari
                    </td>
                    <td
                      className={`py-2.5 text-right font-mono tabular-nums font-medium ${
                        diffHeb === 0 ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {formatDelta(diffHeb, 'hari')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600 leading-relaxed">
            <p>
              <strong>Catatan audit sumber:</strong> Pada dokumen sumber Semester II (Jan–Jun 2027), penjumlahan rincian bulanan HES menghasilkan <span className="font-mono tabular-nums font-semibold">95 hari</span>, sedangkan angka ringkasan dokumen tertulis <span className="font-mono tabular-nums font-semibold">96 hari</span> (selisih 1 hari).
            </p>
            <p className="text-slate-500">
              Jenjang TK/PAUD dapat menyesuaikan kegiatan pada hari libur sekolah sesuai kebijakan satuan pendidikan.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
