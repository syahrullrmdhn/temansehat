import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const fillCredentials = (role: 'caregiver' | 'elderly') => {
    if (role === 'caregiver') {
      setEmail('caregiver@temansehat.com');
      setPassword('password123');
    } else {
      setEmail('lansia@temansehat.com');
      setPassword('password123');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Email atau kata sandi salah.');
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
            "Kesehatan dan kepatuhan minum obat keluarga adalah prioritas utama yang harus dijaga setiap hari."
          </blockquote>
          <p className="text-sm font-semibold text-white/70">
            Tim TemanSehat
          </p>
        </div>
      </div>

      {/* Right Panel - Sign In Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-14 bg-white">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Masuk ke akun Anda
            </h1>
            <p className="text-sm font-medium text-slate-500">
              Belum punya akun?{' '}
              <Link to="/register" className="text-ts-primary hover:underline font-bold">
                Daftar gratis di sini
              </Link>
            </p>
          </div>

          {error && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-2">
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

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-bold text-slate-800">
                Kata Sandi <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                type="password"
                required
                className="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-4 py-2.5 text-sm focus:border-ts-primary focus:ring-2 focus:ring-ts-primary/20 outline-none transition-all font-medium placeholder-slate-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-ts-primary focus:ring-ts-primary cursor-pointer"
                />
                <span className="font-semibold text-slate-700">Ingat saya</span>
              </label>
              <a
                href="#forgot"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Silakan hubungi pengasuh atau administrator untuk reset kata sandi.');
                }}
                className="font-bold text-ts-primary hover:underline text-xs sm:text-sm"
              >
                Lupa kata sandi?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-ts-primary hover:bg-ts-primary-hover text-white font-bold text-sm rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-ts-primary cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-6">
            <div className="w-full border-t border-slate-200" />
            <span className="absolute bg-white px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Atau masuk cepat dengan
            </span>
          </div>

          {/* Quick Demo Social-style Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => fillCredentials('caregiver')}
              className="flex items-center justify-center gap-2 py-2.5 px-3 border border-slate-300 hover:border-slate-400 rounded-lg text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 transition-all cursor-pointer shadow-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-ts-lime flex-shrink-0" />
              <span className="truncate">Pak Budi (Caregiver)</span>
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('elderly')}
              className="flex items-center justify-center gap-2 py-2.5 px-3 border border-slate-300 hover:border-slate-400 rounded-lg text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 transition-all cursor-pointer shadow-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
              <span className="truncate">Bu Siti (Lansia)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
