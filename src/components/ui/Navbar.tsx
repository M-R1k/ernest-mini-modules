import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Type } from 'lucide-react';
import { useNavbar } from '@/contexts/NavbarContext';
import { Button } from './button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';

interface NavbarProps {
  logo?: string;
  brandName?: string;
  className?: string;
  hideLogo?: boolean;
}

const Navbar = ({ logo = '/logo-ernest-DUuBZcWT.png', brandName, className = '' }: NavbarProps) => {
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

  const [textSize, setTextSize] = useState('normal');

  const handleTextSizeChange = () => {
    const sizes = ['normal', 'large', 'xl'];
    const currentIndex = sizes.indexOf(textSize);
    const nextSize = sizes[(currentIndex + 1) % sizes.length];
    setTextSize(nextSize);
    document.body.classList.remove('text-mode-normal', 'text-mode-large', 'text-mode-xl');
    document.body.classList.add(`text-mode-${nextSize}`);
  };

  // Listen for system theme changes
  useEffect(() => {
    try {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = (e: MediaQueryListEvent) => setPrefersDark(e.matches);
      if (media.addEventListener) {
        media.addEventListener('change', listener);
      } else {
        // Safari <14
        // @ts-ignore
        media.addListener(listener);
      }
      return () => {
        if (media.removeEventListener) {
          media.removeEventListener('change', listener);
        } else {
          // @ts-ignore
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
                <img
                  className="h-10 w-auto"
                  src={logoSrc}
                  alt={brandName || 'Logo'}
                />
              </div>
            )}
            <div className={`${hideLogo ? 'flex-1' : 'flex-1 min-w-0'}`}>
              <div id="chat-interface-header" className="h-full flex items-center" />
            </div>
          </div>

          {/* Partie droite avec contrôles */}
          {!hideControls && (
            <div className="flex items-center space-x-2">
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="w-[120px] h-9">
                  <SelectValue placeholder="Thème" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="system">Système</SelectItem>
                  <SelectItem value="light">Clair</SelectItem>
                  <SelectItem value="dark">Sombre</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={handleTextSizeChange}
                className="h-9 w-9 p-0 rounded-full flex items-center justify-center"
                aria-label={`Taille de texte: ${textSize}`}
                title="Changer la taille du texte"
              >
                <Type className="h-4 w-4" />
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
  hideLogo: PropTypes.bool,
};

export default Navbar;
