import React, { useState, useEffect } from 'react';
import {
  IconPlus,
  IconPencil,
  IconTrash,
  IconX,
  IconAlertTriangle,
  IconFlask,
} from '@tabler/icons-react';
import { useModeContext } from '../../hooks/useModeContext';
import { medicalRecordApi, medicationApi } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ConfirmModal from '../../components/common/ConfirmModal';
import type { MedicalRecord, Medication } from '../../types';
import { format } from 'date-fns';

const severityColors: Record<string, string> = {
  ringan: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  sedang: 'bg-orange-50 text-orange-700 border-orange-200',
  berat: 'bg-red-50 text-red-700 border-red-200',
};

const severityLabels: Record<string, string> = {
  ringan: 'Ringan',
  sedang: 'Sedang',
  berat: 'Berat',
};

interface FormData {
  medicationId: string;
  symptoms: string;
  severity: string;
  notes: string;
}

const emptyForm: FormData = {
  medicationId: '',
  symptoms: '',
  severity: 'ringan',
  notes: '',
};

export default function MedicalRecordsPage() {
  const { selectedProfileId } = useModeContext();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<MedicalRecord | null>(null);

  const fetchData = () => {
    if (!selectedProfileId) {
      setLoading(false);
      return;
    }
    Promise.all([
      medicalRecordApi.getRecords(selectedProfileId),
      medicationApi.getMedications(selectedProfileId),
    ])
      .then(([recs, meds]) => {
        setRecords(Array.isArray(recs) ? recs : []);
        setMedications(Array.isArray(meds) ? meds : []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setLoading(true);
    fetchData();
  }, [selectedProfileId]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setShowModal(true);
  };

  const openEdit = (rec: MedicalRecord) => {
    setEditingId(rec.id);
    setForm({
      medicationId: rec.medicationId,
      symptoms: rec.symptoms,
      severity: rec.severity,
      notes: rec.notes || '',
    });
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.medicationId || !form.symptoms.trim()) {
      setError('Obat dan gejala wajib diisi.');
      return;
    }
    if (!selectedProfileId) return;

    setSaving(true);
    setError('');

    try {
      if (editingId) {
        await medicalRecordApi.updateRecord(editingId, {
          symptoms: form.symptoms,
          severity: form.severity,
          notes: form.notes || undefined,
        });
      } else {
        await medicalRecordApi.createRecord({
          medicationId: form.medicationId,
          elderlyProfileId: selectedProfileId,
          symptoms: form.symptoms,
          severity: form.severity,
          notes: form.notes || undefined,
        });
      }

      setShowModal(false);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menyimpan catatan medis.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await medicalRecordApi.deleteRecord(deleteTarget.id);
      setDeleteTarget(null);
      fetchData();
    } catch {
      alert('Gagal menghapus catatan medis.');
    }
  };

  // Group records by medication
  const grouped = medications.reduce<
    { medication: Medication; records: MedicalRecord[] }[]
  >((acc, med) => {
    const medRecords = records.filter((r) => r.medicationId === med.id);
    if (medRecords.length > 0) {
      acc.push({ medication: med, records: medRecords });
    }
    return acc;
  }, []);

  // Records without a known medication
  const orphanRecords = records.filter(
    (r) => !medications.some((m) => m.id === r.medicationId)
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">Catatan Medis</h2>
          <p className="text-slate-500 text-xs mt-0.5 font-medium">
            Rekam gejala dan reaksi setelah minum obat, dikelompokkan per jenis obat.
          </p>
        </div>

        <button
          className="inline-flex items-center justify-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.01] cursor-pointer"
          onClick={openAdd}
        >
          <IconPlus size={18} />
          <span className="font-display text-sm">Tambah Catatan Medis</span>
        </button>
      </div>

      {!selectedProfileId ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 mb-4">
            <IconFlask size={32} />
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Pilih Profil Lansia</h3>
          <p className="text-slate-500 text-sm max-w-sm font-semibold">
            Pilih profil lansia terlebih dahulu untuk melihat catatan medis.
          </p>
        </div>
      ) : records.length === 0 ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 mb-4">
            <IconFlask size={32} />
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Belum Ada Catatan Medis</h3>
          <p className="text-slate-500 text-sm max-w-sm mb-4 font-semibold">
            Catat gejala atau reaksi setelah lansia meminum obat untuk dipantau perkembangannya.
          </p>
          <button
            className="inline-flex items-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.01] cursor-pointer"
            onClick={openAdd}
          >
            <IconPlus size={18} />
            <span className="font-display text-sm">Catat Gejala Baru</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Grouped by medication */}
          {grouped.map(({ medication, records: medRecords }) => (
            <div key={medication.id} className="intent-card-light rounded-2xl overflow-hidden">
              {/* Medication header */}
              <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-extrabold text-slate-900 text-base">
                      {medication.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">
                      {medication.dosage} &middot; {medication.frequency}
                      {medication.startDate && ` &middot; ${format(new Date(medication.startDate), 'dd MMM yyyy')}`}
                      {medication.endDate && ` — ${format(new Date(medication.endDate), 'dd MMM yyyy')}`}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {medRecords.length} catatan
                  </span>
                </div>
              </div>

              {/* Records list */}
              <div className="divide-y divide-slate-100">
                {medRecords.map((rec) => (
                  <div key={rec.id} className="px-6 py-4 hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityColors[rec.severity] || severityColors.ringan}`}>
                            {severityLabels[rec.severity] || rec.severity}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400">
                            {format(new Date(rec.recordedAt), 'dd MMM yyyy HH:mm')}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                          {rec.symptoms}
                        </p>
                        {rec.notes && (
                          <p className="text-xs font-medium text-slate-500 mt-1 leading-relaxed">
                            {rec.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          className="p-1.5 text-slate-400 hover:text-ts-primary rounded transition-colors cursor-pointer"
                          onClick={() => openEdit(rec)}
                          aria-label="Edit catatan"
                        >
                          <IconPencil size={15} />
                        </button>
                        <button
                          className="p-1.5 text-slate-400 hover:text-red-550 rounded transition-colors cursor-pointer"
                          onClick={() => setDeleteTarget(rec)}
                          aria-label="Hapus catatan"
                        >
                          <IconTrash size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Orphan records (medication no longer exists) */}
          {orphanRecords.length > 0 && (
            <div className="rounded-2xl border border-yellow-200 bg-yellow-50/50 shadow-sm overflow-hidden">
              <div className="px-6 py-3 border-b border-yellow-100">
                <div className="flex items-center gap-2">
                  <IconAlertTriangle size={16} className="text-yellow-600" />
                  <h3 className="font-display font-bold text-slate-800 text-sm">
                    Obat Tidak Ditemukan ({orphanRecords.length})
                  </h3>
                </div>
              </div>
              <div className="divide-y divide-yellow-100">
                {orphanRecords.map((rec) => (
                  <div key={rec.id} className="px-6 py-3 flex items-center justify-between">
                    <div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityColors[rec.severity] || severityColors.ringan}`}>
                        {severityLabels[rec.severity] || rec.severity}
                      </span>
                      <span className="text-xs text-slate-500 ml-2">{rec.symptoms}</span>
                    </div>
                    <button
                      className="p-1.5 text-slate-400 hover:text-red-550 rounded transition-colors cursor-pointer"
                      onClick={() => setDeleteTarget(rec)}
                      aria-label="Hapus catatan"
                    >
                      <IconTrash size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl z-10 flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-900">
                {editingId ? 'Edit Catatan Medis' : 'Tambah Catatan Medis'}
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

            <div className="p-6 overflow-y-auto space-y-4">
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                  {error}
                </div>
              )}

              {!editingId && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Obat *</label>
                  <select
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all font-medium cursor-pointer"
                    value={form.medicationId}
                    onChange={(e) => setForm({ ...form, medicationId: e.target.value })}
                  >
                    <option value="">Pilih Obat</option>
                    {medications.map((med) => (
                      <option key={med.id} value={med.id}>
                        {med.name} ({med.dosage}) — {med.frequency}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Gejala / Reaksi *</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 resize-none h-24 font-medium"
                  value={form.symptoms}
                  onChange={(e) => setForm({ ...form, symptoms: e.target.value })}
                  placeholder="Contoh: Pusing setelah 30 menit minum obat, mual ringan"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Tingkat Keparahan</label>
                <div className="flex gap-3">
                  {['ringan', 'sedang', 'berat'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-2 transition-all cursor-pointer ${
                        form.severity === level
                          ? level === 'ringan'
                            ? 'border-yellow-400 bg-yellow-50 text-yellow-800'
                            : level === 'sedang'
                            ? 'border-orange-400 bg-orange-50 text-orange-800'
                            : 'border-red-400 bg-red-50 text-red-800'
                          : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                      }`}
                      onClick={() => setForm({ ...form, severity: level })}
                    >
                      {severityLabels[level]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Catatan Tambahan</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 resize-none h-20 font-medium"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Contoh: Gejala hilang setelah 1 jam, tensi 130/80"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/75">
              <button
                type="button"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                onClick={() => setShowModal(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="px-5 py-2.5 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold rounded-xl shadow-md transition-all duration-300 cursor-pointer"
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
        title="Hapus Catatan Medis"
        message={`Yakin ingin menghapus catatan medis ini?`}
        confirmText="Hapus"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
