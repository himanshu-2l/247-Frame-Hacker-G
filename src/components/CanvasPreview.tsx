import React, { useEffect, useRef, useState } from 'react';
import type { CardFormat, ImageAdjustments, SmartCropRect, ThemeConfig, UserData } from '../types';
import { renderToCanvas } from '../lib/canvasRenderer';

interface CanvasPreviewProps {
  imageElement: HTMLImageElement | null;
  cropRect: SmartCropRect;
  adjustments: ImageAdjustments;
  onAdjustmentsChange: (adj: ImageAdjustments) => void;
  theme: ThemeConfig;
  format: CardFormat;
  userData: UserData;
}

export const CanvasPreview: React.FC<CanvasPreviewProps> = ({
  imageElement, cropRect, adjustments, onAdjustmentsChange, theme, format, userData,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initOffsets, setInitOffsets] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!canvasRef.current) return;
    setIsRendering(true);
    renderToCanvas({
      canvas: canvasRef.current,
      imageElement,
      cropRect,
      adjustments,
      theme,
      format,
      userData,
    }).finally(() => setIsRendering(false));
  }, [imageElement, cropRect, adjustments, theme, format, userData]);

  const startDrag = (clientX: number, clientY: number) => {
    if (!imageElement) return;
    setIsDragging(true);
    setDragStart({ x: clientX, y: clientY });
    setInitOffsets({ x: adjustments.offsetX, y: adjustments.offsetY });
  };

  const moveDrag = (clientX: number, clientY: number) => {
    if (!isDragging || !imageElement) return;
    onAdjustmentsChange({
      ...adjustments,
      offsetX: initOffsets.x + (clientX - dragStart.x),
      offsetY: initOffsets.y + (clientY - dragStart.y),
    });
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div
        className={`relative w-full border-2 rounded-sm overflow-hidden transition-all ${
          isDragging
            ? 'border-[#FF2A85] cursor-grabbing'
            : imageElement
            ? 'border-[#EDD723]/40 cursor-grab hover:border-[#EDD723]/70'
            : 'border-[#EDD723]/20'
        }`}
        onMouseDown={(e) => startDrag(e.clientX, e.clientY)}
        onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={(e) => e.touches.length > 0 && startDrag(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchMove={(e) => e.touches.length > 0 && moveDrag(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={() => setIsDragging(false)}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-auto block max-h-[480px] object-contain"
          style={{ opacity: isRendering ? 0.85 : 1, transition: 'opacity 0.15s' }}
        />

        {imageElement && !isDragging && (
          <div className="absolute bottom-2 right-2 bg-[#0d3d26]/80 text-[#EDD723] text-[10px] font-mono font-bold px-2.5 py-1 rounded-sm uppercase tracking-widest pointer-events-none">
            ✥ Drag to Pan
          </div>
        )}

        {isRendering && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1a5c3a]/50">
            <div className="w-6 h-6 border-2 border-[#EDD723]/30 border-t-[#FF2A85] rounded-full animate-spin" />
          </div>
        )}
      </div>
    </div>
  );
};
