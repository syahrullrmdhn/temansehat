import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { ModeProvider } from './context/ModeContext';
import AppRouter from './router';
import OfflineBanner from './components/common/OfflineBanner';

export default function App() {
  return (
    <AuthProvider>
      <ModeProvider>
        <OfflineBanner />
        <AppRouter />
      </ModeProvider>
    </AuthProvider>
  );
}
