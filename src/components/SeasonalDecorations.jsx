import React, { useMemo } from 'react';
import { getThemeById } from '../config/themes';

// Deterministic pseudo-random helper so particle layout stays stable across renders
function seededValue(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function SeasonalBanner({ settings, compact = false }) {
  if (!settings?.show_theme_banner) return null;
  const theme = getThemeById(settings?.active_theme);
  const text = (settings?.theme_banner_text || '').trim() || theme.bannerGreeting;
  if (!text || theme.id === 'default') return null;

  return (
    <div
      className={`${theme.bannerClass} text-center font-sans px-3 ${
        compact ? 'py-1 text-[10px]' : 'py-1.5 text-[11px] sm:text-xs'
      } font-semibold tracking-wide relative z-50`}
    >
      <div className="max-w-7xl mx-auto truncate sm:whitespace-normal">{text}</div>
    </div>
  );
}

export default function SeasonalDecorations({ settings, particleCount = 18 }) {
  const theme = getThemeById(settings?.active_theme);
  const showEffects = Boolean(settings?.show_theme_effects && theme.effect !== 'none');

  const particles = useMemo(() => {
    if (!showEffects || !theme.particles.length) return [];
    return Array.from({ length: particleCount }).map((_, i) => {
      const left = seededValue(i + 1) * 100;
      const duration = 9 + seededValue(i + 17) * 10;
      const delay = -(seededValue(i + 31) * duration);
      const size = 10 + Math.floor(seededValue(i + 47) * 12);
      const drift = (seededValue(i + 61) - 0.5) * 90;
      const opacity = 0.35 + seededValue(i + 73) * 0.45;
      const glyph = theme.particles[i % theme.particles.length];
      const color = theme.particleColors[i % theme.particleColors.length];
      return {
        id: i,
        left: `${left.toFixed(2)}%`,
        duration: `${duration.toFixed(2)}s`,
        delay: `${delay.toFixed(2)}s`,
        size: `${size}px`,
        drift: `${drift.toFixed(0)}px`,
        opacity: opacity.toFixed(2),
        glyph,
        color,
      };
    });
  }, [showEffects, theme, particleCount]);

  if (theme.id === 'default') return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[35]"
      aria-hidden="true"
    >
      {/* Subtle Ambient Corner Glows */}
      {theme.glowLeft && (
        <div
          className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[110px]"
          style={{ background: theme.glowLeft }}
        ></div>
      )}
      {theme.glowRight && (
        <div
          className="absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[110px]"
          style={{ background: theme.glowRight }}
        ></div>
      )}

      {/* Subtle Fairy Lights Garland across very top edge */}
      {showEffects && theme.lightColors && (
        <div className="fixed top-0 left-0 right-0 flex items-start justify-around px-1 z-[60] pointer-events-none">
          {Array.from({ length: 20 }).map((_, idx) => {
            const color = theme.lightColors[idx % theme.lightColors.length];
            const delay = `${((idx % 5) * 0.35).toFixed(2)}s`;
            const dur = `${(1.8 + (idx % 3) * 0.5).toFixed(2)}s`;
            return (
              <span
                key={idx}
                className={`seasonal-bulb rounded-full ${idx % 2 === 1 ? 'hidden sm:inline-block' : 'inline-block'}`}
                style={{
                  width: '7px',
                  height: '7px',
                  backgroundColor: color,
                  boxShadow: `0 0 8px 2px ${color}`,
                  animationDuration: dur,
                  animationDelay: delay,
                  marginTop: idx % 2 === 0 ? '2px' : '5px',
                }}
              ></span>
            );
          })}
        </div>
      )}

      {/* Ambient Floating / Falling Particles */}
      {showEffects &&
        particles.map((p) => (
          <span
            key={p.id}
            className="seasonal-particle"
            style={{
              left: p.left,
              fontSize: p.size,
              color: p.color,
              animationDuration: p.duration,
              animationDelay: p.delay,
              '--p-drift': p.drift,
              '--p-opacity': p.opacity,
              textShadow:
                theme.effect === 'diwali-lights' || theme.effect === 'snow-sparkle'
                  ? `0 0 6px ${p.color}`
                  : 'none',
            }}
          >
            {p.glyph}
          </span>
        ))}
    </div>
  );
}
