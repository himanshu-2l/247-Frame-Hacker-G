import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full relative z-20">
      {/* Ticker Bar - exactly like HH Goa's scrolling text */}
      <div className="w-full bg-[#EDD723] text-[#0d3d26] overflow-hidden py-1.5 border-b-2 border-[#0d3d26]">
        <div className="ticker-track">
          {Array(4).fill(null).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-8 text-xs font-mono font-bold tracking-widest uppercase px-8">
              <span>🌴 HH GOA 2026</span>
              <span>•</span>
              <span>28 – 31 OCT 2026</span>
              <span>•</span>
              <span>GOA, INDIA</span>
              <span>•</span>
              <span>#FrameInGoa</span>
              <span>•</span>
              <span>Task #1: Frame Generator</span>
              <span>•</span>
              <span>World's Largest AI × Crypto Hacker House</span>
              <span>•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Nav - matches hhgoa.com nav styling */}
      <nav className="flex items-center justify-between px-6 md:px-10 py-4 border-b-2 border-[#EDD723]/30">
        {/* Left: 2:47pm Studio style logo */}
        <div className="flex flex-col leading-none">
          <span className="font-mono font-black text-[#EDD723] text-sm tracking-widest uppercase">
            2:47<span className="text-[#FF2A85]">PM</span>
          </span>
          <span className="font-mono font-black text-[#EDD723] text-xs tracking-widest uppercase">STUDIO</span>
        </div>

        {/* Center: HH GOA 2026 branding */}
        <div className="hidden md:flex flex-col items-center">
          <h1 className="font-display font-black text-[#EDD723] text-xl tracking-[0.15em] uppercase">
            HH GOA 2026
          </h1>
          <p className="text-[10px] font-mono tracking-widest text-[#EDD723]/60 uppercase">
            Frame / ID Card Generator — Task #1
          </p>
        </div>

        {/* Right: Apply button (like the yellow APPLY on their site) */}
        <a
          href="https://hhgoa.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-yellow text-xs font-mono font-black tracking-widest uppercase px-4 py-2 rounded-sm cursor-pointer inline-block no-underline"
        >
          HHGOA.COM ↗
        </a>
      </nav>
    </header>
  );
};
