import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * The hero film: Sandeep walks toward the camera and settles into a portrait.
 * — Chrome / Edge / Firefox / Android: plays VP9-alpha WebM (`hero-walk.webm`).
 * — iOS (all browsers use WebKit) & macOS Safari: plays a stacked-alpha H.264 MP4
 *   (`hero-walk-ios.mp4`, top half = RGB, bottom half = grayscale alpha matte) and
 *   composites true transparency onto the canvas at 24fps so there is never a black box.
 *
 * Each frame is painted onto a canvas, and the "falling into shadow" fade is painted *on him*
 * (source-atop) in the page's background colour. He stays fully opaque, so nothing behind
 * him — like the giant name — ever shows through.
 *   light — clean white studio, soft fade at the very bottom
 *   dark  — rim light (CSS), lower body sinking into the dark
 * It plays once after the loader, then holds on the final frame with a gentle "breathing" idle.
 */

const SRC = {
  webm: '/assets/hero-walk.webm?v=2',
  iosMp4: '/assets/hero-walk-ios.mp4?v=1',
  start: '/assets/hero-walk-start.webp?v=2',
  end: '/assets/hero-walk-end.webp?v=2',
  width: 620,
  height: 906,
  stackedW: 466,
  stackedH: 680,
};

// WebKit (all iOS browsers + macOS Safari) does not support VP9 WebM with alpha.
const needsStackedAlpha = () => {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isIOS = /iP(hone|ad|od)/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(ua);
  return isIOS || isSafari;
};

/** Shadow fade per theme: [position 0–1, opacity of background colour]. */
const FADE: Record<'dark' | 'light', [number, number][]> = {
  dark: [
    [0.36, 0],
    [0.6, 0.45],
    [0.82, 0.88],
    [1, 1],
  ],
  light: [
    [0.8, 0],
    [1, 1],
  ],
};

function bgRgb() {
  const hex = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().replace('#', '');
  const n = parseInt(hex.length === 3 ? hex.replace(/./g, (c) => c + c) : hex, 16);
  return Number.isNaN(n) ? [8, 8, 8] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function HeroVideo({ play }: { play: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLImageElement | null>(null);
  const reduce = useReducedMotion();
  const [ended, setEnded] = useState(false);
  const [stacked] = useState(() => needsStackedAlpha());
  const src = stacked ? { url: SRC.iosMp4, type: 'video/mp4' } : { url: SRC.webm, type: 'video/webm' };

  // Paint the current frame (or a still) plus the theme's shadow fade.
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const video = videoRef.current;
    let started = false;
    let raf = 0;
    let vfc = 0;

    // Offscreen scratch canvases for stacked-alpha compositing (iOS / Safari).
    const ow = SRC.stackedW;
    const oh = SRC.stackedH;
    const rgbCanvas = stacked ? document.createElement('canvas') : null;
    const alphaCanvas = stacked ? document.createElement('canvas') : null;
    if (rgbCanvas && alphaCanvas) {
      rgbCanvas.width = ow;
      rgbCanvas.height = oh;
      alphaCanvas.width = ow;
      alphaCanvas.height = oh;
    }
    const rgbCtx = rgbCanvas?.getContext('2d', { willReadFrequently: true }) ?? null;
    const alphaCtx = alphaCanvas?.getContext('2d', { willReadFrequently: true }) ?? null;

    const still = new Image();
    still.src = reduce ? SRC.end : SRC.start;
    stillRef.current = still;

    const paint = () => {
      const useVideo = Boolean(video && started && video.readyState >= 2);
      if (!useVideo && !(still.complete && still.naturalWidth)) return;
      const { width: w, height: h } = canvas;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);

      if (useVideo && stacked && video && rgbCanvas && rgbCtx && alphaCtx) {
        const vw = video.videoWidth || ow;
        const vh = (video.videoHeight || oh * 2) / 2;
        rgbCtx.drawImage(video, 0, 0, vw, vh, 0, 0, ow, oh);
        alphaCtx.drawImage(video, 0, vh, vw, vh, 0, 0, ow, oh);
        const rgbImg = rgbCtx.getImageData(0, 0, ow, oh);
        const alphaData = alphaCtx.getImageData(0, 0, ow, oh).data;
        const d = rgbImg.data;
        for (let i = 0; i < d.length; i += 4) {
          d[i + 3] = alphaData[i];
        }
        rgbCtx.putImageData(rgbImg, 0, 0);
        ctx.drawImage(rgbCanvas, 0, 0, w, h);
      } else if (useVideo && video) {
        ctx.drawImage(video, 0, 0, w, h);
      } else {
        ctx.drawImage(still, 0, 0, w, h);
      }

      const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      const [r, g, b] = bgRgb();
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
      for (const [at, a] of FADE[theme]) grad.addColorStop(at, `rgba(${r},${g},${b},${a})`);
      ctx.globalCompositeOperation = 'source-atop'; // only on his pixels
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    };

    const v = video as (HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number; cancelVideoFrameCallback?: (id: number) => void }) | null;
    const loop = () => {
      paint();
      if (!v || v.paused || v.ended) return;
      if (v.requestVideoFrameCallback) vfc = v.requestVideoFrameCallback(loop);
      else raf = requestAnimationFrame(loop);
    };

    const onPlay = () => {
      started = true;
      loop();
    };
    const onEnded = () => {
      paint();
      setEnded(true);
    };
    still.onload = paint;
    v?.addEventListener('play', onPlay);
    v?.addEventListener('seeked', paint);
    v?.addEventListener('ended', onEnded);

    // Repaint when the lights switch so the fade matches the new background.
    const mo = new MutationObserver(paint);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    paint();
    return () => {
      cancelAnimationFrame(raf);
      if (vfc && v?.cancelVideoFrameCallback) v.cancelVideoFrameCallback(vfc);
      mo.disconnect();
      v?.removeEventListener('play', onPlay);
      v?.removeEventListener('seeked', paint);
      v?.removeEventListener('ended', onEnded);
    };
  }, [reduce, stacked]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !play || reduce) return;
    v.currentTime = 0;
    v.play()?.catch(() => {
      // autoplay blocked → show the final pose
      if (stillRef.current) stillRef.current.src = SRC.end;
      setEnded(true);
    });
  }, [play, reduce]);

  const replay = () => {
    const v = videoRef.current;
    if (!v || reduce) return;
    setEnded(false);
    v.currentTime = 0;
    void v.play();
  };

  return (
    <div className={`hero-film relative mx-auto h-full w-fit ${ended || reduce ? 'is-idle' : ''}`}>
      <div aria-hidden="true" className="hero-film__pool" />
      <canvas
        ref={canvasRef}
        width={SRC.width}
        height={SRC.height}
        role="img"
        aria-label={
          reduce ? 'Sandeep Katnaik in a black hoodie, smiling' : 'Sandeep Katnaik walks toward the camera in a black hoodie and smiles'
        }
        onDoubleClick={replay}
        className="hero-film__media block h-full w-auto max-w-none select-none"
      />
      {!reduce && (
        // Decodes the film; the canvas above is what you see.
        <video
          ref={videoRef}
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
          width={SRC.width}
          height={SRC.height}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
        >
          <source src={src.url} type={src.type} />
        </video>
      )}
    </div>
  );
}
