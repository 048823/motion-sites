import { useRef, useEffect, useState } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260527_061033_0f369854-8849-4214-8787-9181479c8121.mp4';

const MAX_W = 960; // captured frame max width

export default function BoomerangVideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLCanvasElement[]>([]);
  const [ready, setReady] = useState(false);

  // ---- capture phase: grab each frame into an offscreen canvas ----
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    let stopped = false;
    let intervalId: number | undefined;

    const captureFrame = () => {
      if (stopped || video.videoWidth === 0) return;
      const scale = Math.min(1, MAX_W / video.videoWidth);
      const w = Math.round(video.videoWidth * scale);
      const h = Math.round(video.videoHeight * scale);
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      if (octx) {
        octx.drawImage(video, 0, 0, w, h);
        framesRef.current.push(off);
      }
    };

    // Prefer requestVideoFrameCallback; fall back to a 60fps interval.
    const hasRVFC = 'requestVideoFrameCallback' in HTMLVideoElement.prototype;
    const onFrame = () => {
      captureFrame();
      if (!stopped && hasRVFC) {
        // @ts-expect-error - rVFC not in all lib.dom versions
        video.requestVideoFrameCallback(onFrame);
      }
    };

    const onPlay = () => {
      if (hasRVFC) {
        // @ts-expect-error - rVFC not in all lib.dom versions
        video.requestVideoFrameCallback(onFrame);
      } else {
        intervalId = window.setInterval(captureFrame, 1000 / 60);
      }
    };

    const onEnded = () => {
      stopped = true;
      if (intervalId) window.clearInterval(intervalId);
      if (framesRef.current.length > 0) setReady(true);
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('ended', onEnded);

    const p = video.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});

    return () => {
      stopped = true;
      if (intervalId) window.clearInterval(intervalId);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  // ---- playback phase: boomerang the captured frames at 30fps ----
  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const frames = framesRef.current;
    if (!canvas || frames.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const first = frames[0];
    canvas.width = first.width;
    canvas.height = first.height;

    let index = 0;
    let direction = 1; // 1 = forward, -1 = reverse
    let raf = 0;
    let last = 0;
    const frameInterval = 1000 / 30; // 30fps

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < frameInterval) return;
      last = now;

      ctx.drawImage(frames[index], 0, 0, canvas.width, canvas.height);

      index += direction;
      if (index >= frames.length - 1) {
        index = frames.length - 1;
        direction = -1;
      } else if (index <= 0) {
        index = 0;
        direction = 1;
      }
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  return (
    <div className="absolute inset-0 w-full h-full">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src={VIDEO_URL}
        autoPlay
        muted
        playsInline
        crossOrigin="anonymous"
        style={{ display: ready ? 'none' : 'block' }}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
        style={{ display: ready ? 'block' : 'none' }}
      />
    </div>
  );
}
