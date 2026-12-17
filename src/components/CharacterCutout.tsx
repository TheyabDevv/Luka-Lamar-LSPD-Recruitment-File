import React, { useEffect, useState } from 'react';
import { TalonBadge } from './TalonBadge';

interface CharacterCutoutProps {
  src: string;
  alt: string;
  promptLabel: string;
  caption: string;
  isCvOpen: boolean;
  onSelect: () => void;
}

/**
 * Keys out the solid pitch-black studio background via border flood-fill
 * so Luka Lamar renders cleanly and 100% opaque directly over the website background.
 */
export const CharacterCutout: React.FC<CharacterCutoutProps> = ({
  src,
  alt,
  promptLabel,
  caption,
  isCvOpen,
  onSelect,
}) => {
  const [cutoutSrc, setCutoutSrc] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      if (cancelled) return;
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;
        const visited = new Uint8Array(total);
        const isBg = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isDarkBackground = (idx: number): boolean => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          return r < 22 && g < 22 && b < 28 && r + g + b < 58;
        };

        const enqueue = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          visited[idx] = 1;
          if (isDarkBackground(idx)) {
            isBg[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 1; y < h - 1; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const idx = queue[head++];
          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) enqueue(x - 1, y);
          if (x < w - 1) enqueue(x + 1, y);
          if (y > 0) enqueue(x, y - 1);
          if (y < h - 1) enqueue(x, y + 1);
        }

        for (let i = 0; i < total; i++) {
          data[i * 4 + 3] = isBg[i] ? 0 : 255;
        }

        ctx.putImageData(imageData, 0, 0);
        const pngUrl = canvas.toDataURL('image/png');

        if (!cancelled) {
          setCutoutSrc(pngUrl);
        }
      } catch {
        // Ignore processing errors
      }
    };

    img.onerror = () => {
      if (!cancelled) setHasError(true);
    };

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div className="relative flex flex-col items-center select-none">
      <button
        type="button"
        onClick={onSelect}
        aria-label={promptLabel}
        className="group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A2A30] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505] cursor-pointer"
      >
        <div className="relative z-10 w-[260px] sm:w-[320px] lg:w-[375px] xl:w-[410px] transition-transform duration-300 ease-out group-hover:-translate-y-1">
          {!hasError ? (
            <img
              src={cutoutSrc ?? src}
              alt={alt}
              referrerPolicy="no-referrer"
              draggable={false}
              className={`w-full h-auto object-contain transition-opacity duration-200 ${
                cutoutSrc ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 px-8 bg-[#0C0C0E]/60">
              <TalonBadge size={96} />
              <span className="mt-4 text-xs tracking-[0.2em] text-[#A8B2C3] font-semibold uppercase">
                {caption}
              </span>
            </div>
          )}
        </div>

        <span
          className={`relative z-20 mt-4 inline-flex items-center gap-2.5 border px-5 py-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-200 whitespace-nowrap ${
            isCvOpen
              ? 'border-[#C5A45A] bg-[#C5A45A]/15 text-[#E4C77B]'
              : 'border-[#27272A] bg-[#0C0C0E]/90 text-[#F1F3F7] group-hover:border-[#C5A45A] group-hover:bg-[#1A1A1E] group-hover:text-[#F1F3F7]'
          }`}
        >
          {promptLabel}
        </span>
      </button>

      {isCvOpen && (
        <p className="mt-3 text-[11px] tracking-[0.16em] text-[#A8B2C3] uppercase text-center">
          {caption}
        </p>
      )}
    </div>
  );
};
