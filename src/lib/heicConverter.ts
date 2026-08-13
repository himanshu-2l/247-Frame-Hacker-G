import heic2any from 'heic2any';

/**
 * Checks if a file is an HEIC/HEIF image and converts it to a JPEG File/Blob.
 * Returns the original file if not HEIC.
 */
export async function convertHeicIfNeeded(file: File): Promise<File> {
  const isHeic = 
    file.type === 'image/heic' || 
    file.type === 'image/heif' || 
    file.name.toLowerCase().endsWith('.heic') || 
    file.name.toLowerCase().endsWith('.heif');

  if (!isHeic) {
    return file;
  }

  try {
    const conversionResult = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.9,
    });

    const blob = Array.isArray(conversionResult) ? conversionResult[0] : conversionResult;
    return new File([blob], file.name.replace(/\.heic$/i, '.jpg'), {
      type: 'image/jpeg',
    });
  } catch (error) {
    console.warn('HEIC conversion failed, falling back to original file:', error);
    return file;
  }
}
