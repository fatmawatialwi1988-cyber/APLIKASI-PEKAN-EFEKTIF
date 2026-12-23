import React, { useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { HolidayItem, SemesterId } from '../types/calendar';

interface HolidaysViewProps {
  holidays: HolidayItem[];
  semester: SemesterId;
  onAddHoliday: (item: { dateIso: string; name: string }) => void;
  onRemoveCustomHoliday: (id: string) => void;
}

const TYPE_LABEL: Record<HolidayItem['type'], string> = {
  nasional: 'Hari Besar Nasional',
  cuti: 'Cuti Bersama',
  sekolah: 'Perkiraan Libur Sekolah',
  kustom: 'Libur Khusus Sekolah',
};

export const HolidaysView: React.FC<HolidaysViewProps> = ({
  holidays,
  semester,
  onAddHoliday,
  onRemoveCustomHoliday,
}) => {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | HolidayItem['type']>('all');
  const [newDateIso, setNewDateIso] = useState('2026-09-18');
  const [newName, setNewName] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return holidays.filter((h) => {
      if (semester !== 'all' && h.semester !== semester) return false;
      if (typeFilter !== 'all' && h.type !== typeFilter) return false;
      if (q) {
        return (
          h.name.toLowerCase().includes(q) ||
          h.dateLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [holidays, semester, typeFilter, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDateIso || !newName.trim()) return;
    onAddHoliday({ dateIso: newDateIso, name: newName.trim() });
    setNewName('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Holiday List */}
      <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Daftar Hari Libur &amp; Cuti Bersama
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Menampilkan <span className="font-mono tabular-nums font-semibold text-slate-700">{filtered.length}</span> entri kalender pendidikan TA 2026/2027.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari libur atau tanggal..."
                aria-label="Cari hari libur"
                className="w-full sm:w-52 h-9 pl-8 pr-3 text-xs bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              />
            </div>
            <select
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as 'all' | HolidayItem['type'])
              }
              aria-label="Filter jenis libur"
              className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <option value="all">Semua Jenis</option>
              <option value="nasional">Hari Besar Nasional</option>
              <option value="cuti">Cuti Bersama</option>
              <option value="sekolah">Libur Sekolah</option>
              <option value="kustom">Libur Khusus Sekolah</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Tidak ada hari libur yang cocok dengan pencarian Anda.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-2.5 pl-5 pr-3 w-48">Tanggal</th>
                  <th className="py-2.5 px-3">Keterangan Hari Libur</th>
                  <th className="py-2.5 px-3 w-44">Kategori</th>
                  <th className="py-2.5 pl-2 pr-5 w-16 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((h) => (
                  <tr key={h.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 pl-5 pr-3 font-mono tabular-nums text-xs font-medium text-slate-800 whitespace-nowrap">
                      {h.dateLabel}
                    </td>
                    <td className="py-3 px-3 text-slate-900 font-medium">
                      {h.name}
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-500 whitespace-nowrap">
                      {TYPE_LABEL[h.type]}
                    </td>
                    <td className="py-3 pl-2 pr-5 text-right">
                      {h.type === 'kustom' ? (
                        <button
                          type="button"
                          onClick={() => onRemoveCustomHoliday(h.id)}
                          aria-label={`Hapus ${h.name}`}
                          className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-400">
                          {h.semester === 'sem1' ? 'Sem I' : 'Sem II'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add Custom School Holiday Form */}
      <section className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-900">
          Tambah Libur Khusus Sekolah
        </h3>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Libur daerah, hari jadi kota, atau rapat kerja guru yang Anda tambahkan otomatis ditandai di Kalender Interaktif.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="custom-holiday-date"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Tanggal (Juli 2026 – Juni 2027)
            </label>
            <input
              id="custom-holiday-date"
              type="date"
              min="2026-07-01"
              max="2027-06-30"
              value={newDateIso}
              onChange={(e) => setNewDateIso(e.target.value)}
              required
              className="w-full h-10 px-3 text-sm font-mono bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="custom-holiday-name"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Nama Kegiatan / Libur
            </label>
            <input
              id="custom-holiday-name"
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Contoh: Hari Jadi Kabupaten / Raker Guru"
              required
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <button
            type="submit"
            className="w-full h-10 inline-flex items-center justify-center gap-1.5 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Tambahkan ke Kalender
          </button>
        </form>
      </section>
    </div>
  );
};
