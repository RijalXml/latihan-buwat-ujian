import { GlassSettings } from '../types/quiz';

export const GLASS_STORAGE_KEY = 'asas7_glass_settings_v1';

export const DEFAULT_GLASS_SETTINGS: GlassSettings = {
  enabled: true,
  blurPx: 14,
  opacity: 72,
  borderStrength: 12,
  ambientGlow: true,
};

export function loadGlassSettings(): GlassSettings {
  try {
    const raw = localStorage.getItem(GLASS_STORAGE_KEY);
    if (!raw) return DEFAULT_GLASS_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : DEFAULT_GLASS_SETTINGS.enabled,
      blurPx:
        typeof parsed.blurPx === 'number'
          ? Math.max(0, Math.min(28, parsed.blurPx))
          : DEFAULT_GLASS_SETTINGS.blurPx,
      opacity:
        typeof parsed.opacity === 'number'
          ? Math.max(45, Math.min(95, parsed.opacity))
          : DEFAULT_GLASS_SETTINGS.opacity,
      borderStrength:
        typeof parsed.borderStrength === 'number'
          ? Math.max(4, Math.min(30, parsed.borderStrength))
          : DEFAULT_GLASS_SETTINGS.borderStrength,
      ambientGlow:
        typeof parsed.ambientGlow === 'boolean'
          ? parsed.ambientGlow
          : DEFAULT_GLASS_SETTINGS.ambientGlow,
    };
  } catch {
    return DEFAULT_GLASS_SETTINGS;
  }
}

export function saveGlassSettings(settings: GlassSettings): void {
  try {
    localStorage.setItem(GLASS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage error
  }
}

export function applyGlassSettingsToRoot(settings: GlassSettings): void {
  const root = document.documentElement;
  root.setAttribute('data-glass', settings.enabled ? 'on' : 'off');
  root.setAttribute('data-ambient', settings.ambientGlow ? 'on' : 'off');

  if (settings.enabled) {
    const cardAlpha = Number((settings.opacity / 100).toFixed(2));
    const hoverAlpha = Number(Math.min(0.98, (settings.opacity + 6) / 100).toFixed(2));
    const elevatedAlpha = Number(Math.min(0.98, (settings.opacity + 10) / 100).toFixed(2));
    const sidebarAlpha = Number(Math.min(0.96, (settings.opacity + 14) / 100).toFixed(2));
    const headerAlpha = Number(Math.min(0.95, (settings.opacity + 10) / 100).toFixed(2));
    const borderAlpha = Number((settings.borderStrength / 100).toFixed(2));
    const borderHoverAlpha = Number(Math.min(0.45, (settings.borderStrength + 10) / 100).toFixed(2));

    root.style.setProperty('--glass-blur', `${settings.blurPx}px`);
    root.style.setProperty('--card-surface', `rgba(21, 21, 21, ${cardAlpha})`);
    root.style.setProperty('--card-surface-hover', `rgba(29, 29, 29, ${hoverAlpha})`);
    root.style.setProperty('--card-surface-elevated', `rgba(24, 24, 24, ${elevatedAlpha})`);
    root.style.setProperty('--sidebar-surface', `rgba(13, 13, 13, ${sidebarAlpha})`);
    root.style.setProperty('--header-surface', `rgba(10, 10, 10, ${headerAlpha})`);
    root.style.setProperty('--border-subtle', `rgba(255, 255, 255, ${borderAlpha})`);
    root.style.setProperty('--border-hover', `rgba(255, 255, 255, ${borderHoverAlpha})`);
  } else {
    root.style.setProperty('--glass-blur', '0px');
    root.style.setProperty('--card-surface', '#151515');
    root.style.setProperty('--card-surface-hover', '#1b1b1b');
    root.style.setProperty('--card-surface-elevated', '#181818');
    root.style.setProperty('--sidebar-surface', '#0d0d0d');
    root.style.setProperty('--header-surface', 'rgba(10, 10, 10, 0.96)');
    root.style.setProperty('--border-subtle', 'rgba(255, 255, 255, 0.08)');
    root.style.setProperty('--border-hover', 'rgba(255, 255, 255, 0.18)');
  }
}
