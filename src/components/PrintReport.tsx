import React from 'react';
import { OFFICIAL_REFERENCE } from '../data/defaultData';
import {
  JpAllocationItem,
  MonthRow,
  SchoolDaysMode,
  SchoolProfile,
  SemesterId,
} from '../types/calendar';
import { getSemesterLabel, sumMonths } from '../utils/calendarMath';

interface PrintReportProps {
  months: MonthRow[];
  semester: SemesterId;
  schoolDaysMode: SchoolDaysMode;
  jpPerWeek: number;
  jpAllocations: JpAllocationItem[];
  profile: SchoolProfile;
}

export const PrintReport: React.FC<PrintReportProps> = ({
  months,
  semester,
  schoolDaysMode,
  jpPerWeek,
  jpAllocations,
  profile,
}) => {
  const totals = sumMonths(months);
  const totalJp = totals.effectiveWeeks * jpPerWeek;
  const ref = OFFICIAL_REFERENCE[semester];
  const allocatedWeeks = jpAllocations.reduce((s, i) => s + i.weeks, 0);

  return (
    <div className="hidden print:block text-black bg-white">
      {/* Kop Dokumen Resmi */}
      <div className="text-center border-b-2 border-black pb-3 mb-4">
        <h1 className="text-base font-bold uppercase tracking-wide">
          {profile.schoolName || 'SATUAN PENDIDIKAN'}
        </h1>
        {profile.address && (
          <p className="text-[11px] mt-0.5">{profile.address}</p>
        )}
        <p className="text-[11px] mt-0.5">
          Jenjang {profile.level}
          {profile.npsn ? ` · NPSN: ${profile.npsn}` : ''}
        </p>
      </div>

      {/* Judul Laporan */}
      <div className="text-center mb-4">
        <h2 className="text-sm font-bold uppercase">
          Rincian Pekan Efektif, Hari Efektif Sekolah (HES) &amp; Hari Efektif Belajar (HEB)
        </h2>
        <p className="text-xs mt-0.5">
          Tahun Ajaran {profile.academicYear} · {getSemesterLabel(semester)} · Pola {schoolDaysMode} Hari Sekolah
        </p>
      </div>

      {/* Identitas Mata Pelajaran */}
      <table className="w-full text-xs mb-4 border-none">
        <tbody>
          <tr>
            <td className="py-0.5 w-32 font-semibold">Mata Pelajaran</td>
            <td className="py-0.5 w-4">:</td>
            <td className="py-0.5">{profile.subject || '—'}</td>
            <td className="py-0.5 w-32 font-semibold">Alokasi JP / Pekan</td>
            <td className="py-0.5 w-4">:</td>
            <td className="py-0.5 font-mono">{jpPerWeek} JP</td>
          </tr>
          <tr>
            <td className="py-0.5 font-semibold">Fase / Kelas</td>
            <td className="py-0.5">:</td>
            <td className="py-0.5">{profile.gradePhase || '—'}</td>
            <td className="py-0.5 font-semibold">Total JP Efektif</td>
            <td className="py-0.5">:</td>
            <td className="py-0.5 font-mono font-semibold">{totalJp} JP ({totals.effectiveWeeks} pekan)</td>
          </tr>
        </tbody>
      </table>

      {/* Tabel Utama */}
      <table className="w-full text-[10.5px] border border-slate-700 border-collapse mb-4">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-700 py-2 px-1.5 w-8 text-center">No</th>
            <th className="border border-slate-700 py-2 px-2 text-left">Bulan &amp; Tahun</th>
            <th className="border border-slate-700 py-2 px-1.5 text-center w-14">Jumlah Pekan</th>
            <th className="border border-slate-700 py-2 px-1.5 text-center w-14">Tidak Efektif</th>
            <th className="border border-slate-700 py-2 px-1.5 text-center w-14">Efektif</th>
            <th className="border border-slate-700 py-2 px-1.5 text-center w-14">HES (Hari)</th>
            <th className="border border-slate-700 py-2 px-1.5 text-center w-14">HEB (Hari)</th>
            <th className="border border-slate-700 py-2 px-1.5 text-center w-14">Total JP</th>
            <th className="border border-slate-700 py-2 px-2 text-left">Keterangan / Kegiatan Utama</th>
          </tr>
        </thead>
        <tbody>
          {months.map((m, idx) => (
            <tr key={m.id}>
              <td className="border border-slate-600 py-1.5 px-1.5 text-center font-mono">
                {idx + 1}
              </td>
              <td className="border border-slate-600 py-1.5 px-2 font-medium whitespace-nowrap">
                {m.name}
              </td>
              <td className="border border-slate-600 py-1.5 px-1.5 text-center font-mono">
                {m.totalWeeks}
              </td>
              <td className="border border-slate-600 py-1.5 px-1.5 text-center font-mono">
                {m.ineffectiveWeeks}
              </td>
              <td className="border border-slate-600 py-1.5 px-1.5 text-center font-mono font-semibold">
                {m.effectiveWeeks}
              </td>
              <td className="border border-slate-600 py-1.5 px-1.5 text-center font-mono">
                {m.hes}
              </td>
              <td className="border border-slate-600 py-1.5 px-1.5 text-center font-mono font-semibold">
                {m.heb}
              </td>
              <td className="border border-slate-600 py-1.5 px-1.5 text-center font-mono">
                {m.effectiveWeeks * jpPerWeek}
              </td>
              <td className="border border-slate-600 py-1.5 px-2 leading-snug">
                {m.notes}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-slate-100 font-bold">
            <td colSpan={2} className="border border-slate-700 py-2 px-2 text-right">
              Jumlah Total
            </td>
            <td className="border border-slate-700 py-2 px-1.5 text-center font-mono">
              {totals.totalWeeks}
            </td>
            <td className="border border-slate-700 py-2 px-1.5 text-center font-mono">
              {totals.ineffectiveWeeks}
            </td>
            <td className="border border-slate-700 py-2 px-1.5 text-center font-mono">
              {totals.effectiveWeeks}
            </td>
            <td className="border border-slate-700 py-2 px-1.5 text-center font-mono">
              {totals.hes}
            </td>
            <td className="border border-slate-700 py-2 px-1.5 text-center font-mono">
              {totals.heb}
            </td>
            <td className="border border-slate-700 py-2 px-1.5 text-center font-mono">
              {totalJp}
            </td>
            <td className="border border-slate-700 py-2 px-2 font-normal text-[10px]">
              Acuan resmi: {ref.effectiveWeeks} pekan efektif · {ref.hes} HES · {ref.heb} HEB
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Distribusi JP */}
      <div className="print-break-avoid mb-5">
        <h3 className="text-xs font-bold mb-1.5">
          Distribusi Alokasi Jam Pelajaran ({jpPerWeek} JP / Pekan)
        </h3>
        <table className="w-full text-[10.5px] border border-slate-700 border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-700 py-1.5 px-2 text-left">Penggunaan Waktu</th>
              <th className="border border-slate-700 py-1.5 px-2 text-center w-20">Pekan</th>
              <th className="border border-slate-700 py-1.5 px-2 text-center w-20">Total JP</th>
              <th className="border border-slate-700 py-1.5 px-2 text-left">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {jpAllocations.map((item) => (
              <tr key={item.id}>
                <td className="border border-slate-600 py-1.5 px-2 font-medium">{item.label}</td>
                <td className="border border-slate-600 py-1.5 px-2 text-center font-mono">{item.weeks}</td>
                <td className="border border-slate-600 py-1.5 px-2 text-center font-mono font-semibold">
                  {item.weeks * jpPerWeek} JP
                </td>
                <td className="border border-slate-600 py-1.5 px-2">{item.note}</td>
              </tr>
            ))}
            <tr className="bg-slate-100 font-bold">
              <td className="border border-slate-700 py-1.5 px-2 text-right">Total Terdistribusi</td>
              <td className="border border-slate-700 py-1.5 px-2 text-center font-mono">{allocatedWeeks}</td>
              <td className="border border-slate-700 py-1.5 px-2 text-center font-mono">{allocatedWeeks * jpPerWeek} JP</td>
              <td className="border border-slate-700 py-1.5 px-2 font-normal">
                Sisa belum terbagi: {totals.effectiveWeeks - allocatedWeeks} pekan ({(totals.effectiveWeeks - allocatedWeeks) * jpPerWeek} JP)
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Lembar Pengesahan */}
      <div className="print-break-avoid grid grid-cols-2 gap-10 mt-8 text-xs">
        <div className="pl-6">
          <p>Mengetahui,</p>
          <p>Kepala Sekolah</p>
          <div className="h-16" />
          <p className="font-bold underline">{profile.principalName || '......................................'}</p>
          <p className="font-mono text-[11px]">NIP. {profile.principalNip || '............................'}</p>
        </div>
        <div className="pl-12">
          <p>
            {profile.city || '....................'}, {profile.signDate || '....................'}
          </p>
          <p>Guru Mata Pelajaran</p>
          <div className="h-16" />
          <p className="font-bold underline">{profile.teacherName || '......................................'}</p>
          <p className="font-mono text-[11px]">NIP. {profile.teacherNip || '............................'}</p>
        </div>
      </div>
    </div>
  );
};
