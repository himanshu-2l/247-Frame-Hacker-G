import { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { UploadZone } from './components/UploadZone';
import { ThemeSelector } from './components/ThemeSelector';
import { Controls } from './components/Controls';
import { CanvasPreview } from './components/CanvasPreview';
import { ActionFooter } from './components/ActionFooter';
import type { CardFormat, ImageAdjustments, SmartCropRect, ThemeId, UserData } from './types';
import { THEMES } from './lib/themeConfig';
import { generateBuilderTitle } from './lib/builderTitle';

export function App() {
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null);
  const [currentPhotoUrl, setCurrentPhotoUrl] = useState<string | null>(null);
  const [cropRect, setCropRect] = useState<SmartCropRect>({ x: 0.5, y: 0.5, width: 0, height: 0, faceDetected: false });
  const [adjustments, setAdjustments] = useState<ImageAdjustments>({ zoom: 1.0, offsetX: 0, offsetY: 0 });
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>('sunset');
  const [format, setFormat] = useState<CardFormat>('id-card');
  const [userData, setUserData] = useState<UserData>({
    name: 'Himanshu',
    stack: 'Full-Stack, React, Rust',
    builderTitle: '',
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setUserData((prev) => ({
      ...prev,
      builderTitle: generateBuilderTitle(prev.stack),
    }));
  }, []);

  const handlePhotoProcessed = (img: HTMLImageElement, crop: SmartCropRect) => {
    setImageElement(img);
    setCurrentPhotoUrl(img.src);
    setCropRect(crop);
    setAdjustments({ zoom: 1.0, offsetX: 0, offsetY: 0 });
  };

  const activeTheme = THEMES[activeThemeId];

  return (
    <div className="relative min-h-screen flex flex-col" style={{ background: '#1a5c3a' }}>

      {/* Header */}
      <Header />

      {/* HERO SECTION — Featuring Official Goa Beach Hacker House Illustration Banner */}
      <div className="relative w-full overflow-hidden border-b-2 border-[#EDD723]/30 py-8 md:py-12 bg-gradient-to-b from-[#0d3d26]/90 to-[#1a5c3a]">
        
        {/* Background Overlay Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#EDD723_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-10 flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Left Hero Content */}
          <div className="flex flex-col gap-3 max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2">
              <span className="bg-[#FF2A85] text-white font-mono font-black text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-widest">
                TASK #1
              </span>
              <span className="text-[11px] font-mono font-bold text-[#EDD723] uppercase tracking-widest">
                • BUILDER CARD & PFP GENERATOR
              </span>
            </div>

            <h2 className="font-display font-black leading-none text-[#EDD723] text-5xl sm:text-6xl md:text-7xl uppercase tracking-tight drop-shadow-md">
              HACKER <span className="text-white">HOUSE</span>
            </h2>
            <h2 className="font-display font-black leading-none text-white text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight">
              <span style={{ fontStyle: 'italic', color: '#FF2A85' }}>गोवा 2026</span>
            </h2>

            <p className="text-sm font-mono text-white/90 leading-relaxed mt-1">
              Generate your official Hacker House Goa 2026 graphic in seconds. Powered by AI face auto-centering, custom Goa builder titles, and 5 vibrant event themes.
            </p>

            {/* Quick Badges in Hero */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
              <span className="bg-[#0a2d1a] border border-[#EDD723]/40 text-[#EDD723] text-[11px] font-mono font-bold px-3 py-1 rounded-sm">
                🤖 AI Face Centering
              </span>
              <span className="bg-[#0a2d1a] border border-[#EDD723]/40 text-[#EDD723] text-[11px] font-mono font-bold px-3 py-1 rounded-sm">
                🎨 5 Goa Themes
              </span>
              <span className="bg-[#0a2d1a] border border-[#EDD723]/40 text-[#EDD723] text-[11px] font-mono font-bold px-3 py-1 rounded-sm">
                ⚡ 100% Client-Side
              </span>
              <span className="bg-[#0a2d1a] border border-[#EDD723]/40 text-[#EDD723] text-[11px] font-mono font-bold px-3 py-1 rounded-sm">
                📲 Mobile Ready
              </span>
            </div>
          </div>

          {/* Right Hero Graphic Banner: Official Goa Beach Villa Illustration */}
          <div className="relative w-full max-w-lg flex flex-col items-center">
            
            {/* Banner Frame */}
            <div className="relative w-full bg-[#0a2d1a] border-2 border-[#EDD723] p-2.5 rounded-sm shadow-[6px_6px_0_#0d3d26] group overflow-hidden">
              
              {/* Top Pin Badge */}
              <div className="absolute top-2 left-2 z-20 bg-[#FF2A85] text-white text-[10px] font-mono font-black px-2.5 py-0.5 rounded-sm uppercase tracking-wider shadow-md">
                🌴 OFFICIAL EVENT BANNER
              </div>

              <img
                src="/assets/hero-banner.png"
                alt="HH Goa 2026 Beach Villa Illustration"
                className="w-full h-auto object-cover rounded-sm border border-[#EDD723]/30 transform group-hover:scale-[1.02] transition-transform duration-300"
              />

              {/* Caption */}
              <div className="flex items-center justify-between mt-2 px-1 text-[10px] font-mono text-[#EDD723]">
                <span>📍 GOA, INDIA · 28–31 OCT 2026</span>
                <span className="font-bold text-[#FF2A85]">#FrameInGoa</span>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 md:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* ── Left Column: Controls ── */}
          <div className="lg:col-span-5 flex flex-col gap-4">

            {/* Upload section — cream notice-card style */}
            <div className="hh-panel-cream rounded-sm p-5 shadow-[4px_4px_0_#0d3d26]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[11px] font-mono font-black tracking-[0.25em] uppercase text-[#1a5c3a]">
                  📌 Step 1 — Upload Photo
                </h3>
                {cropRect.faceDetected && (
                  <span className="text-[10px] font-mono font-black bg-[#1a5c3a] text-[#EDD723] px-2.5 py-1 rounded-sm uppercase tracking-widest">
                    AI ✓ Face Found
                  </span>
                )}
              </div>
              <UploadZone onPhotoProcessed={handlePhotoProcessed} currentPhotoUrl={currentPhotoUrl} />
            </div>

            {/* Theme selector */}
            <div className="hh-panel rounded-sm p-5">
              <h3 className="text-[11px] font-mono font-black tracking-[0.25em] uppercase text-[#EDD723] mb-4">
                📌 Step 2 — Choose Theme
              </h3>
              <ThemeSelector activeThemeId={activeThemeId} onThemeSelect={setActiveThemeId} />
            </div>

            {/* Controls */}
            <div className="hh-panel rounded-sm p-5">
              <h3 className="text-[11px] font-mono font-black tracking-[0.25em] uppercase text-[#EDD723] mb-4">
                📌 Step 3 — Customize
              </h3>
              <Controls
                userData={userData}
                onUserDataChange={setUserData}
                format={format}
                onFormatChange={setFormat}
                adjustments={adjustments}
                onAdjustmentsChange={setAdjustments}
              />
            </div>

            {/* Official Stickers Banner Pack */}
            <div className="hh-panel rounded-sm p-4 text-center">
              <p className="text-[10px] font-mono font-black tracking-[0.2em] uppercase text-[#EDD723] mb-2">
                ✦ Official Event Badges & Stickers
              </p>
              <img
                src="/assets/stickers-pack.png"
                alt="HH Goa Stickers Pack"
                className="w-full h-auto rounded-sm border border-[#EDD723]/30 object-contain"
              />
            </div>

          </div>

          {/* ── Right Column: Live Preview ── */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:sticky lg:top-6">

            {/* Preview panel — dark green with yellow accent */}
            <div className="hh-panel rounded-sm p-5 shadow-[4px_4px_0_#0d3d26]">
              {/* Panel header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[11px] font-mono font-black tracking-[0.25em] uppercase text-[#EDD723]">
                  ⚡ Live Preview
                </h3>
                <span className="text-[11px] font-mono text-white/40 bg-[#0a2d1a] border border-[#EDD723]/20 px-3 py-1 rounded-sm uppercase tracking-widest">
                  {format === 'id-card' ? '1200 × 630' : '1000 × 1000'} PNG
                </span>
              </div>

              <CanvasPreview
                imageElement={imageElement}
                cropRect={cropRect}
                adjustments={adjustments}
                onAdjustmentsChange={setAdjustments}
                theme={activeTheme}
                format={format}
                userData={userData}
              />

              {/* Hidden canvas for export */}
              <div className="hidden"><canvas ref={canvasRef} /></div>

              {/* Divider */}
              <div className="border-t-2 border-dashed border-[#EDD723]/20 my-4" />

              {/* Action Buttons */}
              <ActionFooter canvasRef={canvasRef} userData={userData} format={format} />
            </div>

            {/* Notice-board style feature cards */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: '🤖', label: 'AI Face Crop', sub: 'Auto-centered' },
                { icon: '🌴', label: '5 Goa Themes', sub: 'Instant switch' },
                { icon: '⚡', label: 'No Login', sub: '100% client-side' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="hh-panel-cream rounded-sm p-3 text-center shadow-[2px_2px_0_#0d3d26] flex flex-col items-center gap-1"
                >
                  <span className="text-2xl">{card.icon}</span>
                  <span className="text-[11px] font-mono font-black text-[#1a5c3a] uppercase tracking-wider">{card.label}</span>
                  <span className="text-[10px] font-mono text-[#1a5c3a]/60">{card.sub}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </main>

      {/* FOOTER — matches HH Goa's minimal footer style */}
      <footer className="w-full border-t-2 border-[#EDD723]/30 bg-[#0d3d26] py-5 px-6 md:px-10 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-mono text-white/40">
          <div className="flex items-center gap-3">
            <span className="text-[#EDD723] font-black">2:47PM STUDIO</span>
            <span>·</span>
            <span>HH Goa 2026 · Task #1 — Frame Generator</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://hhgoa.com/" target="_blank" rel="noopener noreferrer" className="text-[#EDD723]/60 hover:text-[#EDD723] transition-colors uppercase tracking-widest">
              hhgoa.com ↗
            </a>
            <span className="text-[#FF2A85] font-black">#FrameInGoa</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
