import { useEffect, useRef, useState } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_090628_7052d8a6-a094-4341-a4a2-ad58493a67a9.mp4';

const CAPTURE_WIDTH = 960;
const FRAME_INTERVAL = 1000 / 30;

// requestVideoFrameCallback isn't in TS's DOM lib yet; describe just enough of it locally.
type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: (now: number, metadata: unknown) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

/**
 * Plays the source video once, capturing every frame to an offscreen canvas.
 * Once the video ends, swaps to a <canvas> that ping-pongs (boomerangs)
 * through the captured frames forever at 30fps.
 */
export default function BoomerangVideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLCanvasElement[]>([]);
  const lastTimeRef = useRef(-1);
  const activeRef = useRef(false);
  const rvfcHandleRef = useRef<number | null>(null);
  const rafHandleRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  // Capture phase: play the source video once and grab every frame it presents.
  useEffect(() => {
    const video = videoRef.current as VideoWithFrameCallback | null;
    if (!video) return;

    const captureFrame = () => {
      if (video.currentTime === lastTimeRef.current) return; // dedupe by currentTime
      lastTimeRef.current = video.currentTime;

      const vw = video.videoWidth;
      const vh = video.videoHeight;
      if (!vw || !vh) return;

      const w = Math.min(CAPTURE_WIDTH, vw);
      const h = Math.round((vh / vw) * w);

      const offscreen = document.createElement('canvas');
      offscreen.width = w;
      offscreen.height = h;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, w, h);
      framesRef.current.push(offscreen);
    };

    const rvfc = video.requestVideoFrameCallback?.bind(video);

    const rvfcLoop = () => {
      if (!activeRef.current || !rvfc) return;
      captureFrame();
      rvfcHandleRef.current = rvfc(rvfcLoop);
    };

    const rafLoop = () => {
      if (!activeRef.current) return;
      captureFrame();
      rafHandleRef.current = requestAnimationFrame(rafLoop);
    };

    const stopCapture = () => {
      activeRef.current = false;
      if (rvfcHandleRef.current !== null) {
        video.cancelVideoFrameCallback?.(rvfcHandleRef.current);
        rvfcHandleRef.current = null;
      }
      if (rafHandleRef.current !== null) {
        cancelAnimationFrame(rafHandleRef.current);
        rafHandleRef.current = null;
      }
    };

    const handlePlay = () => {
      activeRef.current = true;
      if (rvfc) {
        rvfcHandleRef.current = rvfc(rvfcLoop);
      } else {
        rafHandleRef.current = requestAnimationFrame(rafLoop);
      }
    };

    const handleEnded = () => {
      stopCapture();
      if (framesRef.current.length > 0) setReady(true);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
      stopCapture();
    };
  }, []);

  // Playback phase: ping-pong (boomerang) through the captured frames forever.
  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const frames = framesRef.current;
    if (!canvas || frames.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = frames[0].width;
    canvas.height = frames[0].height;

    let index = 0;
    let direction = 1;

    const draw = () => {
      ctx.drawImage(frames[index], 0, 0);
      if (index >= frames.length - 1) direction = -1;
      else if (index <= 0) direction = 1;
      index += direction;
    };

    draw();
    const id = window.setInterval(draw, FRAME_INTERVAL);
    return () => window.clearInterval(id);
  }, [ready]);

  return (
    <div className="absolute inset-0 z-0 scale-[1.15] origin-top overflow-hidden">
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        autoPlay
        className="w-full h-full object-cover object-top"
        style={{ display: ready ? 'none' : 'block' }}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover object-top"
        style={{ display: ready ? 'block' : 'none' }}
      />
    </div>
  );
}
