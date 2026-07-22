import React, { createContext, useState, useCallback } from 'react';

interface ModeContextType {
  selectedProfileId: string | null;
  setSelectedProfile: (id: string | null) => void;
}

export const ModeContext = createContext<ModeContextType>({
  selectedProfileId: null,
  setSelectedProfile: () => {},
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(() => {
    return localStorage.getItem('temansehat-profile');
  });

  const setSelectedProfile = useCallback((id: string | null) => {
    setSelectedProfileId(id);
    if (id) {
      localStorage.setItem('temansehat-profile', id);
    } else {
      localStorage.removeItem('temansehat-profile');
    }
  }, []);

  return (
    <ModeContext.Provider value={{ selectedProfileId, setSelectedProfile }}>
      {children}
    </ModeContext.Provider>
  );
}
