import React from 'react';
import { Printer } from 'lucide-react';
import { SchoolProfile } from '../types/calendar';

interface SchoolProfileViewProps {
  profile: SchoolProfile;
  onChangeProfile: (patch: Partial<SchoolProfile>) => void;
  onPrint: () => void;
}

export const SchoolProfileView: React.FC<SchoolProfileViewProps> = ({
  profile,
  onChangeProfile,
  onPrint,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Editable Form */}
      <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="pb-4 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            Identitas Sekolah &amp; Lembar Pengesahan
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Data ini otomatis dicantumkan pada header dan tanda tangan saat Anda menekan Cetak PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="sp-schoolName"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Nama Satuan Pendidikan / Sekolah
            </label>
            <input
              id="sp-schoolName"
              type="text"
              value={profile.schoolName}
              onChange={(e) => onChangeProfile({ schoolName: e.target.value })}
              placeholder="Contoh: SDN 1 Nusantara"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="sp-npsn"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              NPSN (Opsional)
            </label>
            <input
              id="sp-npsn"
              type="text"
              value={profile.npsn}
              onChange={(e) => onChangeProfile({ npsn: e.target.value })}
              placeholder="8 digit NPSN"
              className="w-full h-10 px-3 text-sm font-mono bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="sp-level"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Jenjang
            </label>
            <select
              id="sp-level"
              value={profile.level}
              onChange={(e) => onChangeProfile({ level: e.target.value })}
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <option value="PAUD / TK">PAUD / TK</option>
              <option value="SD / MI">SD / MI</option>
              <option value="SMP / MTs">SMP / MTs</option>
              <option value="SD / SMP">SD / SMP</option>
              <option value="SMA / SMK / MA">SMA / SMK / MA</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="sp-address"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Alamat Sekolah
            </label>
            <input
              id="sp-address"
              type="text"
              value={profile.address}
              onChange={(e) => onChangeProfile({ address: e.target.value })}
              placeholder="Jl. Pendidikan No. 1, Kecamatan, Kabupaten/Kota"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="sp-subject"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Mata Pelajaran
            </label>
            <input
              id="sp-subject"
              type="text"
              value={profile.subject}
              onChange={(e) => onChangeProfile({ subject: e.target.value })}
              placeholder="Contoh: Matematika / Guru Kelas"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="sp-gradePhase"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Fase / Kelas
            </label>
            <input
              id="sp-gradePhase"
              type="text"
              value={profile.gradePhase}
              onChange={(e) => onChangeProfile({ gradePhase: e.target.value })}
              placeholder="Contoh: Fase C / Kelas V"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="sp-principalName"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Nama Kepala Sekolah
            </label>
            <input
              id="sp-principalName"
              type="text"
              value={profile.principalName}
              onChange={(e) => onChangeProfile({ principalName: e.target.value })}
              placeholder="Nama lengkap & gelar"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
          <div>
            <label
              htmlFor="sp-principalNip"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              NIP Kepala Sekolah
            </label>
            <input
              id="sp-principalNip"
              type="text"
              value={profile.principalNip}
              onChange={(e) => onChangeProfile({ principalNip: e.target.value })}
              placeholder="NIP / NUPTK"
              className="w-full h-10 px-3 text-sm font-mono bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
          <div>
            <label
              htmlFor="sp-teacherName"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Nama Guru Mata Pelajaran / Kelas
            </label>
            <input
              id="sp-teacherName"
              type="text"
              value={profile.teacherName}
              onChange={(e) => onChangeProfile({ teacherName: e.target.value })}
              placeholder="Nama lengkap & gelar"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
          <div>
            <label
              htmlFor="sp-teacherNip"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              NIP Guru
            </label>
            <input
              id="sp-teacherNip"
              type="text"
              value={profile.teacherNip}
              onChange={(e) => onChangeProfile({ teacherNip: e.target.value })}
              placeholder="NIP / NUPTK"
              className="w-full h-10 px-3 text-sm font-mono bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
          <div>
            <label
              htmlFor="sp-city"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Kota / Tempat Pengesahan
            </label>
            <input
              id="sp-city"
              type="text"
              value={profile.city}
              onChange={(e) => onChangeProfile({ city: e.target.value })}
              placeholder="Contoh: Bandung"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
          <div>
            <label
              htmlFor="sp-signDate"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Tanggal Pengesahan
            </label>
            <input
              id="sp-signDate"
              type="text"
              value={profile.signDate}
              onChange={(e) => onChangeProfile({ signDate: e.target.value })}
              placeholder="Contoh: 13 Juli 2026"
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
        </div>
      </section>

      {/* Live Preview of Print Header & Signature Sheet */}
      <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Pratinjau Kop &amp; Pengesahan
          </h3>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-medium transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Cetak PDF
          </button>
        </div>

        <div className="text-center border-b-2 border-slate-900 pb-3">
          <div className="text-sm font-bold tracking-tight text-slate-900">
            {profile.schoolName || 'Nama Satuan Pendidikan'}
          </div>
          {profile.address && (
            <div className="text-[11px] text-slate-600 mt-0.5">{profile.address}</div>
          )}
          <div className="text-[11px] text-slate-500 mt-1">
            {profile.level}
            {profile.npsn ? ` · NPSN ${profile.npsn}` : ''}
            {` · TA ${profile.academicYear}`}
          </div>
        </div>

        <div className="text-xs space-y-1.5 text-slate-700">
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Mata Pelajaran</span>
            <span className="font-semibold text-slate-900">{profile.subject || '—'}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Fase / Kelas</span>
            <span className="font-semibold text-slate-900">{profile.gradePhase || '—'}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs text-slate-800">
          <div>
            <div className="text-slate-500">Mengetahui,</div>
            <div>Kepala Sekolah</div>
            <div className="h-14" />
            <div className="font-semibold underline">
              {profile.principalName || '...........................'}
            </div>
            <div className="font-mono text-[11px] text-slate-600">
              NIP. {profile.principalNip || '...................'}
            </div>
          </div>
          <div>
            <div className="text-slate-500">
              {profile.city || '................'}, {profile.signDate || '.............'}
            </div>
            <div>Guru Mata Pelajaran</div>
            <div className="h-14" />
            <div className="font-semibold underline">
              {profile.teacherName || '...........................'}
            </div>
            <div className="font-mono text-[11px] text-slate-600">
              NIP. {profile.teacherNip || '...................'}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
