export type SemesterId = 'sem1' | 'sem2' | 'all';
export type SchoolDaysMode = 5 | 6;
export type ActiveView = 'calculator' | 'calendar' | 'holidays' | 'profile';

export type DateEventCategory =
  | 'normal'
  | 'holiday'
  | 'semester_break'
  | 'mpls'
  | 'prep'
  | 'exam_mid'
  | 'tka'
  | 'exam_final'
  | 'exam_makeup'
  | 'grading'
  | 'report_card';

export interface SpecialDateEntry {
  category: DateEventCategory;
  label: string;
  isCustom?: boolean;
}

export interface MonthRow {
  id: string;
  semester: 'sem1' | 'sem2';
  name: string;
  shortName: string;
  year: number;
  monthIndex: number; // 0-indexed (0 = Jan, 6 = Jul)
  totalWeeks: number;
  ineffectiveWeeks: number;
  effectiveWeeks: number;
  hes: number;
  heb: number;
  notes: string;
}

export interface HolidayItem {
  id: string;
  semester: 'sem1' | 'sem2';
  dateLabel: string;
  isoDate?: string; // optional single date for syncing with calendar
  name: string;
  type: 'nasional' | 'cuti' | 'sekolah' | 'kustom';
}

export interface JpAllocationItem {
  id: string;
  label: string;
  weeks: number;
  note: string;
}

export interface SchoolProfile {
  schoolName: string;
  npsn: string;
  level: string;
  address: string;
  subject: string;
  gradePhase: string;
  academicYear: string;
  teacherName: string;
  teacherNip: string;
  principalName: string;
  principalNip: string;
  city: string;
  signDate: string;
}

export interface CategoryMeta {
  id: DateEventCategory;
  label: string;
  shortLabel: string;
  cellClass: string;
  swatchClass: string;
  countsAsHes: boolean;
  countsAsHeb: boolean;
}

export interface AppState {
  months: MonthRow[];
  jpPerWeek: number;
  schoolDaysMode: SchoolDaysMode;
  specialDates: Record<string, SpecialDateEntry>;
  customHolidays: HolidayItem[];
  jpAllocations: JpAllocationItem[];
  profile: SchoolProfile;
}
