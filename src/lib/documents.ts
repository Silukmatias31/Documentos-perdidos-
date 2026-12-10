import { supabase } from '@/lib/supabase';

export async function uploadDocumentPhoto(blob: Blob, userId: string): Promise<string> {
  const path = `${userId}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage
    .from('documents')
    .upload(path, blob, { contentType: 'image/jpeg', upsert: false });
  if (error) throw new Error('upload_failed');
  return path;
}

const PREVIEW_WIDTH = 240;

export async function createPreviewBlob(blob: Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(blob);
  const height = Math.max(1, Math.round((bitmap.height / bitmap.width) * PREVIEW_WIDTH));
  const canvas = document.createElement('canvas');
  canvas.width = PREVIEW_WIDTH;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('preview_failed');
  ctx.drawImage(bitmap, 0, 0, PREVIEW_WIDTH, height);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error('preview_failed'))),
      'image/jpeg',
      0.7
    );
  });
}