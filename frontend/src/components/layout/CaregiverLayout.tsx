import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useModeContext } from '../../hooks/useModeContext';
import { elderlyApi } from '../../services/api';
import type { ElderlyProfile } from '../../types';

export default function CaregiverLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profiles, setProfiles] = useState<ElderlyProfile[]>([]);
  const { selectedProfileId, setSelectedProfile } = useModeContext();

  useEffect(() => {
    elderlyApi
      .getProfiles()
      .then((p) => {
        const list = Array.isArray(p) ? p : [];
        setProfiles(list);
        if (!selectedProfileId && list.length > 0) {
          setSelectedProfile(list[0].id);
        }
      })
      .catch(() => {});
  }, []);

  const toggleSidebar = () => {
    if (window.innerWidth < 992) {
      setMobileOpen(!mobileOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  return (
    <div className="min-h-screen bg-ts-peach text-ts-dark flex flex-col font-sans">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className={`flex flex-col flex-1 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      }`}>
        <Topbar
          onToggleSidebar={toggleSidebar}
          profiles={profiles}
          selectedProfileId={selectedProfileId}
          onProfileChange={setSelectedProfile}
        />

        <main className="flex-1 p-6 md:p-8" id="main-content" role="main">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
