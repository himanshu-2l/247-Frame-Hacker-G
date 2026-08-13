import * as faceapi from '@vladmandic/face-api';
import type { SmartCropRect } from '../types';

let modelsLoaded = false;
let modelLoadingPromise: Promise<void> | null = null;

const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';

export async function loadFaceDetectionModels(): Promise<void> {
  if (modelsLoaded) return;
  if (modelLoadingPromise) return modelLoadingPromise;

  modelLoadingPromise = (async () => {
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      modelsLoaded = true;
    } catch (err) {
      console.warn('Face detection model failed to load, fallback to center crop:', err);
    }
  })();

  return modelLoadingPromise;
}

export async function detectFaceAndCrop(imageElement: HTMLImageElement): Promise<SmartCropRect> {
  // Default center crop
  const defaultCrop: SmartCropRect = {
    x: 0.5,
    y: 0.5,
    width: imageElement.naturalWidth || imageElement.width,
    height: imageElement.naturalHeight || imageElement.height,
    faceDetected: false,
  };

  try {
    await loadFaceDetectionModels();
    if (!modelsLoaded) return defaultCrop;

    const detection = await faceapi.detectSingleFace(
      imageElement,
      new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.4 })
    );

    if (detection) {
      const box = detection.box;
      const imgWidth = imageElement.naturalWidth || imageElement.width;
      const imgHeight = imageElement.naturalHeight || imageElement.height;

      // Face center coordinates normalized (0..1)
      const faceCenterX = (box.x + box.width / 2) / imgWidth;
      // Offset slightly upward so face sits nicely in upper-middle of photo slot
      const faceCenterY = Math.max(0.2, (box.y + box.height * 0.45) / imgHeight);

      return {
        x: faceCenterX,
        y: faceCenterY,
        width: box.width,
        height: box.height,
        faceDetected: true,
      };
    }
  } catch (err) {
    console.warn('Error during face detection:', err);
  }

  return defaultCrop;
}
