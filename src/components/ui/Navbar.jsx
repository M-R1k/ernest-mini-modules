import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Button from './Button';
import { Type } from 'lucide-react';

const Navbar = ({ logo, brandName, className = '' }) => {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'system';
    } catch (_) {
      return 'system';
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

  useEffect(() => {
    try {
      localStorage.setItem('theme', theme);
      const media = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
      const prefersDark = media ? media.matches : false;
      const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', isDark);
    } catch (_) {}
  }, [theme]);

  return (
    <nav className={`bg-background shadow-sm ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {logo && (
              <div className="flex-shrink-0 flex items-center">
                <img className="h-8 w-auto" src={logo} alt={brandName || 'Logo'} />
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3">
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="px-3 py-2 rounded-md text-sm font-medium bg-accent text-foreground/80 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Theme"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
            <Button
              variant="outline"
              size="sm"
              onClick={handleTextSizeChange}
              className="rounded-full shadow-lg bg-card hover:bg-accent"
              aria-label={`Taille de texte: ${textSize}`}
              title="Changer la taille du texte"
            >
              <Type className="w-5 h-5" />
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
