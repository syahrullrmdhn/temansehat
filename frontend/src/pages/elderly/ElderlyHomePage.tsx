import React, { useState, useEffect } from 'react';
import { IconPill, IconClock } from '@tabler/icons-react';
import { useAuth } from '../../hooks/useAuth';
import { useModeContext } from '../../hooks/useModeContext';
import { useVoice } from '../../hooks/useVoice';
import { scheduleApi, adherenceApi } from '../../services/api';
import MedicationCard from '../../components/common/MedicationCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { TodaySchedule } from '../../types';

export default function ElderlyHomePage() {
  const { user } = useAuth();
  const { selectedProfileId } = useModeContext();
  const { speak } = useVoice();
  const [schedule, setSchedule] = useState<TodaySchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selectedProfileId) {
      setLoading(false);
      return;
    }
    scheduleApi
      .getTodaySchedule(selectedProfileId)
      .then((data) => setSchedule(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedProfileId]);

  const buildScheduledAt = (item: TodaySchedule) => {
    const now = new Date();
    const [hours, minutes] = item.timeOfDay.split(':').map(Number);
    const scheduledAt = new Date(now);
    scheduledAt.setHours(hours || 0, minutes || 0, 0, 0);
    return scheduledAt.toISOString();
  };

  const handleConfirm = async (item: TodaySchedule) => {
    try {
      await adherenceApi.recordAdherence({
        medicationId: item.medicationId,
        scheduledAt: buildScheduledAt(item),
        status: 'taken',
      });
      setSchedule((prev) =>
        prev.map((s) =>
          s.scheduleTimeId === item.scheduleTimeId
            ? { ...s, status: 'taken' as const }
            : s
        )
      );
      const time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      speak(`Obat ${item.medicationName} sudah tercatat pada pukul ${time}`);
    } catch {
      speak('Gagal mencatat obat. Silakan coba lagi.');
    }
  };

  const handleSkip = async (item: TodaySchedule) => {
    try {
      await adherenceApi.recordAdherence({
        medicationId: item.medicationId,
        scheduledAt: buildScheduledAt(item),
        status: 'skipped',
      });
      setSchedule((prev) =>
        prev.map((s) =>
          s.scheduleTimeId === item.scheduleTimeId
            ? { ...s, status: 'skipped' as const }
            : s
        )
      );
      speak(`Obat ${item.medicationName} dilewati.`);
    } catch {
      speak('Gagal mencatat. Silakan coba lagi.');
    }
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 11) return 'Selamat Pagi';
    if (hour < 15) return 'Selamat Siang';
    if (hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  const dueNow = schedule.filter((s) => s.status === 'due');
  const taken = schedule.filter((s) => s.status === 'taken').length;
  const remaining = schedule.filter((s) => s.status === 'upcoming' || s.status === 'due').length;

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6 max-w-lg mx-auto pb-6">
      {/* Greeting & Time display */}
      <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight" aria-label={`${getGreeting()}, ${user?.name}`}>
            {getGreeting()}, <span className="text-ts-primary">{user?.name}</span>
          </h1>
          <p className="text-slate-500 font-semibold text-sm mt-0.5">Semoga sehat selalu.</p>
        </div>
        <div
          className="font-display font-black text-2xl tracking-tight text-ts-primary bg-ts-primary-light px-3.5 py-1.5 rounded-lg border border-ts-primary/10"
          aria-label={`Pukul ${currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`}
        >
          {currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {/* Due Now */}
      {dueNow.length > 0 && (
        <section className="space-y-3" aria-label="Obat yang harus diminum sekarang">
          <h2 className="font-display font-extrabold text-lg text-slate-800 flex items-center gap-2 px-1">
            <IconPill size={24} className="text-red-500" aria-hidden="true" />
            <span>Obat Sekarang</span>
            <span className="bg-red-500 text-white text-xs px-2.5 py-0.5 rounded-full font-black animate-pulse">
              {dueNow.length}
            </span>
          </h2>
          <div className="space-y-4">
            {dueNow.map((item) => (
              <MedicationCard
                key={item.scheduleTimeId}
                item={item}
                onConfirm={handleConfirm}
                onSkip={handleSkip}
                elderly
              />
            ))}
          </div>
        </section>
      )}

      {/* Next medication */}
      {schedule.filter((s) => s.status === 'upcoming').length > 0 && (
        <section className="space-y-3" aria-label="Obat berikutnya">
          <h2 className="font-display font-extrabold text-lg text-slate-850 flex items-center gap-2 px-1">
            <IconClock size={22} className="text-ts-primary" aria-hidden="true" />
            <span>Jadwal Berikutnya</span>
          </h2>
          <div className="space-y-4">
            {schedule
              .filter((s) => s.status === 'upcoming')
              .slice(0, 2)
              .map((item) => (
                <MedicationCard
                  key={item.scheduleTimeId}
                  item={item}
                  onConfirm={handleConfirm}
                  onSkip={handleSkip}
                  elderly
                />
              ))}
          </div>
        </section>
      )}

      {/* Summary */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4" aria-label="Ringkasan hari ini">
        <h3 className="font-display font-extrabold text-slate-800 text-md px-1">
          Ringkasan Hari Ini
        </h3>
        
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <div className="font-display font-extrabold text-3xl text-ts-success">{taken}</div>
            <div className="text-[10px] text-slate-500 font-extrabold uppercase mt-1">Sudah</div>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <div className="font-display font-extrabold text-3xl text-ts-warning">{remaining}</div>
            <div className="text-[10px] text-slate-500 font-extrabold uppercase mt-1">Sisa</div>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <div className="font-display font-extrabold text-3xl text-ts-primary">{schedule.length}</div>
            <div className="text-[10px] text-slate-500 font-extrabold uppercase mt-1">Total</div>
          </div>
        </div>
      </section>

      {/* No profile selected */}
      {!selectedProfileId && (
        <div className="text-center py-12 px-6 rounded-2xl border-2 border-dashed border-slate-300 bg-white">
          <div className="p-4 bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto text-slate-400 mb-4">
            <IconPill size={32} />
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Belum Ada Profil Lansia</h3>
          <p className="text-slate-500 text-sm max-w-xs mx-auto">
            Minta anak atau pengasuh Anda untuk menambahkan profil dan mengatur jadwal minum obat Anda.
          </p>
        </div>
      )}
    </div>
  );
}
