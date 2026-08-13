import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import type { CardFormat, UserData } from '../types';

interface ActionFooterProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  userData: UserData;
  format: CardFormat;
}

export const ActionFooter: React.FC<ActionFooterProps> = ({ canvasRef, userData, format }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    setIsDownloading(true);

    canvasRef.current.toBlob((blob) => {
      if (!blob) { setIsDownloading(false); return; }

      // Confetti in HH Goa colors!
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.85 },
        colors: ['#EDD723', '#FF2A85', '#1a5c3a', '#FFFFFF', '#F5F0E0'],
      });

      if ('vibrate' in navigator) navigator.vibrate([100, 50, 100]);

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const fileName = (userData.name.trim() || 'builder').toLowerCase().replace(/[^a-z0-9]/g, '-');
      a.download = `hh-goa-2026-${fileName}-${format}.png`;
      a.href = url;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setIsDownloading(false);
    }, 'image/png');
  };

  const handleShareToX = () => {
    const title = userData.builderTitle || 'Full-Stack Builder';
    const text = encodeURIComponent(`Just generated my HH Goa 2026 Builder Card! 🌴\n\n"${title}"\n\nSee you in Goa! 🏖️`);
    const hashtags = 'FrameInGoa,HHGoa2026,HackerHouse';
    const url = `https://twitter.com/intent/tweet?text=${text}&hashtags=${hashtags}`;

    if (navigator.share && canvasRef.current) {
      canvasRef.current.toBlob(async (blob) => {
        if (blob) {
          const file = new File([blob], 'hh-goa-2026.png', { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({ title: 'HH Goa 2026 Builder Card', text: `#FrameInGoa`, files: [file] });
              return;
            } catch {}
          }
        }
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="w-full flex flex-col sm:flex-row gap-2.5">
      {/* Download - Yellow primary CTA like HH Goa's "APPLY" button */}
      <button
        type="button"
        onClick={handleDownload}
        disabled={isDownloading}
        className="btn-yellow flex-1 py-4 px-6 rounded-sm font-mono font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
      >
        <span className="text-base">⬇️</span>
        {isDownloading ? 'GENERATING...' : 'DOWNLOAD PNG'}
      </button>

      {/* Share to X - Pink CTA */}
      <button
        type="button"
        onClick={handleShareToX}
        className="btn-pink sm:w-auto py-4 px-5 rounded-sm font-mono font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2.5 cursor-pointer"
      >
        <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        SHARE
      </button>

      {/* Copy Link - outline */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="btn-outline sm:w-auto py-4 px-4 rounded-sm font-mono font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
      >
        {copiedLink ? '✓ COPIED!' : '🔗 LINK'}
      </button>
    </div>
  );
};
