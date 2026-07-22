import { useContext } from 'react';
import { ModeContext } from '../context/ModeContext';

export function useModeContext() {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useModeContext must be used within a ModeProvider');
  }
  return context;
}
