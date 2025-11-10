import React, { createContext, useContext, useState, ReactNode } from 'react';

interface NavbarContextType {
  hideLogo: boolean;
  setHideLogo: (hide: boolean) => void;
  hideControls: boolean;
  setHideControls: (hide: boolean) => void;
}

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export const NavbarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [hideLogo, setHideLogo] = useState(false);
  const [hideControls, setHideControls] = useState(false);

  return (
    <NavbarContext.Provider value={{ 
      hideLogo, 
      setHideLogo, 
      hideControls, 
      setHideControls 
    }}>
      {children}
    </NavbarContext.Provider>
  );
};

export const useNavbar = (): NavbarContextType => {
  const context = useContext(NavbarContext);
  if (context === undefined) {
    throw new Error('useNavbar must be used within a NavbarProvider');
  }
  return context;
};
