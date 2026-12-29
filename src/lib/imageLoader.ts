// Tiny blur placeholder untuk lazy loading
export const blurDataURL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";

// Helper untuk generate blur placeholder dengan warna spesifik
export const getBlurDataURL = (color: string = "#27272a") => {
  const canvas =
    typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!canvas) return blurDataURL;

  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return blurDataURL;

  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  return canvas.toDataURL();
};

// Image sizes untuk responsive loading
export const imageSizes = {
  member: "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw",
  journey: "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 448px",
  hero: "(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 600px",
};

