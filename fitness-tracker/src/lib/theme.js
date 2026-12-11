// Appearance settings: which design style (theme) and light or dark (mode).
//
// The choice is saved on this device and applied by putting two attributes on
// <html>: data-theme and data-mode. The colours themselves live in
// src/themes/material.css. "classic" is the original dark teal look, kept so
// you can swap back at any time.
//
// index.html runs a tiny copy of applyAppearance() before the app loads so the
// page never flashes the wrong colours; keep the two in step.

export const THEMES = [
  { id: 'material', label: 'Material' },
  { id: 'classic', label: 'Classic' },
];

export const MODES = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

const THEME_KEY = 'fittrack_theme';
const MODE_KEY = 'fittrack_mode';

// Background colour of each look, for the phone's status bar.
const BACKGROUNDS = {
  classic: '#09090b',
  'material-light': '#f4eff8',
  'material-dark': '#141218',
};

export function getAppearance() {
  let theme = 'material';
  let mode = 'dark';
  try {
    if (localStorage.getItem(THEME_KEY) === 'classic') theme = 'classic';
    if (localStorage.getItem(MODE_KEY) === 'light') mode = 'light';
  } catch { /* storage blocked: use defaults */ }
  return { theme, mode };
}

export function applyAppearance({ theme, mode }) {
  const root = document.documentElement;
  if (theme === 'classic') {
    root.removeAttribute('data-theme');
    root.removeAttribute('data-mode');
  } else {
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-mode', mode);
  }
  const bg = BACKGROUNDS[theme === 'classic' ? 'classic' : `${theme}-${mode}`];
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', bg));
}

export function saveAppearance(next) {
  try {
    localStorage.setItem(THEME_KEY, next.theme);
    localStorage.setItem(MODE_KEY, next.mode);
  } catch { /* ignore */ }
  applyAppearance(next);
}
