import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, Download, Printer, RotateCcw } from 'lucide-react';
import { CalculatorView } from './components/CalculatorView';
import { CalendarView } from './components/CalendarView';
import { HolidaysView } from './components/HolidaysView';
import { PrintReport } from './components/PrintReport';
import { SchoolProfileView } from './components/SchoolProfileView';
import {
  DEFAULT_HOLIDAYS,
  DEFAULT_JP_ALLOCATIONS,
  DEFAULT_MONTHS,
  DEFAULT_SCHOOL_PROFILE,
  buildDefaultSpecialDates,
} from './data/defaultData';
import {
  ActiveView,
  AppState,
  HolidayItem,
  JpAllocationItem,
  MonthRow,
  SchoolDaysMode,
  SchoolProfile,
  SemesterId,
  SpecialDateEntry,
} from './types/calendar';
import {
  computeMonthCountsFromCalendar,
  downloadCsvReport,
  formatIndonesianDate,
  loadSavedState,
  saveState,
} from './utils/calendarMath';

function createInitialState(): AppState {
  const saved = loadSavedState();
  const defaultSpecialDates = buildDefaultSpecialDates();

  return {
    months:
      Array.isArray(saved?.months) && saved.months.length === 12
        ? saved.months
        : DEFAULT_MONTHS.map((m) => ({ ...m })),
    jpPerWeek:
      typeof saved?.jpPerWeek === 'number' && saved.jpPerWeek >= 1
        ? saved.jpPerWeek
        : 4,
    schoolDaysMode: saved?.schoolDaysMode === 6 ? 6 : 5,
    specialDates:
      saved?.specialDates && typeof saved.specialDates === 'object'
        ? saved.specialDates
        : defaultSpecialDates,
    customHolidays: Array.isArray(saved?.customHolidays)
      ? saved.customHolidays
      : [],
    jpAllocations:
      Array.isArray(saved?.jpAllocations) && saved.jpAllocations.length > 0
        ? saved.jpAllocations
        : DEFAULT_JP_ALLOCATIONS.map((a) => ({ ...a })),
    profile:
      saved?.profile && typeof saved.profile === 'object'
        ? { ...DEFAULT_SCHOOL_PROFILE, ...saved.profile }
        : { ...DEFAULT_SCHOOL_PROFILE },
  };
}

const NAV_ITEMS: { id: ActiveView; label: string }[] = [
  { id: 'calculator', label: 'Kalkulator' },
  { id: 'calendar', label: 'Kalender' },
  { id: 'holidays', label: 'Hari Libur' },
  { id: 'profile', label: 'Pengesahan' },
];

export default function App() {
  const [state, setState] = useState<AppState>(createInitialState);
  const [semester, setSemester] = useState<SemesterId>('sem1');
  const [activeView, setActiveView] = useState<ActiveView>('calculator');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  };

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const filteredMonths = useMemo(() => {
    if (semester === 'all') return state.months;
    return state.months.filter((m) => m.semester === semester);
  }, [state.months, semester]);

  const allHolidays = useMemo<HolidayItem[]>(() => {
    return [...DEFAULT_HOLIDAYS, ...state.customHolidays];
  }, [state.customHolidays]);

  const handleUpdateMonthField = (
    monthId: string,
    field: 'totalWeeks' | 'ineffectiveWeeks' | 'effectiveWeeks' | 'hes' | 'heb',
    rawValue: number
  ) => {
    const value = Number.isFinite(rawValue) ? Math.max(0, Math.round(rawValue)) : 0;
    setState((prev) => ({
      ...prev,
      months: prev.months.map((m): MonthRow => {
        if (m.id !== monthId) return m;
        const next = { ...m, [field]: value };
        if (field === 'totalWeeks' || field === 'ineffectiveWeeks') {
          next.effectiveWeeks = Math.max(0, next.totalWeeks - next.ineffectiveWeeks);
        } else if (field === 'effectiveWeeks') {
          next.ineffectiveWeeks = Math.max(0, next.totalWeeks - next.effectiveWeeks);
        }
        return next;
      }),
    }));
  };

  const handleUpdateMonthNotes = (monthId: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      months: prev.months.map((m) => (m.id === monthId ? { ...m, notes } : m)),
    }));
  };

  const handleSwitchSchoolDays = (mode: SchoolDaysMode) => {
    if (mode === state.schoolDaysMode) return;
    setState((prev) => ({
      ...prev,
      schoolDaysMode: mode,
      months: prev.months.map((m) => {
        const calc = computeMonthCountsFromCalendar(m, prev.specialDates, mode);
        return {
          ...m,
          hes: calc.hes,
          heb: calc.heb,
        };
      }),
    }));
    showToast(`Pola diubah ke ${mode} Hari Sekolah. Nilai HES & HEB diperbarui dari kalender.`);
  };

  const handleSyncFromCalendar = () => {
    setState((prev) => ({
      ...prev,
      months: prev.months.map((m) => {
        const calc = computeMonthCountsFromCalendar(
          m,
          prev.specialDates,
          prev.schoolDaysMode
        );
        return {
          ...m,
          hes: calc.hes,
          heb: calc.heb,
        };
      }),
    }));
    showToast('HES & HEB berhasil dihitung ulang dari Kalender Interaktif.');
  };

  const handleSetDateEvent = (isoDate: string, entry: SpecialDateEntry | null) => {
    setState((prev) => {
      const nextDates = { ...prev.specialDates };
      if (!entry) {
        delete nextDates[isoDate];
      } else {
        nextDates[isoDate] = entry;
      }
      return {
        ...prev,
        specialDates: nextDates,
      };
    });
    showToast(
      entry
        ? `Ditandai: ${formatIndonesianDate(isoDate)}`
        : `Tanggal ${formatIndonesianDate(isoDate)} dikembalikan ke efektif normal.`
    );
  };

  const handleAddCustomHoliday = ({
    dateIso,
    name,
  }: {
    dateIso: string;
    name: string;
  }) => {
    const [, monthStr] = dateIso.split('-');
    const monthNum = Number(monthStr);
    const itemSemester: 'sem1' | 'sem2' = monthNum >= 7 ? 'sem1' : 'sem2';
    const newItem: HolidayItem = {
      id: `custom-${Date.now()}`,
      semester: itemSemester,
      dateLabel: formatIndonesianDate(dateIso),
      isoDate: dateIso,
      name,
      type: 'kustom',
    };
    setState((prev) => ({
      ...prev,
      customHolidays: [...prev.customHolidays, newItem],
      specialDates: {
        ...prev.specialDates,
        [dateIso]: {
          category: 'holiday',
          label: name,
          isCustom: true,
        },
      },
    }));
    showToast(`Libur "${name}" ditambahkan ke daftar & kalender.`);
  };

  const handleRemoveCustomHoliday = (id: string) => {
    setState((prev) => {
      const target = prev.customHolidays.find((h) => h.id === id);
      const nextDates = { ...prev.specialDates };
      if (target?.isoDate && nextDates[target.isoDate]?.isCustom) {
        delete nextDates[target.isoDate];
      }
      return {
        ...prev,
        customHolidays: prev.customHolidays.filter((h) => h.id !== id),
        specialDates: nextDates,
      };
    });
    showToast('Libur khusus sekolah dihapus.');
  };

  const handleAddAllocation = () => {
    const item: JpAllocationItem = {
      id: `alloc-${Date.now()}`,
      label: 'Kegiatan Pembelajaran Tambahan',
      weeks: 0,
      note: '',
    };
    setState((prev) => ({
      ...prev,
      jpAllocations: [...prev.jpAllocations, item],
    }));
  };

  const handleUpdateAllocation = (
    id: string,
    patch: Partial<Pick<JpAllocationItem, 'label' | 'weeks' | 'note'>>
  ) => {
    setState((prev) => ({
      ...prev,
      jpAllocations: prev.jpAllocations.map((a) =>
        a.id === id ? { ...a, ...patch } : a
      ),
    }));
  };

  const handleRemoveAllocation = (id: string) => {
    setState((prev) => ({
      ...prev,
      jpAllocations: prev.jpAllocations.filter((a) => a.id !== id),
    }));
  };

  const handleChangeProfile = (patch: Partial<SchoolProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const handleExportCsv = () => {
    downloadCsvReport(
      filteredMonths,
      state.jpPerWeek,
      semester,
      state.schoolDaysMode,
      state.profile.schoolName
    );
    showToast('File CSV (kompatibel Excel) berhasil diunduh.');
  };

  const handleConfirmReset = () => {
    setState({
      months: DEFAULT_MONTHS.map((m) => ({ ...m })),
      jpPerWeek: 4,
      schoolDaysMode: 5,
      specialDates: buildDefaultSpecialDates(),
      customHolidays: [],
      jpAllocations: DEFAULT_JP_ALLOCATIONS.map((a) => ({ ...a })),
      profile: { ...DEFAULT_SCHOOL_PROFILE },
    });
    setShowResetConfirm(false);
    showToast('Seluruh data dikembalikan ke kalender resmi TA 2026/2027.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar — Strict 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('calculator')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            RPE 2026/2027
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 h-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`relative h-full inline-flex items-center text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:text-blue-700 ${
                    isActive
                      ? 'text-blue-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-blue-700"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Cetak PDF</span>
          </button>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-slate-100 px-4 flex items-center gap-5 overflow-x-auto h-11"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`relative h-full inline-flex items-center text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-blue-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-blue-700"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 no-print">
        {/* Page Title & Unboxed Metadata */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Kalkulator Pekan Efektif, HES &amp; HEB
            </h1>
            <p className="text-sm text-slate-600 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>Kalender Pendidikan PAUD, SD &amp; SMP</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>TA {state.profile.academicYear}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Pola {state.schoolDaysMode} Hari Sekolah</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Tersimpan otomatis di perangkat</span>
            </p>
          </div>
        </div>

        {/* Workspace Controls Toolbar */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {/* Semester Segmented Control */}
            <div
              role="tablist"
              aria-label="Pilih semester"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {(
                [
                  { id: 'sem1', label: 'Semester I' },
                  { id: 'sem2', label: 'Semester II' },
                  { id: 'all', label: '1 Tahun' },
                ] as { id: SemesterId; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={semester === tab.id}
                  onClick={() => setSemester(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    semester === tab.id
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 5 / 6 School Day Mode Toggle */}
            <div
              role="group"
              aria-label="Pola hari sekolah"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {([5, 6] as SchoolDaysMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleSwitchSchoolDays(mode)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    state.schoolDaysMode === mode
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode} Hari
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* JP per week input */}
            <label
              htmlFor="jp-per-week"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600"
            >
              <Clock className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">JP / Pekan:</span>
              <input
                id="jp-per-week"
                type="number"
                min={1}
                max={60}
                value={state.jpPerWeek}
                onChange={(e) => {
                  const val = Math.max(1, Math.min(60, Number(e.target.value) || 1));
                  setState((prev) => ({ ...prev, jpPerWeek: val }));
                }}
                className="w-16 h-9 text-center font-mono tabular-nums text-sm font-bold text-blue-800 bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              />
            </label>

            <span className="hidden sm:inline-block w-px h-5 bg-slate-200" aria-hidden="true" />

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Ekspor CSV
            </button>

            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-xs font-medium text-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Data
            </button>
          </div>
        </div>

        {/* Active View */}
        {activeView === 'calculator' && (
          <CalculatorView
            months={filteredMonths}
            semester={semester}
            schoolDaysMode={state.schoolDaysMode}
            jpPerWeek={state.jpPerWeek}
            jpAllocations={state.jpAllocations}
            onUpdateMonthField={handleUpdateMonthField}
            onUpdateMonthNotes={handleUpdateMonthNotes}
            onSyncFromCalendar={handleSyncFromCalendar}
            onAddAllocation={handleAddAllocation}
            onUpdateAllocation={handleUpdateAllocation}
            onRemoveAllocation={handleRemoveAllocation}
          />
        )}

        {activeView === 'calendar' && (
          <CalendarView
            months={filteredMonths}
            specialDates={state.specialDates}
            schoolDaysMode={state.schoolDaysMode}
            onSetDateEvent={handleSetDateEvent}
            onSyncFromCalendar={handleSyncFromCalendar}
          />
        )}

        {activeView === 'holidays' && (
          <HolidaysView
            holidays={allHolidays}
            semester={semester}
            onAddHoliday={handleAddCustomHoliday}
            onRemoveCustomHoliday={handleRemoveCustomHoliday}
          />
        )}

        {activeView === 'profile' && (
          <SchoolProfileView
            profile={state.profile}
            onChangeProfile={handleChangeProfile}
            onPrint={handlePrint}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Kalkulator Pekan Efektif, HES &amp; HEB · Tahun Ajaran {state.profile.academicYear}
          </span>
          <span>
            Semua perubahan tersimpan secara lokal di peramban Anda.
          </span>
        </div>
      </footer>

      {/* Print-Only Official A4 Layout */}
      <PrintReport
        months={filteredMonths}
        semester={semester}
        schoolDaysMode={state.schoolDaysMode}
        jpPerWeek={state.jpPerWeek}
        jpAllocations={state.jpAllocations}
        profile={state.profile}
      />

      {/* Reset Confirmation Modal (No window.confirm) */}
      {showResetConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[1px] p-4 no-print"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-lg">
            <h2
              id="reset-dialog-title"
              className="text-base font-semibold text-slate-900"
            >
              Reset ke Data Asli TA 2026/2027?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Seluruh perubahan tabel, penanda tanggal khusus di kalender, libur tambahan, alokasi JP, dan identitas sekolah akan dikembalikan ke nilai awal.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium transition-colors"
              >
                Ya, Reset Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm bg-slate-900 text-white text-xs font-medium px-4 py-3 rounded-lg shadow-lg no-print"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
