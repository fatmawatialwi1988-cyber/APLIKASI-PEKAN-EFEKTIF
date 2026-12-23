import React, { useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { CATEGORY_META, CATEGORY_ORDER } from '../data/defaultData';
import {
  DateEventCategory,
  MonthRow,
  SchoolDaysMode,
  SpecialDateEntry,
} from '../types/calendar';
import {
  DAY_SHORT_ID,
  computeMonthCountsFromCalendar,
  formatIndonesianDate,
  isWeekendDay,
  toIsoDate,
} from '../utils/calendarMath';

interface CalendarViewProps {
  months: MonthRow[];
  specialDates: Record<string, SpecialDateEntry>;
  schoolDaysMode: SchoolDaysMode;
  onSetDateEvent: (isoDate: string, entry: SpecialDateEntry | null) => void;
  onSyncFromCalendar: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  months,
  specialDates,
  schoolDaysMode,
  onSetDateEvent,
  onSyncFromCalendar,
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] =
    useState<DateEventCategory | null>(null);
  const [selectedIso, setSelectedIso] = useState<string | null>(null);
  const [draftCategory, setDraftCategory] = useState<DateEventCategory>('holiday');
  const [draftLabel, setDraftLabel] = useState<string>('');

  const handleSelectDate = (iso: string) => {
    const existing = specialDates[iso];
    setSelectedIso(iso);
    if (existing) {
      setDraftCategory(existing.category);
      setDraftLabel(existing.label);
    } else {
      setDraftCategory('holiday');
      setDraftLabel('Libur / Kegiatan Khusus Sekolah');
    }
  };

  const handleSaveDateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIso) return;
    if (draftCategory === 'normal') {
      onSetDateEvent(selectedIso, null);
    } else {
      onSetDateEvent(selectedIso, {
        category: draftCategory,
        label: draftLabel.trim() || CATEGORY_META[draftCategory].label,
        isCustom: true,
      });
    }
    setSelectedIso(null);
  };

  const handleClearDateEvent = () => {
    if (!selectedIso) return;
    onSetDateEvent(selectedIso, null);
    setSelectedIso(null);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar & Interactive Legend */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Kalender Pendidikan Interaktif TA 2026/2027
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Klik tanggal mana saja untuk menandai libur atau agenda sekolah · Klik kategori di bawah untuk menyorot tanggal.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {activeCategoryFilter && (
              <button
                type="button"
                onClick={() => setActiveCategoryFilter(null)}
                className="px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                Tampilkan Semua
              </button>
            )}
            <button
              type="button"
              onClick={onSyncFromCalendar}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Sinkronkan ke Tabel
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-4">
          {CATEGORY_ORDER.map((catId) => {
            const meta = CATEGORY_META[catId];
            const isActive = activeCategoryFilter === catId;
            return (
              <button
                key={catId}
                type="button"
                onClick={() =>
                  setActiveCategoryFilter(isActive ? null : catId)
                }
                className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-xs shrink-0 ${meta.swatchClass}`}
                  aria-hidden="true"
                />
                <span className="truncate">{meta.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Inline Editor Panel when a Date is Selected */}
      {selectedIso && (
        <section
          aria-label="Ubah status tanggal"
          className="bg-white border border-blue-200 rounded-xl p-5"
        >
          <form onSubmit={handleSaveDateEvent} className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Ubah Status Tanggal: {formatIndonesianDate(selectedIso)}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Perubahan langsung tersimpan dan dapat disinkronkan ke hitungan HES &amp; HEB di tabel.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIso(null)}
                aria-label="Tutup panel edit tanggal"
                className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-4">
                <label
                  htmlFor="event-category"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Kategori Hari
                </label>
                <select
                  id="event-category"
                  value={draftCategory}
                  onChange={(e) =>
                    setDraftCategory(e.target.value as DateEventCategory)
                  }
                  className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <option value="normal">Hari Efektif Belajar (Normal)</option>
                  {CATEGORY_ORDER.map((catId) => (
                    <option key={catId} value={catId}>
                      {CATEGORY_META[catId].label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-5">
                <label
                  htmlFor="event-label"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Keterangan Kegiatan / Libur
                </label>
                <input
                  id="event-label"
                  type="text"
                  value={draftLabel}
                  disabled={draftCategory === 'normal'}
                  onChange={(e) => setDraftLabel(e.target.value)}
                  placeholder="Contoh: Rapat Kerja Guru / ANBK / Classmeeting"
                  className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg disabled:bg-slate-100 disabled:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                />
              </div>

              <div className="md:col-span-3 flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 h-10 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  Simpan Tanggal
                </button>
                {specialDates[selectedIso] && (
                  <button
                    type="button"
                    onClick={handleClearDateEvent}
                    className="h-10 px-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
          </form>
        </section>
      )}

      {/* Calendar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {months.map((m) => {
          const firstDay = new Date(m.year, m.monthIndex, 1).getDay();
          const daysInMonth = new Date(m.year, m.monthIndex + 1, 0).getDate();
          const calc = computeMonthCountsFromCalendar(m, specialDates, schoolDaysMode);
          const leadingEmpty = Array.from({ length: firstDay }, (_, i) => i);
          const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

          return (
            <article
              key={m.id}
              className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col"
            >
              <div className="flex items-baseline justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                <h3 className="font-semibold text-slate-900 text-sm">{m.name}</h3>
                <div className="text-[11px] font-mono tabular-nums text-slate-500 whitespace-nowrap">
                  HES {calc.hes} · HEB {calc.heb}
                </div>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 gap-1 mb-1">
                {DAY_SHORT_ID.map((dh, idx) => {
                  const isOff = isWeekendDay(idx, schoolDaysMode);
                  return (
                    <div
                      key={`${m.id}-dh-${idx}`}
                      className={`text-center text-[11px] font-semibold py-1 rounded ${
                        isOff
                          ? 'text-rose-700 bg-rose-50'
                          : 'text-slate-500 bg-slate-50'
                      }`}
                    >
                      {dh}
                    </div>
                  );
                })}
              </div>

              {/* Days grid */}
              <div className="grid grid-cols-7 gap-1">
                {leadingEmpty.map((slot) => (
                  <div key={`${m.id}-empty-${slot}`} className="h-9" />
                ))}
                {days.map((d) => {
                  const dow = (firstDay + d - 1) % 7;
                  const iso = toIsoDate(m.year, m.monthIndex, d);
                  const entry = specialDates[iso];
                  const isOffWeekend = isWeekendDay(dow, schoolDaysMode);
                  const effectiveCategory: DateEventCategory = entry
                    ? entry.category
                    : isOffWeekend
                    ? 'holiday'
                    : 'normal';

                  const meta = CATEGORY_META[effectiveCategory];
                  const isDimmed =
                    activeCategoryFilter !== null &&
                    effectiveCategory !== activeCategoryFilter;
                  const isSelected = selectedIso === iso;

                  const tooltipText = entry
                    ? `${formatIndonesianDate(iso)} — ${entry.label}`
                    : isOffWeekend
                    ? `${formatIndonesianDate(iso)} — Akhir Pekan (${schoolDaysMode} Hari Sekolah)`
                    : `${formatIndonesianDate(iso)} — Hari Efektif Belajar`;

                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => handleSelectDate(iso)}
                      title={tooltipText}
                      aria-label={tooltipText}
                      className={`relative h-9 flex items-center justify-center rounded-md border text-xs font-mono tabular-nums transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${meta.cellClass} ${
                        isDimmed ? 'opacity-20' : 'opacity-100'
                      } ${isSelected ? 'ring-2 ring-blue-700 ring-offset-1 z-10' : ''}`}
                    >
                      {d}
                      {entry?.isCustom && (
                        <span
                          className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-blue-600 border border-white"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                {m.notes}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
};
