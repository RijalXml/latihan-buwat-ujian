import React from 'react';
import { RotateCcw, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { GlassSettings } from '../types/quiz';
import { DEFAULT_GLASS_SETTINGS } from '../utils/glassSettings';

interface GlassSettingsModalProps {
  isOpen: boolean;
  settings: GlassSettings;
  onChange: (next: GlassSettings) => void;
  onClose: () => void;
}

const PRESETS: { id: string; label: string; values: GlassSettings }[] = [
  {
    id: 'off',
    label: 'Solid Gelap',
    values: {
      enabled: false,
      blurPx: 0,
      opacity: 100,
      borderStrength: 8,
      ambientGlow: false,
    },
  },
  {
    id: 'subtle',
    label: 'Glass Halus',
    values: {
      enabled: true,
      blurPx: 12,
      opacity: 76,
      borderStrength: 12,
      ambientGlow: true,
    },
  },
  {
    id: 'deep',
    label: 'Glass Tebal',
    values: {
      enabled: true,
      blurPx: 24,
      opacity: 58,
      borderStrength: 20,
      ambientGlow: true,
    },
  },
];

export const GlassSettingsModal: React.FC<GlassSettingsModalProps> = ({
  isOpen,
  settings,
  onChange,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glass-settings-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="saas-card-elevated w-full sm:max-w-md max-h-[90dvh] flex flex-col overflow-hidden rounded-b-none rounded-t-3xl sm:rounded-3xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <SlidersHorizontal className="w-4.5 h-4.5 shrink-0" style={{ color: '#8197ff' }} aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="glass-settings-title"
                className="font-display text-base sm:text-lg font-bold text-white truncate"
              >
                Pengaturan Glassmorphism
              </h2>
              <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Atur efek kaca, intensitas blur, dan transparansi kartu
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan tampilan"
            className="saas-btn saas-btn-ghost p-2 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Quick Presets */}
          <div className="space-y-2">
            <span className="block text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-dim)' }}>
              Preset Cepat
            </span>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((preset) => {
                const isMatch =
                  settings.enabled === preset.values.enabled &&
                  settings.blurPx === preset.values.blurPx &&
                  settings.opacity === preset.values.opacity;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChange(preset.values)}
                    className={`saas-btn px-2.5 py-2 text-xs font-semibold ${
                      isMatch ? 'saas-btn-primary' : 'saas-btn-ghost'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main On/Off Toggle */}
          <div className="saas-card p-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white">Efek Glassmorphism</p>
              <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                {settings.enabled ? 'Aktif (transparan + backdrop blur)' : 'Nonaktif (solid charcoal)'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.enabled}
              onClick={() => onChange({ ...settings, enabled: !settings.enabled })}
              className={`saas-btn px-3.5 py-1.5 text-xs font-semibold min-w-[68px] ${
                settings.enabled ? 'saas-btn-primary' : 'saas-btn-ghost'
              }`}
            >
              {settings.enabled ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Sliders */}
          <div className={`space-y-4 transition-opacity ${settings.enabled ? 'opacity-100' : 'opacity-45 pointer-events-none'}`}>
            {/* Blur Intensity */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="glass-blur-slider" className="font-semibold text-white">
                  Intensitas Blur
                </label>
                <span className="font-mono-num font-semibold" style={{ color: '#8197ff' }}>
                  {settings.blurPx}px
                </span>
              </div>
              <input
                id="glass-blur-slider"
                type="range"
                min={0}
                max={28}
                step={1}
                disabled={!settings.enabled}
                value={settings.blurPx}
                onChange={(e) => onChange({ ...settings, blurPx: Number(e.target.value) })}
                className="w-full accent-[#4f6ef7] cursor-pointer"
              />
            </div>

            {/* Opacity / Transparency */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="glass-opacity-slider" className="font-semibold text-white">
                  Kepekatan Kartu (Opacity)
                </label>
                <span className="font-mono-num font-semibold" style={{ color: '#8197ff' }}>
                  {settings.opacity}%
                </span>
              </div>
              <input
                id="glass-opacity-slider"
                type="range"
                min={45}
                max={95}
                step={1}
                disabled={!settings.enabled}
                value={settings.opacity}
                onChange={(e) => onChange({ ...settings, opacity: Number(e.target.value) })}
                className="w-full accent-[#4f6ef7] cursor-pointer"
              />
            </div>

            {/* Border Strength */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="glass-border-slider" className="font-semibold text-white">
                  Ketegasan Border Kaca
                </label>
                <span className="font-mono-num font-semibold" style={{ color: '#8197ff' }}>
                  {settings.borderStrength}%
                </span>
              </div>
              <input
                id="glass-border-slider"
                type="range"
                min={4}
                max={30}
                step={1}
                disabled={!settings.enabled}
                value={settings.borderStrength}
                onChange={(e) => onChange({ ...settings, borderStrength: Number(e.target.value) })}
                className="w-full accent-[#4f6ef7] cursor-pointer"
              />
            </div>
          </div>

          {/* Ambient Background Glow Toggle */}
          <div className="saas-card p-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white">Cahaya Latar Ambient</p>
              <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Gradien halus di belakang kartu agar efek blur terlihat hidup
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.ambientGlow}
              onClick={() => onChange({ ...settings, ambientGlow: !settings.ambientGlow })}
              className={`saas-btn px-3.5 py-1.5 text-xs font-semibold min-w-[68px] ${
                settings.ambientGlow ? 'saas-btn-primary' : 'saas-btn-ghost'
              }`}
            >
              {settings.ambientGlow ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Live Preview Strip */}
          <div className="relative rounded-2xl overflow-hidden p-4 border border-white/10 bg-[#1b1e25]">
            <div
              aria-hidden="true"
              className="absolute -top-6 -left-6 w-28 h-28 rounded-full blur-xl opacity-60"
              style={{ backgroundColor: '#4f6ef7' }}
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full blur-xl opacity-45"
              style={{ backgroundColor: '#10b981' }}
            />
            <div className="relative saas-card p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 shrink-0" style={{ color: '#8197ff' }} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Pratinjau Kartu</p>
                  <p className="text-[11px] font-mono-num" style={{ color: 'var(--ink-muted)' }}>
                    {settings.enabled
                      ? `Blur ${settings.blurPx}px · Opacity ${settings.opacity}%`
                      : 'Solid Mode · Blur 0px'}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold" style={{ color: 'var(--ok-ink)' }}>
                Aktif
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChange(DEFAULT_GLASS_SETTINGS)}
            className="saas-btn saas-btn-ghost px-3 py-2 text-xs font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Default</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="saas-btn saas-btn-primary px-4 py-2 text-xs font-semibold"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
