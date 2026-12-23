import { CATEGORY_META } from '../data/defaultData';
import {
  AppState,
  MonthRow,
  SchoolDaysMode,
  SemesterId,
  SpecialDateEntry,
} from '../types/calendar';

export const STORAGE_KEY = 'rpe_2026_2027_state_v1';

export const DAY_HEADERS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
export const DAY_SHORT_ID = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];

const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function formatIndonesianDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(y, m - 1, d);
  const dayName = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][dateObj.getDay()];
  return `${dayName}, ${d} ${MONTH_NAMES_ID[m - 1]} ${y}`;
}

export function isWeekendDay(dayOfWeek: number, schoolDaysMode: SchoolDaysMode): boolean {
  if (schoolDaysMode === 5) {
    return dayOfWeek === 0 || dayOfWeek === 6; // Minggu & Sabtu libur
  }
  return dayOfWeek === 0; // Hanya Minggu libur (6 hari sekolah)
}

export function computeMonthCountsFromCalendar(
  month: MonthRow,
  specialDates: Record<string, SpecialDateEntry>,
  schoolDaysMode: SchoolDaysMode
): { hes: number; heb: number; schoolWeekdays: number; effectiveWeekEstimate: number } {
  const daysInMonth = new Date(month.year, month.monthIndex + 1, 0).getDate();
  let hes = 0;
  let heb = 0;
  let schoolWeekdays = 0;

  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(month.year, month.monthIndex, d).getDay();
    if (isWeekendDay(dow, schoolDaysMode)) continue;
    schoolWeekdays++;

    const iso = toIsoDate(month.year, month.monthIndex, d);
    const entry = specialDates[iso];
    if (!entry) {
      hes++;
      heb++;
    } else {
      const meta = CATEGORY_META[entry.category];
      if (meta.countsAsHes) hes++;
      if (meta.countsAsHeb) heb++;
    }
  }

  const daysPerWeek = schoolDaysMode === 5 ? 5 : 6;
  const effectiveWeekEstimate = Math.min(month.totalWeeks, Math.round(heb / daysPerWeek));

  return { hes, heb, schoolWeekdays, effectiveWeekEstimate };
}

export function sumMonths(months: MonthRow[]) {
  return months.reduce(
    (acc, m) => ({
      totalWeeks: acc.totalWeeks + m.totalWeeks,
      ineffectiveWeeks: acc.ineffectiveWeeks + m.ineffectiveWeeks,
      effectiveWeeks: acc.effectiveWeeks + m.effectiveWeeks,
      hes: acc.hes + m.hes,
      heb: acc.heb + m.heb,
    }),
    { totalWeeks: 0, ineffectiveWeeks: 0, effectiveWeeks: 0, hes: 0, heb: 0 }
  );
}

export function getSemesterLabel(semester: SemesterId): string {
  if (semester === 'sem1') return 'Semester I (Ganjil)';
  if (semester === 'sem2') return 'Semester II (Genap)';
  return '1 Tahun Penuh (TA 2026/2027)';
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadCsvReport(
  months: MonthRow[],
  jpPerWeek: number,
  semester: SemesterId,
  schoolDaysMode: SchoolDaysMode,
  schoolName: string
): void {
  const totals = sumMonths(months);
  const headers = [
    'No',
    'Bulan & Tahun',
    'Semester',
    'Jumlah Pekan',
    'Pekan Tidak Efektif',
    'Pekan Efektif',
    'HES (Hari)',
    'HEB (Hari)',
    'Alokasi JP/Pekan',
    'Total JP',
    'Keterangan / Kegiatan Utama',
  ];

  const rows = months.map((m, idx) => [
    idx + 1,
    m.name,
    m.semester === 'sem1' ? 'Semester I' : 'Semester II',
    m.totalWeeks,
    m.ineffectiveWeeks,
    m.effectiveWeeks,
    m.hes,
    m.heb,
    jpPerWeek,
    m.effectiveWeeks * jpPerWeek,
    m.notes,
  ]);

  const totalRow = [
    '',
    'JUMLAH TOTAL',
    getSemesterLabel(semester),
    totals.totalWeeks,
    totals.ineffectiveWeeks,
    totals.effectiveWeeks,
    totals.hes,
    totals.heb,
    jpPerWeek,
    totals.effectiveWeeks * jpPerWeek,
    `Pola ${schoolDaysMode} Hari Sekolah - ${schoolName || 'Sekolah'}`,
  ];

  // UTF-8 BOM ensures Excel opens Indonesian accents properly
  const csvContent =
    '\uFEFF' +
    [headers, ...rows, totalRow]
      .map((line) => line.map(escapeCsvCell).join(','))
      .join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = semester === 'all' ? 'TA_2026_2027' : semester.toUpperCase();
  link.href = url;
  link.download = `RPE_HES_HEB_${slug}_${schoolDaysMode}Hari.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function loadSavedState(): Partial<AppState> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    return parsed as Partial<AppState>;
  } catch {
    return null;
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
