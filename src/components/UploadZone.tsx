import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { convertHeicIfNeeded } from '../lib/heicConverter';
import { detectFaceAndCrop } from '../lib/faceDetection';
import type { SmartCropRect } from '../types';

interface UploadZoneProps {
  onPhotoProcessed: (img: HTMLImageElement, crop: SmartCropRect) => void;
  currentPhotoUrl: string | null;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onPhotoProcessed, currentPhotoUrl }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatus, setProcessingStatus] = useState('');

  const processFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    setProcessingStatus('Converting...');

    try {
      const converted = await convertHeicIfNeeded(file);
      setProcessingStatus('Detecting face...');

      const url = URL.createObjectURL(converted);
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = async () => {
        const crop = await detectFaceAndCrop(img);
        if ('vibrate' in navigator) navigator.vibrate(50);
        onPhotoProcessed(img, crop);
        setIsProcessing(false);
        setProcessingStatus('');
      };

      img.onerror = () => {
        alert('Failed to load image. Try another file.');
        setIsProcessing(false);
        setProcessingStatus('');
      };

      img.src = url;
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      setProcessingStatus('');
    }
  }, [onPhotoProcessed]);

  const onDrop = useCallback((files: File[]) => {
    if (files.length > 0) processFile(files[0]);
  }, [processFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/heic': ['.heic'],
      'image/heif': ['.heif'],
      'image/webp': ['.webp'],
    },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className={`relative border-2 border-dashed rounded-sm p-6 text-center cursor-pointer transition-all duration-200 group ${
        isDragActive
          ? 'border-[#FF2A85] bg-[#FF2A85]/10 scale-[1.01]'
          : currentPhotoUrl
          ? 'border-[#EDD723]/50 bg-[#0a2d1a] hover:border-[#EDD723]'
          : 'border-[#EDD723]/40 bg-[#0a2d1a]/80 hover:border-[#EDD723] hover:bg-[#0a2d1a]'
      }`}
    >
      <input {...getInputProps()} />

      {isProcessing ? (
        <div className="flex flex-col items-center gap-3 py-4">
          {/* Animated spinner in HH pink */}
          <div className="w-10 h-10 border-4 border-[#EDD723]/30 border-t-[#FF2A85] rounded-full animate-spin" />
          <p className="text-sm font-mono font-bold text-[#EDD723] animate-pulse tracking-widest uppercase">
            {processingStatus}
          </p>
        </div>
      ) : currentPhotoUrl ? (
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-sm overflow-hidden border-2 border-[#EDD723] flex-shrink-0">
              <img src={currentPhotoUrl} alt="Uploaded" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <p className="text-sm font-mono font-bold text-[#EDD723] uppercase tracking-wider">Photo Loaded ✓</p>
              <p className="text-xs text-white/50 font-mono">Click or drop to replace</p>
            </div>
          </div>
          <span className="text-xs font-mono font-black bg-[#FF2A85] text-white px-3 py-1.5 rounded-sm uppercase tracking-widest">
            CHANGE
          </span>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-4">
          {/* Upload icon styled like HH Goa's iconography */}
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#EDD723]/60 flex items-center justify-center group-hover:border-[#FF2A85] transition-colors">
            <span className="text-3xl">📸</span>
          </div>
          <div>
            <p className="text-base font-mono font-bold text-[#EDD723] uppercase tracking-wider group-hover:text-[#FF2A85] transition-colors">
              Drop your photo here
            </p>
            <p className="text-xs text-white/50 font-mono mt-1">
              JPG · PNG · HEIC (iPhone) · WebP • Max 10MB
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-white/40 uppercase tracking-widest border border-white/20 rounded-sm px-3 py-1">
            📷 Camera capture supported on mobile
          </div>
        </div>
      )}
    </div>
  );
};
