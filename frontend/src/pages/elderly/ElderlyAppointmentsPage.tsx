import React, { useState, useEffect } from 'react';
import { IconCalendarEvent, IconMapPin, IconNotes } from '@tabler/icons-react';
import { useModeContext } from '../../hooks/useModeContext';
import { appointmentApi } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { Appointment } from '../../types';

export default function ElderlyAppointmentsPage() {
  const { selectedProfileId } = useModeContext();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedProfileId) {
      setLoading(false);
      return;
    }
    appointmentApi
      .getAppointments(selectedProfileId)
      .then((data) => setAppointments(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedProfileId]);

  if (loading) return <LoadingSpinner />;

  const upcoming = appointments
    .filter((a) => new Date(a.scheduledAt) >= new Date())
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  return (
    <div className="space-y-6 max-w-lg mx-auto pb-6">
      <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-5 shadow-sm">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          <IconCalendarEvent className="text-ts-primary" size={26} stroke={2.5} />
          <span>Kontrol Dokter</span>
        </h1>
        <p className="text-slate-500 font-semibold text-sm mt-1">Jadwal konsultasi ke rumah sakit atau janji dokter terdekat.</p>
      </div>

      {upcoming.length === 0 ? (
        <div className="text-center py-12 px-6 rounded-2xl border-2 border-dashed border-slate-300 bg-white">
          <div className="p-3 bg-slate-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto text-slate-400 mb-4">
            <IconCalendarEvent size={26} />
          </div>
          <p className="text-slate-500 font-bold text-base">
            Tidak ada janji kontrol mendatang.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {upcoming.map((apt) => {
            const dt = new Date(apt.scheduledAt);
            return (
              <div
                key={apt.id}
                className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex flex-col justify-between hover:border-ts-primary transition-all duration-200"
                role="article"
                aria-label={`Kontrol dengan ${apt.doctorName}`}
              >
                <div className="flex gap-4">
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-xl bg-ts-primary-light text-ts-primary border border-ts-primary/10 flex-shrink-0"
                    aria-hidden="true"
                  >
                    <IconCalendarEvent size={24} stroke={2.5} />
                  </div>
                  
                  <div className="space-y-1.5 flex-1">
                    <h3 className="font-display font-extrabold text-slate-900 text-lg leading-tight">
                      {apt.doctorName}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-slate-600 font-semibold text-sm">
                      <IconMapPin size={18} className="text-slate-400 flex-shrink-0" aria-hidden="true" />
                      <span>{apt.location}</span>
                    </div>
                    
                    <div className="font-display font-black text-base text-ts-primary pt-1">
                      {dt.toLocaleDateString('id-ID', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}{' '}
                      pukul{' '}
                      {dt.toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                    
                    {apt.notes && (
                      <div className="flex items-start gap-2 mt-2 pt-2 border-t border-slate-100 text-slate-500 text-sm font-semibold italic leading-relaxed">
                        <IconNotes size={18} className="text-slate-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Catatan: {apt.notes}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
