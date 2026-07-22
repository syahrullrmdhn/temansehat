import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { IconMenu2, IconBell, IconLogout, IconChevronDown, IconClock, IconPill } from '@tabler/icons-react';
import type { ElderlyProfile, MissedNotification } from '../../types';
import { notificationApi } from '../../services/api';

interface TopbarProps {
  onToggleSidebar: () => void;
  profiles: ElderlyProfile[];
  selectedProfileId: string | null;
  onProfileChange: (id: string) => void;
}

export default function Topbar({
  onToggleSidebar,
  profiles,
  selectedProfileId,
  onProfileChange,
}: TopbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [missedItems, setMissedItems] = useState<MissedNotification[]>([]);

  useEffect(() => {
    if (!selectedProfileId) {
      setMissedItems([]);
      return;
    }
    notificationApi
      .getMissed(selectedProfileId)
      .then((data) => setMissedItems(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [selectedProfileId]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const missedCount = missedItems.length;

  return (
    <nav
      className="sticky top-0 right-0 left-0 z-10 flex items-center justify-between px-6 h-16 border-b border-slate-200/85 bg-ts-peach/90 backdrop-blur-md"
      role="navigation"
      aria-label="Navigasi atas"
    >
      <div className="flex items-center gap-4">
        <button
          className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-50 transition-colors focus:ring-2 focus:ring-ts-primary"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <IconMenu2 size={20} stroke={2} />
        </button>

        <div className="flex items-center">
          <select
            className="bg-slate-50 border border-slate-200 text-slate-800 font-display text-sm font-semibold rounded-xl px-4 py-1.5 focus:border-ts-primary focus:ring-1 focus:ring-ts-primary cursor-pointer hover:bg-slate-100/80 transition-all duration-200 outline-none"
            value={selectedProfileId || ''}
            onChange={(e) => onProfileChange(e.target.value)}
            aria-label="Pilih profil lansia"
          >
            <option value="" className="bg-white text-slate-400">Pilih Profil Lansia</option>
            {(profiles ?? []).map((p) => (
              <option key={p.id} value={p.id} className="bg-white text-slate-850">
                {p.displayName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-5">
        {/* Notification Bell */}
        <div className="relative">
          <button
            className="relative p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors focus:ring-2 focus:ring-ts-primary cursor-pointer"
            aria-label={`Notifikasi${missedCount > 0 ? `, ${missedCount} obat terlewat` : ''}`}
            aria-expanded={notifOpen}
            onClick={() => {
              setNotifOpen(!notifOpen);
              setUserDropdownOpen(false);
            }}
          >
            <IconBell size={20} stroke={2} />
            {missedCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] text-white font-extrabold items-center justify-center">
                  {missedCount}
                </span>
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-20 cursor-default"
                onClick={() => setNotifOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-xl z-30 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-slate-900 text-sm">Notifikasi</h4>
                    {missedCount > 0 && (
                      <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                        {missedCount} terlewat
                      </span>
                    )}
                  </div>
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {missedCount === 0 ? (
                    <div className="px-4 py-8 text-center">
                      <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 flex items-center justify-center mx-auto mb-2">
                        <IconPill size={18} />
                      </div>
                      <p className="text-sm font-semibold text-slate-500">Semua obat sudah diminum</p>
                      <p className="text-xs text-slate-400 mt-0.5">Tidak ada obat yang terlewat hari ini.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {missedItems.map((item, idx) => (
                        <div key={idx} className="px-4 py-3 hover:bg-red-50/50 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-50 border border-red-200 text-red-500 flex items-center justify-center mt-0.5">
                              <IconPill size={14} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-slate-900 truncate">
                                {item.medicationName}
                              </p>
                              <p className="text-xs text-slate-500 font-medium mt-0.5">
                                {item.dosage}
                              </p>
                              <div className="flex items-center gap-1 mt-1">
                                <IconClock size={11} className="text-red-400" />
                                <span className="text-[11px] font-bold text-red-600">
                                  Jadwal {item.timeOfDay} &middot; Terlewat
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/80">
                  <button
                    className="w-full text-center text-xs font-bold text-ts-primary hover:text-ts-primary-hover transition-colors cursor-pointer"
                    onClick={() => {
                      setNotifOpen(false);
                      navigate('/caregiver/history');
                    }}
                  >
                    Lihat Semua Riwayat
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Menu */}
        <div className="relative">
          <button
            className="flex items-center gap-2.5 text-slate-700 hover:text-slate-900 transition-colors py-1.5 px-2.5 rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-ts-primary cursor-pointer"
            onClick={() => {
              setUserDropdownOpen(!userDropdownOpen);
              setNotifOpen(false);
            }}
            aria-expanded={userDropdownOpen}
            aria-label="Menu pengguna"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-ts-primary text-white font-bold text-sm shadow-sm">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="hidden md:inline font-display text-sm font-semibold">{user?.name}</span>
            <IconChevronDown size={14} className="text-slate-400" />
          </button>
          
          {userDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-20 cursor-default"
                onClick={() => setUserDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-1.5 shadow-xl z-30">
                <div className="px-3 py-2 border-b border-slate-100 mb-1">
                  <div className="font-display font-semibold text-slate-800 text-sm">{user?.name}</div>
                  <div className="text-slate-400 text-xs truncate">{user?.email}</div>
                </div>
                <button
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors text-left cursor-pointer"
                  onClick={handleLogout}
                >
                  <IconLogout size={16} />
                  Keluar
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
