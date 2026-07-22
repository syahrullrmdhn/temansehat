import React, { useState, useEffect } from 'react';
import { format, subDays } from 'date-fns';
import { useModeContext } from '../../hooks/useModeContext';
import { adherenceApi } from '../../services/api';
import AdherenceChart from '../../components/charts/AdherenceChart';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { AdherenceRecord, AdherenceStats } from '../../types';

export default function HistoryPage() {
  const { selectedProfileId } = useModeContext();
  const [records, setRecords] = useState<AdherenceRecord[]>([]);
  const [stats, setStats] = useState<AdherenceStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(format(subDays(new Date(), 7), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [filterStatus, setFilterStatus] = useState<string>('');

  const fetchData = () => {
    if (!selectedProfileId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    Promise.all([
      adherenceApi.getAdherenceRecords({
        elderlyProfileId: selectedProfileId,
        startDate,
        endDate,
      }),
      adherenceApi.getAdherenceStats({
        elderlyProfileId: selectedProfileId,
        startDate,
        endDate,
      }),
    ])
      .then(([recs, st]) => {
        setRecords(Array.isArray(recs) ? recs : []);
        setStats(st && typeof st === 'object' ? st : null);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, [selectedProfileId, startDate, endDate]);

  const filteredRecords = filterStatus
    ? records.filter((r) => r.status === filterStatus)
    : records;

  return (
    <div className="space-y-6 text-slate-800">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">Riwayat Kepatuhan</h2>
        <p className="text-slate-500 text-xs mt-0.5 font-medium">Analisis histori kepatuhan minum obat secara real-time.</p>
      </div>

      {/* Filters */}
      <div className="intent-card-light rounded-2xl p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Dari Tanggal</label>
            <input
              type="date"
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all font-medium"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Sampai Tanggal</label>
            <input
              type="date"
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all font-medium"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Status Obat</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all cursor-pointer font-medium"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="" className="bg-white">Semua</option>
              <option value="taken" className="bg-white">Diminum</option>
              <option value="missed" className="bg-white">Terlewat</option>
              <option value="skipped" className="bg-white">Dilewati</option>
            </select>
          </div>
          <button
            className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold py-2 rounded-lg text-sm transition-all focus:ring-2 focus:ring-ts-primary cursor-pointer"
            onClick={fetchData}
          >
            Terapkan Filter
          </button>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="intent-card-light rounded-2xl p-5 text-center flex flex-col justify-between">
                <span className="text-sm font-bold text-slate-500">Rasio Kepatuhan</span>
                <div className="font-display font-black text-3xl text-green-600 my-2">
                  {stats.adherenceRate.toFixed(1)}%
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-green-500 h-full rounded-full"
                    style={{ width: `${stats.adherenceRate}%` }}
                  />
                </div>
              </div>

              <div className="intent-card-light rounded-2xl p-5 text-center flex flex-col justify-center">
                <span className="text-sm font-bold text-slate-500">Total Obat Diminum</span>
                <div className="font-display font-black text-3xl text-slate-900 mt-2">
                  {stats.taken}
                </div>
              </div>

              <div className="intent-card-light rounded-2xl p-5 text-center flex flex-col justify-center">
                <span className="text-sm font-bold text-slate-500">Total Jadwal Terlewat</span>
                <div className={`font-display font-black text-3xl mt-2 ${stats.missed > 0 ? 'text-red-600' : 'text-slate-900'}`}>
                  {stats.missed}
                </div>
              </div>
            </div>
          )}

          {/* Chart */}
          {stats && stats.dailyData && stats.dailyData.length > 0 && (
            <div className="intent-card-light rounded-2xl p-5">
              <div className="mb-4">
                <h3 className="font-display font-bold text-slate-900">Visualisasi Progress</h3>
              </div>
              <AdherenceChart dailyData={stats.dailyData} period={`${startDate} - ${endDate}`} />
            </div>
          )}

          {/* Detailed History Table */}
          <div className="intent-card-light rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h3 className="font-display font-bold text-slate-900">Detail Riwayat</h3>
              <p className="text-slate-450 text-xs font-semibold">Informasi log aktivitas kepatuhan minum obat secara detail.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-700">
                <thead className="text-xs uppercase bg-slate-50/50 text-slate-400 border-b border-slate-200 font-bold">
                  <tr>
                    <th scope="col" className="px-6 py-3.5">Nama Obat</th>
                    <th scope="col" className="px-6 py-3.5">Waktu Jadwal</th>
                    <th scope="col" className="px-6 py-3.5">Status</th>
                    <th scope="col" className="px-6 py-3.5">Waktu Konfirmasi</th>
                    <th scope="col" className="px-6 py-3.5">Catatan/Alasan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-slate-400 font-medium">
                        Tidak ada data riwayat untuk filter tanggal terpilih.
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => (
                      <tr key={rec.id} className="hover:bg-slate-50/30 transition-colors">
                        <td className="px-6 py-4 font-display font-extrabold text-slate-900">
                          {rec.medication?.name || '-'}
                        </td>
                        <td className="px-6 py-4 text-slate-500 font-medium">
                          {rec.scheduledAt
                            ? format(new Date(rec.scheduledAt), 'dd MMM yyyy HH:mm')
                            : '-'}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={rec.status} />
                        </td>
                        <td className="px-6 py-4 text-slate-500 font-medium">
                          {rec.takenAt
                            ? format(new Date(rec.takenAt), 'dd MMM yyyy HH:mm')
                            : '-'}
                        </td>
                        <td className="px-6 py-4 text-slate-500 font-bold italic">
                          {rec.reason || '-'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
