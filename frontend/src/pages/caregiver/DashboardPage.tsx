import React, { useState, useEffect } from 'react';
import {
  IconPill,
  IconCalendarCheck,
  IconAlertTriangle,
  IconCalendarEvent,
  IconDotsVertical,
} from '@tabler/icons-react';
import { useModeContext } from '../../hooks/useModeContext';
import { scheduleApi, medicationApi, adherenceApi, appointmentApi } from '../../services/api';
import AdherenceChart from '../../components/charts/AdherenceChart';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { TodaySchedule, Appointment, AdherenceStats } from '../../types';
import { format } from 'date-fns';

export default function DashboardPage() {
  const { selectedProfileId } = useModeContext();
  const [schedule, setSchedule] = useState<TodaySchedule[]>([]);
  const [stats, setStats] = useState<AdherenceStats | null>(null);
  const [medCount, setMedCount] = useState(0);
  const [nextAppointment, setNextAppointment] = useState<Appointment | null>(null);
  const [recentRecords, setRecentRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedProfileId) {
      setLoading(false);
      return;
    }

    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const startDate = format(weekAgo, 'yyyy-MM-dd');
    const endDate = format(now, 'yyyy-MM-dd');

    Promise.all([
      scheduleApi.getTodaySchedule(selectedProfileId),
      medicationApi.getMedications(selectedProfileId),
      adherenceApi.getAdherenceStats({ elderlyProfileId: selectedProfileId, startDate, endDate }),
      appointmentApi.getAppointments(selectedProfileId),
      adherenceApi.getAdherenceRecords({ elderlyProfileId: selectedProfileId }),
    ])
      .then(([sched, meds, st, appointments, records]) => {
        setSchedule(Array.isArray(sched) ? sched : []);
        setMedCount(Array.isArray(meds) ? meds.length : 0);
        setStats(st && typeof st === 'object' ? st : null);
        const list = Array.isArray(appointments) ? appointments : [];
        const upcoming = list
          .filter((a) => new Date(a.scheduledAt) >= now)
          .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
        setNextAppointment(upcoming[0] || null);
        setRecentRecords(Array.isArray(records) ? records.slice(0, 10) : []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedProfileId]);

  if (loading) return <LoadingSpinner />;

  const takenToday = schedule.filter((s) => s.status === 'taken').length;
  const missedToday = schedule.filter((s) => s.status === 'missed').length;

  return (
    <div className="space-y-8 text-ts-dark">
      {/* Page Header (Clean Intent UI Style) */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4.5">
        <div>
          <h1 className="font-display text-3xl font-black text-ts-primary tracking-tight">Kepatuhan Obat Lansia</h1>
          <p className="text-slate-500 text-sm font-semibold mt-0.5">
            Pantau dan analisis indikator kepatuhan konsumsi obat lansia secara real-time.
          </p>
        </div>
        
        {selectedProfileId && (
          <div className="flex items-center gap-2">
            <select className="bg-white border border-slate-200 text-ts-dark text-xs font-bold rounded-lg px-3.5 py-2.5 outline-none cursor-pointer focus:ring-1 focus:ring-ts-primary hover:bg-slate-50 transition-colors shadow-sm">
              <option>7 Hari Terakhir</option>
              <option>30 Hari Terakhir</option>
              <option>Hari Ini</option>
            </select>
            <button className="bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-lg px-4 py-2.5 hover:bg-slate-50 transition-all focus:ring-1 focus:ring-ts-primary cursor-pointer shadow-sm">
              Ekspor Laporan
            </button>
          </div>
        )}
      </div>

      {!selectedProfileId ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 mb-4">
            <IconPill size={32} />
          </div>
          <h3 className="font-display font-bold text-lg text-ts-primary mb-1">Belum Ada Profil Lansia Terpilih</h3>
          <p className="text-slate-500 text-sm max-w-sm mb-4 font-semibold">
            Pilih profil lansia pada bagian atas halaman atau buat profil baru melalui menu Kelola Profil.
          </p>
        </div>
      ) : (
        <>
          {/* Stat Cards (Intent UI Grid with Sparklines) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* Total Obat */}
            <div className="intent-card-light intent-card-light-hover p-6 rounded-2xl flex items-center justify-between transition-all">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl font-black text-ts-primary">{medCount}</span>
                  <span className="bg-green-50 text-green-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border border-green-200/50">
                    ↑ 12%
                  </span>
                </div>
                <div className="text-slate-500 text-xs font-bold tracking-wide">
                  Total Obat Aktif
                </div>
              </div>
              {/* Green Sparkline */}
              <svg className="w-24 h-11 text-ts-lime flex-shrink-0" viewBox="0 0 100 40">
                <path
                  d="M0 35 Q15 25, 30 30 T60 10 T90 5 L100 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Kepatuhan Hari Ini */}
            <div className="intent-card-light intent-card-light-hover p-6 rounded-2xl flex items-center justify-between transition-all">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl font-black text-ts-primary">
                    {takenToday}/{schedule.length}
                  </span>
                  <span className="bg-green-50 text-green-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border border-green-200/50">
                    ↑ 18%
                  </span>
                </div>
                <div className="text-slate-500 text-xs font-bold tracking-wide">
                  Kepatuhan Hari Ini
                </div>
              </div>
              {/* Green Sparkline */}
              <svg className="w-24 h-11 text-ts-lime flex-shrink-0" viewBox="0 0 100 40">
                <path
                  d="M0 38 Q20 20, 40 32 T70 12 T100 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Obat Terlewat */}
            <div className="intent-card-light intent-card-light-hover p-6 rounded-2xl flex items-center justify-between transition-all">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`font-display text-3xl font-black ${missedToday > 0 ? 'text-red-600' : 'text-ts-primary'}`}>
                    {missedToday}
                  </span>
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border ${
                    missedToday > 0 
                      ? 'bg-red-50 text-red-700 border-red-200/50' 
                      : 'bg-green-50 text-green-700 border-green-200/50'
                  }`}>
                    {missedToday > 0 ? '↓ 21%' : 'Stabil'}
                  </span>
                </div>
                <div className="text-slate-500 text-xs font-bold tracking-wide">
                  Jadwal Terlewat
                </div>
              </div>
              {/* Red Sparkline if missed, else Green */}
              {missedToday > 0 ? (
                <svg className="w-24 h-11 text-red-500 flex-shrink-0" viewBox="0 0 100 40">
                  <path
                    d="M0 10 Q15 15, 30 5 T60 30 T90 35 L100 38"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg className="w-24 h-11 text-ts-lime flex-shrink-0" viewBox="0 0 100 40">
                  <path
                    d="M0 35 Q15 30, 30 35 T60 20 T90 10 L100 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          </div>

          {/* Charts + Statistics Panel */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Chart Card */}
            <div className="xl:col-span-2 intent-card-light p-6 rounded-2xl">
              <div className="mb-4">
                <h3 className="font-display font-bold text-slate-900 text-lg">Visualisasi Tren Kepatuhan</h3>
                <p className="text-slate-450 text-xs font-semibold">Diagram histori kepatuhan minum obat dalam 7 hari terakhir.</p>
              </div>
              <div className="min-h-[280px]">
                {stats && stats.dailyData && stats.dailyData.length > 0 ? (
                  <AdherenceChart dailyData={stats.dailyData} />
                ) : (
                  <div className="flex flex-col items-center justify-center h-[280px] text-slate-400 text-sm font-medium">
                    Belum ada data kepatuhan yang tercatat.
                  </div>
                )}
              </div>
            </div>

            {/* Statistics Card */}
            <div className="intent-card-light p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="mb-4">
                  <h3 className="font-display font-bold text-slate-900 text-lg">Statistik Kepatuhan</h3>
                  <p className="text-slate-450 text-xs font-semibold">Tingkat kedisiplinan minum obat lansia saat ini.</p>
                </div>

                {stats ? (
                  <div className="space-y-5">
                    <div className="flex justify-between items-end">
                      <span className="text-slate-500 text-sm font-semibold">Rasio Kepatuhan</span>
                      <span className="font-display font-black text-3xl text-ts-primary">
                        {stats.adherenceRate.toFixed(1)}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200/60">
                      <div
                        className="bg-gradient-to-r from-ts-lime to-emerald-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${stats.adherenceRate}%` }}
                        role="progressbar"
                        aria-valuenow={stats.adherenceRate}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center pt-2">
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                        <div className="text-green-700 font-extrabold text-sm">{stats.taken}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">Diminum</div>
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                        <div className="text-red-600 font-extrabold text-sm">{stats.missed}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">Terlewat</div>
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                        <div className="text-slate-500 font-extrabold text-sm">{stats.skipped}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">Dilewati</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 text-slate-400 text-sm font-medium">
                    Tidak ada statistik tersedia.
                  </div>
                )}
              </div>

              {nextAppointment && (
                <div className="pt-4 border-t border-slate-100 mt-4">
                  <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-1">Kontrol Terdekat</div>
                  <div className="flex items-center gap-2">
                    <IconCalendarEvent size={16} className="text-yellow-600" />
                    <span className="text-xs font-bold text-ts-dark truncate">
                      {nextAppointment.doctorName} ({format(new Date(nextAppointment.scheduledAt), 'dd MMM')})
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 tracking-tight">Riwayat Aktivitas Terbaru</h2>
              <p className="text-slate-500 text-xs font-semibold">Rekam aktivitas konfirmasi obat lansia dalam 30 hari terakhir.</p>
            </div>
            
            <div className="intent-card-light overflow-hidden rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-650">
                  <thead className="text-xs uppercase bg-slate-50/50 text-slate-400 font-bold">
                    <tr>
                      <th scope="col" className="px-6 py-4">Nama Obat</th>
                      <th scope="col" className="px-6 py-4">Waktu Jadwal</th>
                      <th scope="col" className="px-6 py-4">Status Kepatuhan</th>
                      <th scope="col" className="px-6 py-4">Waktu Konfirmasi</th>
                      <th scope="col" className="px-6 py-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentRecords.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-slate-400 font-medium">
                          Belum ada riwayat aktivitas kepatuhan minum obat.
                        </td>
                      </tr>
                    ) : (
                      recentRecords.map((rec) => (
                        <tr key={rec.id} className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-6 py-4.5 font-display font-extrabold text-slate-900">
                            {rec.medication?.name || '-'}
                          </td>
                          <td className="px-6 py-4.5 text-slate-500 font-semibold">
                            {rec.scheduledAt
                              ? format(new Date(rec.scheduledAt), 'dd MMM yyyy HH:mm')
                              : '-'}
                          </td>
                          <td className="px-6 py-4.5">
                            <StatusBadge status={rec.status} />
                          </td>
                          <td className="px-6 py-4.5 text-slate-500 font-semibold">
                            {rec.takenAt
                              ? format(new Date(rec.takenAt), 'HH:mm')
                              : '-'}
                          </td>
                          <td className="px-6 py-4.5 text-right">
                            <button className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer">
                              <IconDotsVertical size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
