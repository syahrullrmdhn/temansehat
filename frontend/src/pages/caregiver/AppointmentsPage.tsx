import React, { useState, useEffect } from 'react';
import {
  IconPlus,
  IconPencil,
  IconTrash,
  IconCalendarEvent,
  IconX,
} from '@tabler/icons-react';
import { useModeContext } from '../../hooks/useModeContext';
import { appointmentApi } from '../../services/api';
import ConfirmModal from '../../components/common/ConfirmModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { Appointment } from '../../types';
import { format } from 'date-fns';

interface FormData {
  doctorName: string;
  location: string;
  scheduledAt: string;
  notes: string;
}

const emptyForm: FormData = {
  doctorName: '',
  location: '',
  scheduledAt: '',
  notes: '',
};

export default function AppointmentsPage() {
  const { selectedProfileId } = useModeContext();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null);

  const fetchAppointments = () => {
    if (!selectedProfileId) return setLoading(false);
    appointmentApi
      .getAppointments(selectedProfileId)
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        const sorted = list.sort(
          (a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
        );
        setAppointments(sorted);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setLoading(true);
    fetchAppointments();
  }, [selectedProfileId]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setShowModal(true);
  };

  const openEdit = (app: Appointment) => {
    setEditingId(app.id);
    setForm({
      doctorName: app.doctorName,
      location: app.location || '',
      scheduledAt: format(new Date(app.scheduledAt), "yyyy-MM-dd'T'HH:mm"),
      notes: app.notes || '',
    });
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.doctorName.trim() || !form.scheduledAt) {
      setError('Nama dokter dan jadwal konsultasi wajib diisi.');
      return;
    }
    if (!selectedProfileId) return;

    setSaving(true);
    setError('');

    try {
      const payload = {
        elderlyProfileId: selectedProfileId,
        doctorName: form.doctorName,
        location: form.location || undefined,
        scheduledAt: new Date(form.scheduledAt).toISOString(),
        notes: form.notes || undefined,
      };

      if (editingId) {
        await appointmentApi.updateAppointment(editingId, payload);
      } else {
        await appointmentApi.createAppointment(payload);
      }

      setShowModal(false);
      fetchAppointments();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menyimpan jadwal kontrol.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await appointmentApi.deleteAppointment(deleteTarget.id);
      setDeleteTarget(null);
      fetchAppointments();
    } catch {
      alert('Gagal menghapus jadwal kontrol.');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">Kontrol Dokter</h2>
          <p className="text-slate-500 text-xs mt-0.5 font-medium">Jadwal konsultasi kontrol dokter dan janji temu medis lansia.</p>
        </div>
        
        {selectedProfileId && (
          <button
            className="inline-flex items-center justify-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
            onClick={openAdd}
          >
            <IconPlus size={18} />
            <span className="font-display text-sm">Atur Jadwal Baru</span>
          </button>
        )}
      </div>

      {!selectedProfileId ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <p className="text-slate-500 text-sm font-semibold">Pilih profil lansia terlebih dahulu pada menu bagian atas.</p>
        </div>
      ) : appointments.length === 0 ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 mb-4">
            <IconCalendarEvent size={32} />
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Belum Ada Janji Temu</h3>
          <p className="text-slate-500 text-sm max-w-sm mb-4 font-semibold">
            Atur jadwal kunjungan rutin atau janji konsultasi ke dokter untuk lansia.
          </p>
          <button
            className="inline-flex items-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
            onClick={openAdd}
          >
            <IconPlus size={18} />
            <span className="font-display text-sm">Buat Jadwal Pertama</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {appointments.map((app) => (
            <div
              key={app.id}
              className="intent-card-light intent-card-light-hover rounded-2xl p-5 flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-550 font-bold">
                    {format(new Date(app.scheduledAt), 'dd MMMM yyyy, HH:mm')}
                  </div>
                  <div className="flex items-center gap-1.5 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1 text-slate-400 hover:text-ts-primary rounded transition-colors cursor-pointer"
                      onClick={() => openEdit(app)}
                      aria-label="Edit kontrol"
                    >
                      <IconPencil size={15} />
                    </button>
                    <button
                      className="p-1 text-slate-400 hover:text-red-550 rounded transition-colors cursor-pointer"
                      onClick={() => setDeleteTarget(app)}
                      aria-label="Hapus kontrol"
                    >
                      <IconTrash size={15} />
                    </button>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-slate-900 text-lg leading-tight mb-2">
                  {app.doctorName}
                </h3>
                
                {app.location && (
                  <p className="text-sm font-semibold text-slate-600 mb-3 flex items-start gap-1">
                    <span className="text-ts-primary">📍</span> {app.location}
                  </p>
                )}

                {app.notes && (
                  <div className="p-3 bg-slate-50/75 border border-slate-100 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">Catatan</span>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">{app.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl z-10 flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-900">
                {editingId ? 'Edit Jadwal Kontrol' : 'Buat Jadwal Kontrol Baru'}
              </h3>
              <button
                type="button"
                className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => setShowModal(false)}
                aria-label="Tutup modal"
              >
                <IconX size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4">
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Nama Dokter / Spesialis *</label>
                <input
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                  value={form.doctorName}
                  onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
                  placeholder="Contoh: Dr. Andi Sp.PD"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Lokasi Rumah Sakit / Klinik</label>
                <input
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Contoh: RS Bunda, Poli Dalam Lantai 2"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Waktu Kontrol Dokter *</label>
                <input
                  type="datetime-local"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all font-medium"
                  value={form.scheduledAt}
                  onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Catatan / Rencana Pemeriksaan</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 resize-none h-24 font-medium"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Contoh: Bawa hasil laboratorium terbaru dan kartu jaminan kesehatan."
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/75">
              <button
                type="button"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                onClick={() => setShowModal(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="px-5 py-2.5 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        show={!!deleteTarget}
        title="Hapus Jadwal Kontrol"
        message={`Yakin ingin menghapus jadwal kontrol dengan "${deleteTarget?.doctorName}"? Tindakan ini tidak bisa dibatalkan.`}
        confirmText="Hapus"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
