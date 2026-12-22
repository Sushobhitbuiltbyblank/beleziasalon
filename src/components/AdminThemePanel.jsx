import React, { useState, useEffect, useCallback } from 'react';
import { Palette, Check, Sparkles, Save, Eye } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SEASONAL_THEME_LIST, DEFAULT_SITE_SETTINGS, getThemeById } from '../config/themes';
import { SeasonalBanner } from './SeasonalDecorations';

export default function AdminThemePanel({ showToast, onSettingsUpdated }) {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [bannerDraft, setBannerDraft] = useState('');
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 'default')
      .maybeSingle();

    if (!error && data) {
      setSettings(data);
      setBannerDraft(data.theme_banner_text || '');
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const persist = async (patch, successMessage) => {
    if (!supabase) return;
    setSaving(true);
    try {
      const next = {
        id: 'default',
        active_theme: settings.active_theme,
        show_theme_effects: settings.show_theme_effects,
        show_theme_banner: settings.show_theme_banner,
        theme_banner_text: settings.theme_banner_text || '',
        ...patch,
      };
      const { data, error } = await supabase
        .from('site_settings')
        .upsert(next, { onConflict: 'id' })
        .select()
        .single();
      if (error) throw error;
      setSettings(data);
      setBannerDraft(data.theme_banner_text || '');
      showToast(successMessage);
      if (onSettingsUpdated) onSettingsUpdated();
    } catch (err) {
      showToast(err.message || 'Could not update theme settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const activeTheme = getThemeById(settings.active_theme);

  return (
    <div className="space-y-6">
      {/* Live Preview Header */}
      <div className="rounded-2xl bg-dark-900 border border-gold-500/35 overflow-hidden">
        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center">
              <Palette className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-white">
                Active Website Theme: {activeTheme.emoji} {activeTheme.name}
              </h2>
              <p className="text-xs text-neutral-400">
                Switch between Christmas & New Year, Winter, Holi, Summer, Diwali, Festive, or Classic Gold in 1 click.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() =>
                persist(
                  { show_theme_effects: !settings.show_theme_effects },
                  `Seasonal effects turned ${!settings.show_theme_effects ? 'ON' : 'OFF'}`
                )
              }
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                settings.show_theme_effects
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  : 'bg-dark-950 border-neutral-700 text-neutral-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Effects: {settings.show_theme_effects ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() =>
                persist(
                  { show_theme_banner: !settings.show_theme_banner },
                  `Festive banner turned ${!settings.show_theme_banner ? 'ON' : 'OFF'}`
                )
              }
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                settings.show_theme_banner
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  : 'bg-dark-950 border-neutral-700 text-neutral-400'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Greeting Banner: {settings.show_theme_banner ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>

        {/* Mini Greeting Preview */}
        {settings.show_theme_banner && activeTheme.id !== 'default' && (
          <SeasonalBanner
            settings={{ ...settings, theme_banner_text: bannerDraft }}
          />
        )}
      </div>

      {/* Custom Greeting Text Override */}
      <div className="rounded-2xl bg-dark-900 border border-neutral-800 p-5 space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-gold-400">
          Custom Festive Greeting Text (Optional)
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={bannerDraft}
            onChange={(e) => setBannerDraft(e.target.value)}
            placeholder={activeTheme.bannerGreeting || 'Leave blank to use default theme greeting'}
            className="flex-1 bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white outline-none"
          />
          <button
            type="button"
            disabled={saving}
            onClick={() =>
              persist(
                { theme_banner_text: bannerDraft.trim() },
                'Festive greeting updated!'
              )
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm cursor-pointer shrink-0 disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>Save Greeting</span>
          </button>
        </div>
        <p className="text-[11px] text-neutral-500">
          Leave empty to automatically display the selected theme&apos;s built-in greeting message.
        </p>
      </div>

      {/* Theme Preset Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SEASONAL_THEME_LIST.map((theme) => {
          const isActive = settings.active_theme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              disabled={saving}
              onClick={() =>
                persist(
                  { active_theme: theme.id },
                  `Switched live website theme to ${theme.name}!`
                )
              }
              className={`text-left rounded-2xl p-5 border-2 transition-all flex flex-col justify-between gap-4 cursor-pointer disabled:opacity-60 ${
                isActive
                  ? 'bg-dark-850 border-gold-400 shadow-lg shadow-gold-500/15'
                  : 'bg-dark-900 border-neutral-800 hover:border-gold-500/45'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl leading-none">{theme.emoji}</span>
                    <div>
                      <h3 className="font-serif font-bold text-base text-white">
                        {theme.name}
                      </h3>
                      <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">
                        {theme.badge}
                      </span>
                    </div>
                  </div>
                  {isActive && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-metallic text-dark-950 text-[10px] font-black uppercase">
                      <Check className="w-3 h-3" />
                      Active
                    </span>
                  )}
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  {theme.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-800">
                <div className="flex items-center gap-1.5">
                  {theme.swatches.map((hex, i) => (
                    <span
                      key={i}
                      className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: hex }}
                    ></span>
                  ))}
                </div>
                <span
                  className={`text-xs font-bold ${
                    isActive ? 'text-gold-300' : 'text-neutral-400'
                  }`}
                >
                  {isActive ? 'Live on Site' : 'Activate →'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
