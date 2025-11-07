import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Type } from 'lucide-react';
import { Button } from './button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';

const Navbar = ({ logo, brandName, className = '' }) => {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'system';
    } catch (_) {
      return 'system';
    }
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return (localStorage.getItem('theme') || 'system') === 'dark' ||
      ((localStorage.getItem('theme') || 'system') === 'system' && prefersDark);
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

  useEffect(() => {
    try {
      localStorage.setItem('theme', theme);
      const media = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
      const prefersDark = media ? media.matches : false;
      const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', isDark);
      setIsDarkMode(isDark);
    } catch (_) {}
  }, [theme]);

  return (
    <nav className={`bg-background shadow-sm ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {logo && (
              <div className="relative h-8 w-auto">
                <img
                  className="h-full w-auto transition-[filter] duration-200"
                  style={{ filter: isDarkMode ? 'invert(1)' : 'none' }}
                  src={logo}
                  alt={brandName || 'Logo'}
                />
              </div>
            )}
            {brandName && (
              <span className="sr-only">{brandName}</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Select value={theme} onValueChange={setTheme}>
              <SelectTrigger className="w-[140px]">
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
              className="rounded-full"
              aria-label={`Taille de texte: ${textSize}`}
            >
              <Type className="h-5 w-5" />
              <span className="sr-only">Changer la taille du texte</span>
            </Button>
          </div>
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
