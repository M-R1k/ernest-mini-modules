import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useNavbar } from '@/contexts/NavbarContext';
import Button from './Button';
import { Type } from 'lucide-react';

const Navbar = ({ 
  logo = '/logo-ernest-DUuBZcWT.png', 
  brandName, 
  className = ''
}) => {
  const { hideLogo, hideControls } = useNavbar();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'system';
    } catch (_) {
      return 'system';
    }
  });

  // Track system dark mode preference to support "system" theme and react to changes
  const [prefersDark, setPrefersDark] = useState(() => {
    try {
      return (
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    } catch (_) {
      return false;
    }
  });

  // Initialiser la taille du texte depuis le localStorage ou utiliser 'normal' par défaut
  const [textSize, setTextSize] = useState(() => {
    try {
      return localStorage.getItem('textSize') || 'normal';
    } catch (_) {
      return 'normal';
    }
  });

  // Appliquer la taille du texte au chargement
  useEffect(() => {
    document.body.classList.remove('text-mode-normal', 'text-mode-large', 'text-mode-xl');
    document.body.classList.add(`text-mode-${textSize}`);
  }, []);

  const handleTextSizeChange = () => {
    const sizes = ['normal', 'large', 'xl'];
    const currentIndex = sizes.indexOf(textSize);
    const nextSize = sizes[(currentIndex + 1) % sizes.length];
    
    // Mettre à jour le state
    setTextSize(nextSize);
    
    // Mettre à jour le localStorage
    try {
      localStorage.setItem('textSize', nextSize);
    } catch (_) {}
    
    // Mettre à jour les classes
    document.body.classList.remove('text-mode-normal', 'text-mode-large', 'text-mode-xl');
    document.body.classList.add(`text-mode-${nextSize}`);
    
    // Forcer le recalcul du style pour s'assurer que les changements sont appliqués
    document.body.style.display = 'none';
    document.body.offsetHeight; // Force un reflow
    document.body.style.display = '';
  };

  // Listen for system theme changes
  useEffect(() => {
    try {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = (e) => setPrefersDark(e.matches);
      if (media.addEventListener) {
        media.addEventListener('change', listener);
      } else {
        media.addListener(listener);
      }
      return () => {
        if (media.removeEventListener) {
          media.removeEventListener('change', listener);
        } else {
          media.removeListener(listener);
        }
      };
    } catch (_) {}
  }, []);

  // Apply theme and persist selection
  useEffect(() => {
    try {
      localStorage.setItem('theme', theme);
      const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', isDark);
    } catch (_) {}
  }, [theme, prefersDark]);

  const isDarkMode = theme === 'dark' || (theme === 'system' && prefersDark);
  const logoSrc = isDarkMode ? '/logo-ernest-DUuBZcWTinvert.png' : (logo || '/logo-ernest-DUuBZcWT.png');

  return (
    <nav className={`bg-background/80 backdrop-blur-sm border-b border-border ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2">
          {/* Partie gauche avec logo (optionnel) et titre du module */}
          <div className="flex items-center space-x-4">
            {!hideLogo && logo && (
              <div className="flex-shrink-0">
                <img className="h-10 w-auto" src={logoSrc} alt={brandName || 'Logo'} />
              </div>
            )}
            <div className={`${hideLogo ? 'flex-1' : 'flex-1 min-w-0'}`}>
              <div id="chat-interface-header" className="h-full flex items-center" />
            </div>
          </div>

          {/* Partie droite avec contrôles */}
          {!hideControls && (
            <div className="flex items-center space-x-2">
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="px-3 py-1.5 rounded-md text-sm font-medium bg-accent text-foreground/80 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary h-9 w-[120px]"
                aria-label="Theme"
              >
                <option value="system">Système</option>
                <option value="light">Clair</option>
                <option value="dark">Sombre</option>
              </select>
              <Button
                variant="outline"
                size="sm"
                onClick={handleTextSizeChange}
                className="h-9 w-9 p-0 rounded-full flex items-center justify-center shadow-lg bg-card hover:bg-accent"
                aria-label={`Taille de texte: ${textSize}`}
                title="Changer la taille du texte"
              >
                <Type className="w-4 h-4" />
                <span className="sr-only">Changer la taille du texte</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  logo: PropTypes.string,
  brandName: PropTypes.string,
  className: PropTypes.string,
};

export default Navbar;
