import { useState, useEffect } from 'react';

const THEME_STORAGE_KEY = 'editorial_theme_v2';

export function useTheme() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      if (localStorage.getItem('theme') !== null) {
        localStorage.removeItem('theme');
      }
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false; // Editorial Light as default
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  return { darkMode, setDarkMode, toggleTheme: () => setDarkMode((prev) => !prev) };
}
