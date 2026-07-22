import React, { useState, useEffect } from 'react';
import {
  IconPlus,
  IconPencil,
  IconTrash,
  IconUser,
  IconX,
  IconMail,
} from '@tabler/icons-react';
import { elderlyApi } from '../../services/api';
import ConfirmModal from '../../components/common/ConfirmModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import type { ElderlyProfile } from '../../types';
import { format } from 'date-fns';

interface FormData {
  name: string;
  email: string;
  password: string;
  birthDate: string;
  notes: string;
}

const emptyForm: FormData = {
  name: '',
  email: '',
  password: '',
  birthDate: '',
  notes: '',
};

export default function ManageProfilesPage() {
  const [profiles, setProfiles] = useState<ElderlyProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<ElderlyProfile | null>(null);

  const fetchProfiles = () => {
    elderlyApi
      .getProfiles()
      .then((p) => setProfiles(Array.isArray(p) ? p : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setSuccessMessage('');
    setShowModal(true);
  };

  const openEdit = (profile: ElderlyProfile) => {
    setEditingId(profile.id);
    setForm({
      name: profile.displayName,
      email: profile.user?.email || '',
      password: '',
      birthDate: profile.birthDate || '',
      notes: profile.notes || '',
    });
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!editingId) {
      if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
        setError('Nama, email, dan password wajib diisi.');
        return;
      }
      if (form.password.length < 6) {
        setError('Password minimal 6 karakter.');
        return;
      }
    } else {
      if (!form.name.trim()) {
        setError('Nama wajib diisi.');
        return;
      }
    }

    setSaving(true);
    setError('');

    try {
      if (editingId) {
        // ...
      } else {
        const newProfile = await elderlyApi.createAccount({
          name: form.name,
          email: form.email,
          password: form.password,
          birthDate: form.birthDate || undefined,
          notes: form.notes || undefined,
        });
        setSuccessMessage(`Akun untuk ${newProfile.displayName} berhasil dibuat.`);
      }

      setShowModal(false);
      fetchProfiles();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menyimpan profil lansia.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await elderlyApi.deleteProfile(deleteTarget.id);
      setDeleteTarget(null);
      fetchProfiles();
    } catch {
      alert('Gagal menghapus profil lansia.');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">Kelola Profil Lansia</h2>
          <p className="text-slate-500 text-xs mt-0.5 font-medium">Buat akun lansia langsung dari caregiver tanpa proses undangan.</p>
        </div>
        
        <button
          className="inline-flex items-center justify-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
          onClick={openAdd}
        >
          <IconPlus size={18} />
          <span className="font-display text-sm">Buat Akun Lansia</span>
        </button>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-semibold">
          {successMessage}
        </div>
      )}

      {profiles.length === 0 ? (
        <div className="intent-card-light flex flex-col items-center justify-center text-center p-12 rounded-2xl border-dashed border-slate-200">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 mb-4">
            <IconUser size={32} />
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Belum Ada Profil Lansia</h3>
          <p className="text-slate-500 text-sm max-w-sm mb-4 font-semibold">
            Silakan buat akun lansia pertama untuk dipantau jadwal minum obatnya.
          </p>
          <button
            className="inline-flex items-center gap-2 bg-ts-primary hover:bg-ts-primary-hover text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
            onClick={openAdd}
          >
            <IconPlus size={18} />
            <span className="font-display text-sm">Buat Akun Pertama</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="intent-card-light intent-card-light-hover rounded-2xl p-5 flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-ts-primary/10 text-ts-primary flex items-center justify-center font-bold text-lg border border-ts-primary/15">
                    {profile.displayName.charAt(0).toUpperCase()}
                  </div>
                  
                  <div className="flex items-center gap-1.5 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 text-slate-400 hover:text-ts-primary rounded transition-colors cursor-pointer"
                      onClick={() => openEdit(profile)}
                      aria-label="Edit profil"
                    >
                      <IconPencil size={15} />
                    </button>
                    <button
                      className="p-1.5 text-slate-400 hover:text-red-550 rounded transition-colors cursor-pointer"
                      onClick={() => setDeleteTarget(profile)}
                      aria-label="Hapus profil"
                    >
                      <IconTrash size={15} />
                    </button>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-slate-900 text-lg leading-tight mb-1">
                  {profile.displayName}
                </h3>

                {profile.user?.email && (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
                    <IconMail size={12} className="text-slate-400" />
                    {profile.user.email}
                  </p>
                )}
                
                {profile.birthDate && (
                  <p className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">
                    Lahir: {format(new Date(profile.birthDate), 'dd MMMM yyyy')}
                  </p>
                )}

                {profile.notes && (
                  <div className="p-3 bg-slate-50/75 border border-slate-100 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">Catatan Medis / Info</span>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">{profile.notes}</p>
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
                {editingId ? 'Edit Profil Lansia' : 'Buat Akun Lansia'}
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
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Nama Lansia *</label>
                <input
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Bu Siti"
                />
              </div>

              {!editingId && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Email *</label>
                    <input
                      type="email"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Contoh: siti@example.com"
                    />
                    <p className="text-xs text-slate-400 font-medium px-1">Email ini akan digunakan oleh lansia untuk login.</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Password *</label>
                    <input
                      type="password"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 font-medium"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Minimal 6 karakter"
                    />
                    <p className="text-xs text-slate-400 font-medium px-1">Password ini akan digunakan oleh lansia untuk login.</p>
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Tanggal Lahir</label>
                <input
                  type="date"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all font-medium"
                  value={form.birthDate}
                  onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 tracking-wide uppercase">Catatan Tambahan (Alergi / Riwayat Medis)</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-1 focus:ring-ts-primary outline-none transition-all placeholder-slate-400 resize-none h-24 font-medium"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Contoh: Penderita hipertensi, alergi terhadap obat penicillin."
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
        title="Hapus Profil Lansia"
        message={`Yakin ingin menghapus profil "${deleteTarget?.displayName}"? Seluruh obat, riwayat konsumsi, dan janji temu dokter yang terhubung dengan profil ini akan terhapus permanen.`}
        confirmText="Hapus"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
