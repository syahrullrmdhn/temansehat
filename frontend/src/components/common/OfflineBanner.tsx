import React, { useState, useEffect } from 'react';
import { IconWifiOff } from '@tabler/icons-react';

export default function OfflineBanner() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] bg-yellow-500 text-zinc-950 text-center py-2.5 px-4 font-sans font-bold text-xs flex items-center justify-center gap-2 shadow-md animate-in slide-in-from-top duration-300" role="alert" aria-live="assertive">
      <IconWifiOff size={16} stroke={2.5} />
      <span>Koneksi internet terputus. Menggunakan data luring (offline).</span>
    </div>
  );
}
