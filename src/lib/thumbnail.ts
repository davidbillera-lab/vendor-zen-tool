// Small grid previews. iOS Safari reloads the page (wiping unsaved photos) when
// too many full-size camera photos are decoded at once, e.g. while scrolling a grid.
export function makeThumbnail(file: Blob, max = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const src = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(src);
      canvas.toBlob((b) => {
        canvas.width = canvas.height = 0;
        if (b) resolve(URL.createObjectURL(b));
        else reject(new Error('thumbnail failed'));
      }, 'image/jpeg', 0.7);
    };
    img.onerror = () => { URL.revokeObjectURL(src); reject(new Error('thumbnail failed')); };
    img.src = src;
  });
}
