import React from 'react';
import { Link } from 'react-router-dom';
import { IconHome, IconMoodEmpty } from '@tabler/icons-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-ts-peach flex flex-col items-center justify-center text-center px-6 font-sans">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-ts-primary/5 rounded-full blur-3xl w-48 h-48 mx-auto" />
        <div className="relative flex items-center justify-center w-28 h-28 rounded-3xl bg-white border-2 border-slate-200 shadow-sm mx-auto">
          <IconMoodEmpty size={56} className="text-ts-primary" stroke={1.5} />
        </div>
      </div>

      <h1 className="font-display text-8xl font-black text-ts-primary tracking-tighter leading-none mb-2">
        404
      </h1>
      <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
        Halaman Tidak Ditemukan
      </h2>
      <p className="text-slate-500 text-sm font-semibold max-w-sm mb-8 leading-relaxed">
        Halaman yang Anda cari tidak tersedia, telah dipindahkan, atau URL yang dimasukkan salah.
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2.5 bg-ts-primary hover:bg-ts-primary-hover text-white font-display font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-all duration-200 focus:ring-2 focus:ring-ts-primary focus:ring-offset-2 focus:ring-offset-ts-peach no-underline"
      >
        <IconHome size={18} stroke={2.5} />
        Kembali ke Beranda
      </Link>
    </div>
  );
}
