import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'elderly' | 'caregiver'>('caregiver');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Semua field wajib diisi.');
      return;
    }

    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password, role);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal mendaftar. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-white text-slate-900">
      {/* Left Panel - Split Quote */}
      <div className="w-full md:w-1/2 bg-[#052617] p-8 md:p-14 flex flex-col justify-between min-h-[280px] md:min-h-screen">
        {/* Top Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/logotemansehat.jpg"
            alt="Logo TemanSehat"
            className="w-9 h-9 rounded-lg object-cover border border-white/10"
          />
          <span className="font-display font-extrabold text-2xl text-white tracking-tight">
            TemanSehat.
          </span>
        </div>

        {/* Bottom Quote */}
        <div className="mt-auto pt-12 space-y-3">
          <blockquote className="font-display text-2xl md:text-3xl font-bold text-white leading-relaxed">
            "Mulai langkah nyata menjaga jadwal minum obat lansia tercinta dengan lebih teratur dan tenang."
          </blockquote>
          <p className="text-sm font-semibold text-white/70">
            Tim TemanSehat
          </p>
        </div>
      </div>

      {/* Right Panel - Sign Up Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-14 bg-white">
        <div className="w-full max-w-md space-y-7">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Buat akun Anda
            </h1>
            <p className="text-sm font-medium text-slate-500">
              Sudah punya akun?{' '}
              <Link to="/login" className="text-ts-primary hover:underline font-bold">
                Masuk di sini
              </Link>
            </p>
          </div>

          {error && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="name" className="block text-sm font-bold text-slate-800">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                required
                className="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-2 focus:ring-ts-primary/20 outline-none transition-all font-medium placeholder-slate-400"
                placeholder="Masukkan nama lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-bold text-slate-800">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-2 focus:ring-ts-primary/20 outline-none transition-all font-medium placeholder-slate-400"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm font-bold text-slate-800">
                Kata Sandi <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                type="password"
                required
                className="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-2 focus:ring-ts-primary/20 outline-none transition-all font-medium placeholder-slate-400"
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-800">
                Daftar Sebagai <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <label
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border cursor-pointer font-display text-sm font-semibold transition-all ${
                    role === 'caregiver'
                      ? 'bg-ts-primary/10 border-ts-primary text-ts-primary font-bold shadow-sm'
                      : 'bg-white border-slate-250 text-slate-600 hover:text-slate-900 hover:border-slate-350'
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="caregiver"
                    checked={role === 'caregiver'}
                    onChange={() => setRole('caregiver')}
                    className="sr-only"
                  />
                  <span>Pengasuh</span>
                </label>
                <label
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border cursor-pointer font-display text-sm font-semibold transition-all ${
                    role === 'elderly'
                      ? 'bg-ts-primary/10 border-ts-primary text-ts-primary font-bold shadow-sm'
                      : 'bg-white border-slate-250 text-slate-600 hover:text-slate-900 hover:border-slate-350'
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="elderly"
                    checked={role === 'elderly'}
                    onChange={() => setRole('elderly')}
                    className="sr-only"
                  />
                  <span>Lansia</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 bg-ts-primary hover:bg-ts-primary-hover text-white font-bold text-sm rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-ts-primary cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Memproses...' : 'Daftar Akun'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
