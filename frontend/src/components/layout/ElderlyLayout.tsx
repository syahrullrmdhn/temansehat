import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  IconHome,
  IconCalendarTime,
  IconCalendarEvent,
  IconLogout,
} from '@tabler/icons-react';

export default function ElderlyLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-ts-peach text-slate-900 flex flex-col font-sans" role="main">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      {/* Top bar */}
      <header
        className="sticky top-0 z-20 flex items-center justify-between bg-ts-primary text-white h-16 px-4 md:px-6 shadow-md"
        role="banner"
      >
        <div className="flex items-center gap-2.5">
          <img
            src="/logotemansehat.jpg"
            alt="Logo TemanSehat"
            className="rounded-lg object-cover"
            style={{
              width: 28,
              height: 28,
            }}
          />
          <span
            className="font-display font-extrabold text-lg tracking-tight"
            aria-label="TemanSehat"
          >
            TemanSehat
          </span>
          <span className="bg-ts-lime text-ts-dark text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Lansia
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-display font-bold text-sm md:text-base">
            {user?.name}
          </span>
          <button
            className="flex items-center justify-content-center bg-white/10 hover:bg-white/20 text-white rounded-xl p-2.5 transition-colors focus:ring-2 focus:ring-ts-lime outline-none"
            onClick={handleLogout}
            aria-label="Keluar dari akun"
            style={{ minHeight: 44, minWidth: 44 }}
          >
            <IconLogout size={22} stroke={2} />
          </button>
        </div>
      </header>

      {/* Main content */}
      <main id="main-content" className="flex-1 pb-24">
        <div className="max-w-md mx-auto px-4 pt-5 md:max-w-2xl">
          <Outlet />
        </div>
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-200 shadow-[0_-4px_10px_rgba(0,0,0,0.04)] z-30" role="navigation" aria-label="Navigasi bawah">
        <div className="flex h-full max-w-md mx-auto justify-around items-center">
          <NavLink
            to="/elderly"
            end
            className={({ isActive }) => `flex flex-col items-center justify-center flex-1 h-full py-2 transition-all duration-200 ${
              isActive ? 'text-ts-primary font-extrabold' : 'text-slate-500 font-semibold'
            }`}
            aria-label="Beranda"
            style={{ minHeight: 64 }}
          >
            <IconHome className="mb-1" size={26} stroke={2.5} />
            <span className="text-xs uppercase tracking-wider font-display">Beranda</span>
          </NavLink>
          <NavLink
            to="/elderly/schedule"
            className={({ isActive }) => `flex flex-col items-center justify-center flex-1 h-full py-2 transition-all duration-200 ${
              isActive ? 'text-ts-primary font-extrabold' : 'text-slate-500 font-semibold'
            }`}
            aria-label="Jadwal"
            style={{ minHeight: 64 }}
          >
            <IconCalendarTime className="mb-1" size={26} stroke={2.5} />
            <span className="text-xs uppercase tracking-wider font-display">Jadwal</span>
          </NavLink>
          <NavLink
            to="/elderly/appointments"
            className={({ isActive }) => `flex flex-col items-center justify-center flex-1 h-full py-2 transition-all duration-200 ${
              isActive ? 'text-ts-primary font-extrabold' : 'text-slate-500 font-semibold'
            }`}
            aria-label="Kontrol"
            style={{ minHeight: 64 }}
          >
            <IconCalendarEvent className="mb-1" size={26} stroke={2.5} />
            <span className="text-xs uppercase tracking-wider font-display">Kontrol</span>
          </NavLink>
        </div>
      </nav>
    </div>
  );
}
