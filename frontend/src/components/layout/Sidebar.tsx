import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  IconLayoutDashboard,
  IconPill,
  IconHistory,
  IconCalendarEvent,
  IconUsers,
  IconFlask,
  IconLogout,
} from '@tabler/icons-react';

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({ collapsed, mobileOpen, onCloseMobile }: SidebarProps) {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  const navCategories = [
    {
      title: 'Pemantauan',
      items: [
        { to: '/caregiver', icon: IconLayoutDashboard, label: 'Dashboard', end: true },
        { to: '/caregiver/history', icon: IconHistory, label: 'Riwayat Kepatuhan' },
      ],
    },
    {
      title: 'Manajemen',
      items: [
        { to: '/caregiver/medications', icon: IconPill, label: 'Kelola Jadwal Obat' },
        { to: '/caregiver/appointments', icon: IconCalendarEvent, label: 'Kontrol Dokter' },
        { to: '/caregiver/medical-records', icon: IconFlask, label: 'Catatan Medis' },
        { to: '/caregiver/profiles', icon: IconUsers, label: 'Kelola Profil Lansia' },
      ],
    },
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <div
        className={`fixed top-0 bottom-0 left-0 z-20 flex flex-col bg-[#052617] text-white border-r border-[#083c25]/35 transition-all duration-300 ease-in-out hidden lg:flex ${
          collapsed ? 'w-20' : 'w-64'
        }`}
        role="navigation"
        aria-label="Navigasi utama"
      >
        {/* Header Branding */}
        <div className="flex items-center gap-3.5 px-6 h-16 border-b border-[#083c25]/30">
          <img
            src="/logotemansehat.jpg"
            alt="Logo TemanSehat"
            className="rounded-xl object-cover select-none flex-shrink-0"
            style={{
              width: 32,
              height: 32,
            }}
          />
          {!collapsed && (
            <span className="font-display font-extrabold text-lg tracking-tight !text-white select-none">
              TemanSehat
            </span>
          )}
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3.5 py-6 space-y-6">
          {navCategories.map((category) => (
            <div key={category.title} className="space-y-2">
              {!collapsed && (
                <div className="px-3 text-[10px] font-bold !text-white/40 uppercase tracking-widest">
                  {category.title}
                </div>
              )}
              <ul className="space-y-1 list-none p-0 m-0">
                {category.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group no-underline ${
                          isActive
                            ? 'bg-ts-lime/12 !text-ts-lime font-bold shadow-[0_2px_8px_rgba(82,214,65,0.05)]'
                            : '!text-white/60 hover:!text-white hover:bg-white/5'
                        }`
                      }
                      aria-label={item.label}
                    >
                      <span className="flex-shrink-0">
                        <item.icon size={18} stroke={2} className="group-hover:scale-105 transition-transform duration-200" />
                      </span>
                      {!collapsed && <span className="font-display truncate">{item.label}</span>}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* User Profile Footer Widget */}
        {!collapsed && user && (
          <div className="p-3 border-t border-[#083c25]/30 bg-[#041d12]/50">
            <div className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5 transition-all duration-200 group">
              <div className="flex items-center gap-3 truncate">
                <div className="flex items-center justify-center w-9 h-9 rounded-full bg-ts-lime text-[#052617] font-bold text-sm shadow-inner flex-shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="truncate text-left">
                  <div className="font-display font-bold !text-white text-xs truncate leading-tight">
                    {user.name}
                  </div>
                  <div className="!text-white/45 text-[10px] truncate leading-tight font-semibold mt-0.5">
                    {user.email}
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg !text-white/50 hover:!text-white hover:bg-white/10 transition-colors flex-shrink-0 cursor-pointer border-none bg-transparent"
                title="Keluar"
              >
                <IconLogout size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile offcanvas */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#052617] text-white border-r border-[#083c25]/30 flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="navigation"
        aria-label="Navigasi seluler"
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#083c25]/30">
          <div className="flex items-center gap-2.5">
            <img
              src="/logotemansehat.jpg"
              alt="Logo TemanSehat"
              className="rounded-xl object-cover select-none"
              style={{
                width: 32,
                height: 32,
              }}
            />
            <span className="font-display font-extrabold text-base !text-white tracking-tight select-none">
              TemanSehat
            </span>
          </div>
          <button
            type="button"
            className="p-2 !text-white/50 hover:!text-white rounded-lg hover:bg-white/5 transition-colors border-none bg-transparent"
            onClick={onCloseMobile}
            aria-label="Tutup menu"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {navCategories.map((category) => (
            <div key={category.title} className="space-y-2">
              <div className="px-3 text-[10px] font-bold !text-white/40 uppercase tracking-widest">
                {category.title}
              </div>
              <ul className="space-y-1 list-none p-0 m-0">
                {category.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 no-underline ${
                          isActive
                            ? 'bg-ts-lime/12 !text-ts-lime font-bold shadow-[0_4px_12px_rgba(82,214,65,0.05)]'
                            : '!text-white/60 hover:!text-white hover:bg-white/5'
                        }`
                      }
                      onClick={onCloseMobile}
                    >
                      <span>
                        <item.icon size={18} stroke={2} />
                      </span>
                      <span className="font-display truncate">{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Profile Footer */}
        {user && (
          <div className="p-4 border-t border-[#083c25]/30 bg-[#041d12]/50 flex items-center justify-between">
            <div className="flex items-center gap-3 truncate">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-ts-lime text-[#052617] font-bold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="truncate text-left">
                <div className="font-display font-bold !text-white text-xs truncate leading-tight">
                  {user.name}
                </div>
                <div className="!text-white/45 text-[10px] truncate leading-tight font-semibold mt-0.5">
                  {user.email}
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg !text-white/50 hover:!text-white hover:bg-white/10 transition-colors cursor-pointer border-none bg-transparent"
            >
              <IconLogout size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#052617]/40 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={onCloseMobile}
        />
      )}
    </>
  );
}
