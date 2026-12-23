import {
  CategoryMeta,
  DateEventCategory,
  HolidayItem,
  JpAllocationItem,
  MonthRow,
  SchoolProfile,
  SpecialDateEntry,
} from '../types/calendar';

export const CATEGORY_META: Record<DateEventCategory, CategoryMeta> = {
  normal: {
    id: 'normal',
    label: 'Hari Efektif Belajar (KBM)',
    shortLabel: 'Efektif KBM',
    cellClass: 'bg-white text-slate-800 border-slate-200 hover:border-blue-400',
    swatchClass: 'bg-white border border-slate-300',
    countsAsHes: true,
    countsAsHeb: true,
  },
  holiday: {
    id: 'holiday',
    label: 'Libur / Akhir Pekan / Cuti Bersama',
    shortLabel: 'Libur Nasional',
    cellClass: 'bg-rose-600 text-white border-rose-600 font-semibold',
    swatchClass: 'bg-rose-600',
    countsAsHes: false,
    countsAsHeb: false,
  },
  semester_break: {
    id: 'semester_break',
    label: 'Libur Semester / Pra MPLS',
    shortLabel: 'Libur Semester',
    cellClass: 'bg-amber-200 text-amber-950 border-amber-300 font-semibold',
    swatchClass: 'bg-amber-200 border border-amber-400',
    countsAsHes: false,
    countsAsHeb: false,
  },
  mpls: {
    id: 'mpls',
    label: 'Awal TA & MPLS',
    shortLabel: 'Awal TA / MPLS',
    cellClass: 'bg-orange-200 text-orange-950 border-orange-300 font-semibold',
    swatchClass: 'bg-orange-200 border border-orange-400',
    countsAsHes: true,
    countsAsHeb: false,
  },
  prep: {
    id: 'prep',
    label: 'Persiapan KBM / Ujian',
    shortLabel: 'Persiapan KBM',
    cellClass: 'bg-emerald-500 text-white border-emerald-600 font-semibold',
    swatchClass: 'bg-emerald-500',
    countsAsHes: true,
    countsAsHeb: true,
  },
  exam_mid: {
    id: 'exam_mid',
    label: 'Ujian Tengah / Akhir Semester (UTS/UAS)',
    shortLabel: 'UTS / UAS',
    cellClass: 'bg-slate-600 text-white border-slate-700 font-semibold',
    swatchClass: 'bg-slate-600',
    countsAsHes: true,
    countsAsHeb: false,
  },
  tka: {
    id: 'tka',
    label: 'Perkiraan TKA SMP & SD',
    shortLabel: 'TKA',
    cellClass: 'bg-amber-600 text-white border-amber-700 font-semibold',
    swatchClass: 'bg-amber-600',
    countsAsHes: true,
    countsAsHeb: true,
  },
  exam_final: {
    id: 'exam_final',
    label: 'Pelaksanaan US SMP & SD',
    shortLabel: 'US SMP/SD',
    cellClass: 'bg-fuchsia-600 text-white border-fuchsia-700 font-semibold',
    swatchClass: 'bg-fuchsia-600',
    countsAsHes: false,
    countsAsHeb: false,
  },
  exam_makeup: {
    id: 'exam_makeup',
    label: 'Ujian Susulan',
    shortLabel: 'Ujian Susulan',
    cellClass: 'bg-purple-700 text-white border-purple-800 font-semibold',
    swatchClass: 'bg-purple-700',
    countsAsHes: true,
    countsAsHeb: false,
  },
  grading: {
    id: 'grading',
    label: 'Pengelolaan Nilai Ujian',
    shortLabel: 'Olahan Nilai',
    cellClass: 'bg-teal-200 text-teal-950 border-teal-300 font-semibold',
    swatchClass: 'bg-teal-200 border border-teal-400',
    countsAsHes: true,
    countsAsHeb: false,
  },
  report_card: {
    id: 'report_card',
    label: 'Penyerahan Rapor',
    shortLabel: 'Rapor',
    cellClass: 'bg-slate-900 text-white border-slate-900 font-semibold',
    swatchClass: 'bg-slate-900',
    countsAsHes: true,
    countsAsHeb: false,
  },
};

export const CATEGORY_ORDER: DateEventCategory[] = [
  'holiday',
  'semester_break',
  'mpls',
  'prep',
  'exam_mid',
  'tka',
  'exam_final',
  'exam_makeup',
  'grading',
  'report_card',
];

// Data sumber resmi berdasarkan Kalender Pendidikan TA 2026/2027 (5 Hari Sekolah)
export const DEFAULT_MONTHS: MonthRow[] = [
  {
    id: '2026-07',
    semester: 'sem1',
    name: 'Juli 2026',
    shortName: 'Jul',
    year: 2026,
    monthIndex: 6,
    totalWeeks: 5,
    ineffectiveWeeks: 3,
    effectiveWeeks: 2,
    hes: 15,
    heb: 12,
    notes: 'Libur Sem II (1–10), Awal TA & MPLS (13–15), Persiapan KBM (16)',
  },
  {
    id: '2026-08',
    semester: 'sem1',
    name: 'Agustus 2026',
    shortName: 'Agt',
    year: 2026,
    monthIndex: 7,
    totalWeeks: 4,
    ineffectiveWeeks: 0,
    effectiveWeeks: 4,
    hes: 19,
    heb: 19,
    notes: 'HUT RI (17), Maulid Nabi Muhammad SAW (25)',
  },
  {
    id: '2026-09',
    semester: 'sem1',
    name: 'September 2026',
    shortName: 'Sep',
    year: 2026,
    monthIndex: 8,
    totalWeeks: 5,
    ineffectiveWeeks: 0,
    effectiveWeeks: 5,
    hes: 22,
    heb: 22,
    notes: 'Hari efektif belajar penuh',
  },
  {
    id: '2026-10',
    semester: 'sem1',
    name: 'Oktober 2026',
    shortName: 'Okt',
    year: 2026,
    monthIndex: 9,
    totalWeeks: 4,
    ineffectiveWeeks: 0,
    effectiveWeeks: 4,
    hes: 22,
    heb: 22,
    notes: 'Ujian Tengah Semester I (5–9)',
  },
  {
    id: '2026-11',
    semester: 'sem1',
    name: 'November 2026',
    shortName: 'Nov',
    year: 2026,
    monthIndex: 10,
    totalWeeks: 4,
    ineffectiveWeeks: 0,
    effectiveWeeks: 4,
    hes: 21,
    heb: 21,
    notes: 'Persiapan KBM / Ujian (30)',
  },
  {
    id: '2026-12',
    semester: 'sem1',
    name: 'Desember 2026',
    shortName: 'Des',
    year: 2026,
    monthIndex: 11,
    totalWeeks: 5,
    ineffectiveWeeks: 4,
    effectiveWeeks: 1,
    hes: 17,
    heb: 8,
    notes: 'Ujian Tulis/Praktek/Susulan, Nilai, Rapor (23), Natal (24–25), Libur Sem I (21–31)',
  },
  {
    id: '2027-01',
    semester: 'sem2',
    name: 'Januari 2027',
    shortName: 'Jan',
    year: 2027,
    monthIndex: 0,
    totalWeeks: 4,
    ineffectiveWeeks: 1,
    effectiveWeeks: 3,
    hes: 15,
    heb: 15,
    notes: "Tahun Baru (1), Isra Mi'raj (5), Libur Sem I (4–8), Persiapan KBM (11)",
  },
  {
    id: '2027-02',
    semester: 'sem2',
    name: 'Februari 2027',
    shortName: 'Feb',
    year: 2027,
    monthIndex: 1,
    totalWeeks: 4,
    ineffectiveWeeks: 1,
    effectiveWeeks: 3,
    hes: 15,
    heb: 15,
    notes: 'Tahun Baru Imlek (6), Perkiraan Libur Awal Ramadhan (8–13)',
  },
  {
    id: '2027-03',
    semester: 'sem2',
    name: 'Maret 2027',
    shortName: 'Mar',
    year: 2027,
    monthIndex: 2,
    totalWeeks: 5,
    ineffectiveWeeks: 2,
    effectiveWeeks: 3,
    hes: 12,
    heb: 12,
    notes: 'Nyepi (9), Idul Fitri 1447 H (10–11), Libur Idul Fitri (8, 12, 15–20), Wafat Yesus (26), Paskah (28)',
  },
  {
    id: '2027-04',
    semester: 'sem2',
    name: 'April 2027',
    shortName: 'Apr',
    year: 2027,
    monthIndex: 3,
    totalWeeks: 4,
    ineffectiveWeeks: 0,
    effectiveWeeks: 4,
    hes: 22,
    heb: 22,
    notes: 'UTS II (5–9), Perkiraan TKA SMP & SD (12–23)',
  },
  {
    id: '2027-05',
    semester: 'sem2',
    name: 'Mei 2027',
    shortName: 'Mei',
    year: 2027,
    monthIndex: 4,
    totalWeeks: 4,
    ineffectiveWeeks: 1,
    effectiveWeeks: 3,
    hes: 13,
    heb: 13,
    notes: 'Hari Buruh (1), Kenaikan Yesus (6), US SMP & SD (10–14), Idul Adha (16–17), Waisak (20)',
  },
  {
    id: '2027-06',
    semester: 'sem2',
    name: 'Juni 2027',
    shortName: 'Jun',
    year: 2027,
    monthIndex: 5,
    totalWeeks: 4,
    ineffectiveWeeks: 2,
    effectiveWeeks: 2,
    hes: 18,
    heb: 13,
    notes: 'Hari Lahir Pancasila (1), Tahun Baru Islam (6), Ujian/Nilai, Rapor (25), Libur Sem II (28–30)',
  },
];

export const OFFICIAL_REFERENCE = {
  sem1: {
    label: 'Semester I (Juli–Desember 2026)',
    effectiveWeeks: 20,
    hes: 116,
    heb: 104,
  },
  sem2: {
    label: 'Semester II (Januari–Juni 2027)',
    effectiveWeeks: 18,
    hes: 96,
    heb: 90,
  },
  all: {
    label: 'Tahun Ajaran 2026/2027',
    effectiveWeeks: 38,
    hes: 212,
    heb: 194,
  },
};

export const DEFAULT_HOLIDAYS: HolidayItem[] = [
  { id: 'h-1', semester: 'sem1', dateLabel: '17 Agustus 2026', isoDate: '2026-08-17', name: 'Hari Kemerdekaan Republik Indonesia', type: 'nasional' },
  { id: 'h-2', semester: 'sem1', dateLabel: '25 Agustus 2026', isoDate: '2026-08-25', name: 'Maulid Nabi Muhammad SAW', type: 'nasional' },
  { id: 'h-3', semester: 'sem1', dateLabel: '24 Desember 2026', isoDate: '2026-12-24', name: 'Cuti Bersama Hari Raya Natal', type: 'cuti' },
  { id: 'h-4', semester: 'sem1', dateLabel: '25 Desember 2026', isoDate: '2026-12-25', name: 'Hari Raya Natal', type: 'nasional' },
  { id: 'h-5', semester: 'sem2', dateLabel: '1 Januari 2027', isoDate: '2027-01-01', name: 'Tahun Baru Masehi 2027', type: 'nasional' },
  { id: 'h-6', semester: 'sem2', dateLabel: '5 Januari 2027', isoDate: '2027-01-05', name: "Isra Mi'raj Nabi Muhammad SAW", type: 'nasional' },
  { id: 'h-7', semester: 'sem2', dateLabel: '6 Februari 2027', isoDate: '2027-02-06', name: 'Tahun Baru Imlek', type: 'nasional' },
  { id: 'h-8', semester: 'sem2', dateLabel: '8–13 Februari 2027', name: 'Perkiraan Libur Awal Ramadhan', type: 'sekolah' },
  { id: 'h-9', semester: 'sem2', dateLabel: '9 Maret 2027', isoDate: '2027-03-09', name: 'Hari Raya Nyepi', type: 'nasional' },
  { id: 'h-10', semester: 'sem2', dateLabel: '10–11 Maret 2027', isoDate: '2027-03-10', name: 'Hari Raya Idul Fitri 1447 H', type: 'nasional' },
  { id: 'h-11', semester: 'sem2', dateLabel: '8, 12, 15–20 Maret 2027', name: 'Perkiraan Libur Idul Fitri', type: 'sekolah' },
  { id: 'h-12', semester: 'sem2', dateLabel: '26 Maret 2027', isoDate: '2027-03-26', name: 'Wafat Yesus Kristus (Jumat Agung)', type: 'nasional' },
  { id: 'h-13', semester: 'sem2', dateLabel: '28 Maret 2027', isoDate: '2027-03-28', name: 'Kebangkitan Yesus Kristus (Paskah)', type: 'nasional' },
  { id: 'h-14', semester: 'sem2', dateLabel: '1 Mei 2027', isoDate: '2027-05-01', name: 'Hari Buruh Internasional', type: 'nasional' },
  { id: 'h-15', semester: 'sem2', dateLabel: '6 Mei 2027', isoDate: '2027-05-06', name: 'Kenaikan Yesus Kristus', type: 'nasional' },
  { id: 'h-16', semester: 'sem2', dateLabel: '16 Mei 2027', isoDate: '2027-05-16', name: 'Hari Raya Idul Adha 1448 H', type: 'nasional' },
  { id: 'h-17', semester: 'sem2', dateLabel: '17 Mei 2027', isoDate: '2027-05-17', name: 'Perkiraan Cuti Bersama Idul Adha', type: 'cuti' },
  { id: 'h-18', semester: 'sem2', dateLabel: '20 Mei 2027', isoDate: '2027-05-20', name: 'Hari Raya Waisak', type: 'nasional' },
  { id: 'h-19', semester: 'sem2', dateLabel: '1 Juni 2027', isoDate: '2027-06-01', name: 'Hari Lahir Pancasila', type: 'nasional' },
  { id: 'h-20', semester: 'sem2', dateLabel: '6 Juni 2027', isoDate: '2027-06-06', name: 'Tahun Baru Islam 1449 H', type: 'nasional' },
];

function fillRange(
  map: Record<string, SpecialDateEntry>,
  year: number,
  month: number,
  days: number[],
  category: DateEventCategory,
  label: string
) {
  for (const d of days) {
    const key = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    map[key] = { category, label };
  }
}

export function buildDefaultSpecialDates(): Record<string, SpecialDateEntry> {
  const map: Record<string, SpecialDateEntry> = {};

  // Juli 2026
  fillRange(map, 2026, 7, [1, 2, 3, 6, 7, 8, 9, 10], 'semester_break', 'Libur Akhir Semester II');
  fillRange(map, 2026, 7, [13, 14, 15], 'mpls', 'Awal Tahun Ajaran & MPLS');
  fillRange(map, 2026, 7, [16], 'prep', 'Persiapan KBM Semester I');

  // Agustus 2026
  fillRange(map, 2026, 8, [17], 'holiday', 'HUT Kemerdekaan RI');
  fillRange(map, 2026, 8, [25], 'holiday', 'Maulid Nabi Muhammad SAW');

  // Oktober 2026
  fillRange(map, 2026, 10, [5, 6, 7, 8, 9], 'exam_mid', 'Ujian Tengah Semester I (UTS)');

  // November 2026
  fillRange(map, 2026, 11, [30], 'prep', 'Persiapan KBM / Ujian Semester I');

  // Desember 2026
  fillRange(map, 2026, 12, [1, 2, 3, 4], 'prep', 'Persiapan Ujian Semester I');
  fillRange(map, 2026, 12, [7, 8, 9, 10, 11], 'exam_mid', 'Ujian Akhir Semester I (Tulis/Praktek)');
  fillRange(map, 2026, 12, [14, 15], 'exam_makeup', 'Ujian Susulan Semester I');
  fillRange(map, 2026, 12, [16, 17, 18], 'grading', 'Pengelolaan Nilai Ujian');
  fillRange(map, 2026, 12, [21, 22, 28, 29, 30, 31], 'semester_break', 'Libur Semester I');
  fillRange(map, 2026, 12, [23], 'report_card', 'Penyerahan Rapor Semester I');
  fillRange(map, 2026, 12, [24], 'holiday', 'Cuti Bersama Hari Raya Natal');
  fillRange(map, 2026, 12, [25], 'holiday', 'Hari Raya Natal');

  // Januari 2027
  fillRange(map, 2027, 1, [1], 'holiday', 'Tahun Baru Masehi 2027');
  fillRange(map, 2027, 1, [4, 6, 7, 8], 'semester_break', 'Libur Semester I');
  fillRange(map, 2027, 1, [5], 'holiday', "Isra Mi'raj Nabi Muhammad SAW");
  fillRange(map, 2027, 1, [11], 'prep', 'Persiapan KBM Semester II');

  // Februari 2027
  fillRange(map, 2027, 2, [6], 'holiday', 'Tahun Baru Imlek');
  fillRange(map, 2027, 2, [8, 9, 10, 11, 12], 'holiday', 'Perkiraan Libur Awal Ramadhan');

  // Maret 2027
  fillRange(map, 2027, 3, [8, 12, 15, 16, 17, 18, 19], 'holiday', 'Perkiraan Libur Idul Fitri');
  fillRange(map, 2027, 3, [9], 'holiday', 'Hari Raya Nyepi');
  fillRange(map, 2027, 3, [10, 11], 'holiday', 'Hari Raya Idul Fitri 1447 H');
  fillRange(map, 2027, 3, [26], 'holiday', 'Wafat Yesus Kristus (Jumat Agung)');
  fillRange(map, 2027, 3, [28], 'holiday', 'Kebangkitan Yesus Kristus (Paskah)');

  // April 2027
  fillRange(map, 2027, 4, [5, 6, 7, 8, 9], 'exam_mid', 'Ujian Tengah Semester II (UTS)');
  fillRange(map, 2027, 4, [12, 13, 14, 15, 16, 19, 20, 21, 22, 23], 'tka', 'Perkiraan TKA SMP & SD');

  // Mei 2027
  fillRange(map, 2027, 5, [1], 'holiday', 'Hari Buruh Internasional');
  fillRange(map, 2027, 5, [6], 'holiday', 'Kenaikan Yesus Kristus');
  fillRange(map, 2027, 5, [10, 11, 12, 13, 14], 'exam_final', 'Pelaksanaan US SMP & SD');
  fillRange(map, 2027, 5, [16], 'holiday', 'Hari Raya Idul Adha 1448 H');
  fillRange(map, 2027, 5, [17], 'holiday', 'Perkiraan Cuti Bersama Idul Adha');
  fillRange(map, 2027, 5, [20], 'holiday', 'Hari Raya Waisak');

  // Juni 2027
  fillRange(map, 2027, 6, [1], 'holiday', 'Hari Lahir Pancasila');
  fillRange(map, 2027, 6, [6], 'holiday', 'Tahun Baru Islam 1449 H');
  fillRange(map, 2027, 6, [7, 8, 9, 10, 11], 'prep', 'Persiapan Ujian Semester II');
  fillRange(map, 2027, 6, [14, 15, 16, 17, 18], 'exam_mid', 'Ujian Akhir Semester II');
  fillRange(map, 2027, 6, [21, 22], 'exam_makeup', 'Ujian Susulan Semester II');
  fillRange(map, 2027, 6, [23, 24], 'grading', 'Pengelolaan Nilai Ujian');
  fillRange(map, 2027, 6, [25], 'report_card', 'Penyerahan Rapor Semester II');
  fillRange(map, 2027, 6, [28, 29, 30], 'semester_break', 'Libur Akhir Semester II');

  return map;
}

export const DEFAULT_JP_ALLOCATIONS: JpAllocationItem[] = [
  { id: 'alloc-1', label: 'Pembelajaran Inti (Tatap Muka / ATP)', weeks: 14, note: 'Materi pokok & proyek kelas' },
  { id: 'alloc-2', label: 'Asesmen Formatif & Sumatif (STS / SAS)', weeks: 3, note: 'Penilaian harian, tengah & akhir semester' },
  { id: 'alloc-3', label: 'Remedial, Pengayaan & Ulasan', weeks: 2, note: 'Tindak lanjut hasil asesmen' },
  { id: 'alloc-4', label: 'Cadangan Jam Pelajaran', weeks: 1, note: 'Antisipasi kegiatan mendadak sekolah' },
];

export const DEFAULT_SCHOOL_PROFILE: SchoolProfile = {
  schoolName: 'SDN / SMPN Contoh',
  npsn: '',
  level: 'SD / SMP',
  address: '',
  subject: 'Matematika',
  gradePhase: 'Fase C / Kelas V',
  academicYear: '2026/2027',
  teacherName: '',
  teacherNip: '',
  principalName: '',
  principalNip: '',
  city: '',
  signDate: 'Juli 2026',
};
