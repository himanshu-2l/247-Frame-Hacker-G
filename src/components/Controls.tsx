import React from 'react';
import type { CardFormat, ImageAdjustments, UserData } from '../types';
import { generateBuilderTitle } from '../lib/builderTitle';

interface ControlsProps {
  userData: UserData;
  onUserDataChange: (data: UserData) => void;
  format: CardFormat;
  onFormatChange: (format: CardFormat) => void;
  adjustments: ImageAdjustments;
  onAdjustmentsChange: (adj: ImageAdjustments) => void;
}

export const Controls: React.FC<ControlsProps> = ({
  userData, onUserDataChange, format, onFormatChange, adjustments, onAdjustmentsChange
}) => {
  const handleRerollTitle = () => {
    onUserDataChange({ ...userData, builderTitle: generateBuilderTitle(userData.stack) });
  };

  return (
    <div className="w-full flex flex-col gap-5">

      {/* Format switcher — notice-card style like HH Goa notice board */}
      <div>
        <p className="text-[10px] font-mono font-black tracking-[0.2em] uppercase text-[#EDD723]/70 mb-2.5">
          ✦ Graphic Format
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(['id-card', 'pfp'] as CardFormat[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => onFormatChange(f)}
              className={`py-2.5 px-3 rounded-sm border-2 font-mono font-black text-xs uppercase tracking-widest transition-all duration-150 cursor-pointer ${
                format === f
                  ? 'border-[#FF2A85] bg-[#FF2A85] text-white shadow-[2px_2px_0_#0d3d26]'
                  : 'border-[#EDD723]/30 text-white/50 hover:border-[#EDD723]/60 hover:text-white/80'
              }`}
            >
              {f === 'id-card' ? '⬜ ID Card 1200×630' : '🔵 PFP 1000×1000'}
            </button>
          ))}
        </div>
      </div>

      {/* ID Card Fields — styled as cream notice cards */}
      {format === 'id-card' && (
        <div className="hh-panel-cream rounded-sm p-4 flex flex-col gap-4">
          {/* Decorative pin */}
          <div className="flex items-center justify-center mb-1">
            <span className="text-[#FF2A85] text-xl animate-pin">📌</span>
          </div>

          {/* Name */}
          <div>
            <label className="block text-[10px] font-mono font-black tracking-[0.2em] uppercase text-[#1a5c3a]/70 mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              value={userData.name}
              onChange={(e) => onUserDataChange({ ...userData, name: e.target.value })}
              placeholder="e.g. Alex Rivera"
              className="w-full bg-white border-2 border-[#1a5c3a]/20 rounded-sm px-3 py-2.5 text-sm text-[#0d3d26] font-mono font-bold placeholder-[#1a5c3a]/30 focus:outline-none focus:border-[#FF2A85] transition-colors"
            />
          </div>

          {/* Stack */}
          <div>
            <label className="block text-[10px] font-mono font-black tracking-[0.2em] uppercase text-[#1a5c3a]/70 mb-1.5">
              Stack / Role
            </label>
            <input
              type="text"
              value={userData.stack}
              onChange={(e) => onUserDataChange({ ...userData, stack: e.target.value })}
              placeholder="e.g. React, Solidity, Rust"
              className="w-full bg-white border-2 border-[#1a5c3a]/20 rounded-sm px-3 py-2.5 text-sm text-[#0d3d26] font-mono font-bold placeholder-[#1a5c3a]/30 focus:outline-none focus:border-[#FF2A85] transition-colors"
            />
          </div>

          {/* Builder Title - generated */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[10px] font-mono font-black tracking-[0.2em] uppercase text-[#1a5c3a]/70">
                Builder Title
              </label>
              <button
                type="button"
                onClick={handleRerollTitle}
                className="text-[11px] font-mono font-black bg-[#FF2A85] text-white px-2.5 py-1 rounded-sm uppercase tracking-widest hover:bg-[#d91f6e] transition-colors cursor-pointer"
              >
                🎲 Re-roll
              </button>
            </div>
            <div className="bg-[#1a5c3a]/10 border-2 border-[#1a5c3a]/20 rounded-sm px-3 py-2.5 text-sm font-mono font-bold italic text-[#0d3d26]">
              "{userData.builderTitle || 'The Full-Stack Feni Master'}"
            </div>
          </div>
        </div>
      )}

      {/* Photo Adjustment Controls */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <p className="text-[10px] font-mono font-black tracking-[0.2em] uppercase text-[#EDD723]/70">
            ✦ Adjust Photo
          </p>
          <button
            type="button"
            onClick={() => onAdjustmentsChange({ zoom: 1.0, offsetX: 0, offsetY: 0 })}
            className="text-[11px] font-mono text-white/40 hover:text-[#EDD723] transition-colors uppercase tracking-widest cursor-pointer"
          >
            Reset
          </button>
        </div>

        <div className="bg-[#0a2d1a]/80 border-2 border-[#EDD723]/20 rounded-sm p-3 flex flex-col gap-3">
          {/* Zoom */}
          <div>
            <div className="flex justify-between text-[11px] font-mono text-white/60 mb-1.5 uppercase tracking-widest">
              <span>Zoom</span>
              <span className="text-[#EDD723]">{Math.round(adjustments.zoom * 100)}%</span>
            </div>
            <input
              type="range" min="0.6" max="2.0" step="0.05"
              value={adjustments.zoom}
              onChange={(e) => onAdjustmentsChange({ ...adjustments, zoom: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>

          {/* Vertical Offset */}
          <div>
            <div className="flex justify-between text-[11px] font-mono text-white/60 mb-1.5 uppercase tracking-widest">
              <span>Vertical Pan</span>
              <span className="text-[#EDD723]">{adjustments.offsetY}px</span>
            </div>
            <input
              type="range" min="-120" max="120" step="5"
              value={adjustments.offsetY}
              onChange={(e) => onAdjustmentsChange({ ...adjustments, offsetY: parseInt(e.target.value, 10) })}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
