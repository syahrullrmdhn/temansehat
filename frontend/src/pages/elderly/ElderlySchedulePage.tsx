import React, { useState, useEffect } from 'react';
import { useModeContext } from '../../hooks/useModeContext';
import { useVoice } from '../../hooks/useVoice';
import { scheduleApi, adherenceApi } from '../../services/api';
import MedicationCard from '../../components/common/MedicationCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { TodaySchedule } from '../../types';
import { IconCalendarTime } from '@tabler/icons-react';

export default function ElderlySchedulePage() {
  const { selectedProfileId } = useModeContext();
  const { speak } = useVoice();
  const [schedule, setSchedule] = useState<TodaySchedule[]>([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <LoadingSpinner />;

  const sortedSchedule = [...schedule].sort((a, b) => {
    const order = { due: 0, upcoming: 1, taken: 2, skipped: 3, missed: 4 };
    return (order[a.status] ?? 5) - (order[b.status] ?? 5);
  });

  return (
    <div className="space-y-6 max-w-lg mx-auto pb-6">
      <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-5 shadow-sm">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          <IconCalendarTime className="text-ts-primary" size={26} stroke={2.5} />
          <span>Jadwal Hari Ini</span>
        </h1>
        <p className="text-slate-500 font-semibold text-sm mt-1">Daftar lengkap konsumsi obat Anda hari ini.</p>
      </div>

      {sortedSchedule.length === 0 ? (
        <div className="text-center py-12 px-6 rounded-2xl border-2 border-dashed border-slate-300 bg-white">
          <p className="text-slate-500 font-bold text-base">
            Tidak ada jadwal obat hari ini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedSchedule.map((item) => (
            <MedicationCard
              key={item.scheduleTimeId}
              item={item}
              onConfirm={handleConfirm}
              onSkip={handleSkip}
              elderly
            />
          ))}
        </div>
      )}
    </div>
  );
}
