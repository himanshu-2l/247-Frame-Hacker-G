import React from 'react';
import { THEMES } from '../lib/themeConfig';
import type { ThemeId } from '../types';

interface ThemeSelectorProps {
  activeThemeId: ThemeId;
  onThemeSelect: (id: ThemeId) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ activeThemeId, onThemeSelect }) => {
  const themeKeys = Object.keys(THEMES) as ThemeId[];

  return (
    <div className="w-full">
      <p className="text-[10px] font-mono font-black tracking-[0.2em] uppercase text-[#EDD723]/70 mb-3">
        ✦ Choose Theme Vibe (5 Selectable Styles)
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {themeKeys.map((key) => {
          const theme = THEMES[key];
          const isActive = activeThemeId === key;

          return (
            <button
              key={key}
              type="button"
              onClick={() => onThemeSelect(key)}
              className={`relative flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-sm border-2 transition-all duration-200 cursor-pointer group ${
                isActive
                  ? 'border-[#EDD723] bg-[#EDD723]/10 shadow-[0_0_20px_rgba(237,215,35,0.2)]'
                  : 'border-white/10 bg-[#0a2d1a]/60 hover:border-[#EDD723]/50'
              }`}
            >
              {/* Color swatch row */}
              <div className="flex items-center gap-1">
                <span className="w-3.5 h-3.5 rounded-sm shadow-sm border border-black/20" style={{ backgroundColor: theme.colors.primary }} />
                <span className="w-3.5 h-3.5 rounded-sm shadow-sm border border-black/20" style={{ backgroundColor: theme.colors.accent }} />
                <span className="w-3.5 h-3.5 rounded-sm shadow-sm border border-black/20" style={{ backgroundColor: theme.colors.secondary }} />
              </div>

              <span className={`text-[10px] font-mono font-black uppercase tracking-widest leading-tight text-center ${isActive ? 'text-[#EDD723]' : 'text-white/60 group-hover:text-white/90'}`}>
                {theme.name}
              </span>

              {isActive && (
                <div className="absolute -top-px -right-px w-4 h-4 bg-[#EDD723] flex items-center justify-center">
                  <span className="text-[#0d3d26] text-[8px] font-black">✓</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
