import React, { useState, useEffect } from 'react';
import {
  IconPlus,
  IconPencil,
  IconTrash,
  IconPill,
  IconX,
} from '@tabler/icons-react';
import { useModeContext } from '../../hooks/useModeContext';
import { medicationApi } from '../../services/api';
import ConfirmModal from '../../components/common/ConfirmModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { Medication } from '../../types';

interface FormData {
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate: string;
  notes: string;
  scheduleTimes: { timeOfDay: string }[];
}

const emptyForm: FormData = {
  name: '',
  dosage: '',
  frequency: '1x/hari',
  startDate: '',
  endDate: '',
  notes: '',
  scheduleTimes: [{ timeOfDay: '08:00' }],
};

export default function ManageMedicationsPage() {
  const { selectedProfileId } = useModeContext();
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Medication | null>(null);

  const fetchMeds = () => {
    if (!selectedProfileId) return setLoading(false);
    medicationApi
      .getMedications(selectedProfileId)
      .then((data) => setMedications(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setLoading(true);
    fetchMeds();
  }, [selectedProfileId]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setShowModal(true);
  };

  const openEdit = (med: Medication) => {
    setEditingId(med.id);
    setForm({
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
      startDate: med.startDate || '',
      endDate: med.endDate || '',
      notes: med.notes || '',
      scheduleTimes: med.scheduleTimes.length > 0
        ? med.scheduleTimes.map((s) => ({ timeOfDay: s.timeOfDay }))
        : [{ timeOfDay: '08:00' }],
    });
    setError('');
    setShowModal(true);
  };

  const addScheduleTime = () => {
    setForm((prev) => ({
      ...prev,
      scheduleTimes: [...prev.scheduleTimes, { timeOfDay: '12:00' }],
    }));
  };

  const removeScheduleTime = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      scheduleTimes: prev.scheduleTimes.filter((_, i) => i !== idx),
    }));
  };

  const updateScheduleTime = (idx: number, value: string) => {
    setForm((prev) => ({
      ...prev,
      scheduleTimes: prev.scheduleTimes.map((s, i) =>
        i === idx ? { timeOfDay: value } : s
      ),
    }));
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.dosage.trim()) {
      setError('Nama obat dan dosis wajib diisi.');
      return;
    }
    if (form.scheduleTimes.length === 0 || form.scheduleTimes.some(st => !st.timeOfDay)) {
      setError('Minimal harus ada satu jadwal jam minum yang valid.');
      return;
    }
    if (!selectedProfileId) return;

    setSaving(true);
    setError('');

    try {
      const payload: any = {
        elderlyProfileId: selectedProfileId,
        name: form.name,
        dosage: form.dosage,
        frequency: form.frequency,
        startDate: form.startDate || undefined,
        endDate: form.endDate || undefined,
        notes: form.notes || undefined,
        scheduleTimes: form.scheduleTimes,
      };

      if (editingId) {
        await medicationApi.updateMedication(editingId, payload);
      } else {
        await medicationApi.createMedication(payload);
      }

      setShowModal(false);
      fetchMeds();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menyimpan obat.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await medicationApi.deleteMedication(deleteTarget.id);
      setDeleteTarget(null);
      fetchMeds();
    } catch {
      alert('Gagal menghapus obat.');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">Kelola Obat</h2>
          <p className="text-slate-500 text-xs mt-0.5 font-medium">Daftar obat aktif yang terjadwal untuk dikonsumsi lansia.</p>
        </div>
        
        {selectedProfileId && (
          <button
            className="inline-flex items-center justify-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
            onClick={openAdd}
          >
            <IconPlus size={18} />
            <span className="font-display text-sm">Tambah Obat</span>
          </button>
        )}
      </div>

      {!selectedProfileId ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <p className="text-slate-500 text-sm font-semibold">Pilih profil lansia terlebih dahulu pada menu bagian atas.</p>
        </div>
      ) : medications.length === 0 ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 mb-4">
            <IconPill size={32} />
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Belum Ada Obat Terdaftar</h3>
          <p className="text-slate-500 text-sm max-w-sm mb-4 font-semibold">
            Mulai tambahkan daftar obat pertama yang harus dikonsumsi secara terjadwal.
          </p>
          <button
            className="inline-flex items-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
            onClick={openAdd}
          >
            <IconPlus size={18} />
            <span className="font-display text-sm">Tambah Obat Pertama</span>
          </button>
        </div>
      ) : (
          <div className="intent-card-light rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-650">
              <thead className="text-xs uppercase bg-slate-50/50 text-slate-400 border-b border-slate-200 font-bold">
                <tr>
                  <th scope="col" className="px-6 py-3.5">Nama Obat</th>
                  <th scope="col" className="px-6 py-3.5">Dosis</th>
                  <th scope="col" className="px-6 py-3.5">Frekuensi</th>
                  <th scope="col" className="px-6 py-3.5">Jadwal Minum</th>
                  <th scope="col" className="px-6 py-3.5">Mulai</th>
                  <th scope="col" className="px-6 py-3.5">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {medications.map((med) => (
                  <tr key={med.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 font-display font-extrabold text-slate-900">
                      {med.name}
                    </td>
                    <td className="px-6 py-4 text-slate-800 font-semibold">
                      {med.dosage}
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-medium">
                      {med.frequency}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      <div className="flex flex-wrap gap-1.5">
                        {med.scheduleTimes.map((s) => (
                          <span key={s.id} className="px-2.5 py-0.5 rounded-lg text-xs bg-slate-50 border border-slate-200 text-slate-600 font-bold">
                            {s.timeOfDay}
                          </span>
                        ))}
                        {med.scheduleTimes.length === 0 && '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-medium">
                      {med.startDate || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-1.5 text-slate-500 hover:text-ts-primary bg-slate-50 border border-slate-200 hover:border-ts-primary/30 rounded-lg transition-colors focus:ring-1 focus:ring-ts-primary cursor-pointer"
                          onClick={() => openEdit(med)}
                          aria-label={`Edit ${med.name}`}
                        >
                          <IconPencil size={15} />
                        </button>
                        <button
                          className="p-1.5 text-slate-500 hover:text-red-600 bg-slate-50 border border-slate-200 hover:border-red-200/35 rounded-lg transition-colors focus:ring-1 focus:ring-red-500 cursor-pointer"
                          onClick={() => setDeleteTarget(med)}
                          aria-label={`Hapus ${med.name}`}
                        >
                          <IconTrash size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          
          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl z-10 flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-900">
                {editingId ? 'Edit Informasi Obat' : 'Tambah Jadwal Obat Baru'}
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
            <div className="p-6 overflow-y-auto space-y-5">
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Nama Obat *</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Contoh: Amlodipine"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Dosis *</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                    value={form.dosage}
                    onChange={(e) => setForm({ ...form, dosage: e.target.value })}
                    placeholder="Contoh: 5 mg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Frekuensi</label>
                  <select
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all cursor-pointer font-medium"
                    value={form.frequency}
                    onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                  >
                    <option value="1x/hari" className="bg-white">1x / hari</option>
                    <option value="2x/hari" className="bg-white">2x / hari</option>
                    <option value="3x/hari" className="bg-white">3x / hari</option>
                    <option value="sesuai kebutuhan" className="bg-white">Sesuai kebutuhan</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Catatan Tambahan</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Contoh: Diminum sesudah makan pagi"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Tanggal Mulai (Opsional)</label>
                  <input
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all font-medium"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Tanggal Selesai (Opsional)</label>
                  <input
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all font-medium"
                    value={form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-900">Jadwal Jam Minum</span>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs font-bold text-ts-primary hover:text-ts-primary-hover transition-colors cursor-pointer"
                    onClick={addScheduleTime}
                  >
                    <IconPlus size={14} />
                    Tambah Jam
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {form.scheduleTimes.map((st, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2 border border-slate-200 rounded-lg">
                      <input
                        type="time"
                        className="bg-transparent text-slate-800 text-sm font-semibold w-full focus:outline-none"
                        value={st.timeOfDay}
                        onChange={(e) => updateScheduleTime(idx, e.target.value)}
                      />
                      {form.scheduleTimes.length > 1 && (
                        <button
                          type="button"
                          className="p-1 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                          onClick={() => removeScheduleTime(idx)}
                          aria-label="Hapus waktu"
                        >
                          <IconTrash size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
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
        title="Hapus Obat"
        message={`Yakin ingin menghapus obat "${deleteTarget?.name}"? Seluruh histori dan jadwal obat ini juga akan dihapus.`}
        confirmText="Hapus"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
