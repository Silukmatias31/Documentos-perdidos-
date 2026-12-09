import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Camera, RefreshCw, RotateCcw, ShieldAlert } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { MIN_SHARPNESS, sharpnessScore } from '@/lib/sharpness';

export type CameraFacing = 'environment' | 'user';

const DOCUMENT_ASPECT = 1.586;
const DOCUMENT_GUIDE_WIDTH = 0.88;
const DOCUMENT_GUIDE_STYLE: CSSProperties = {
  left: `${((1 - DOCUMENT_GUIDE_WIDTH) / 2) * 100}%`,
  top: '50%',
  width: `${DOCUMENT_GUIDE_WIDTH * 100}%`,
  aspectRatio: String(DOCUMENT_ASPECT),
  transform: 'translateY(-50%)',
};

function sourceCrop(
  videoWidth: number,
  videoHeight: number,
  frameWidth: number,
  frameHeight: number,
  shape: 'document' | 'face'
) {
  if (shape === 'face') return { sx: 0, sy: 0, sw: videoWidth, sh: videoHeight };
  const scale = Math.max(frameWidth / videoWidth, frameHeight / videoHeight);
  const offsetX = (frameWidth - videoWidth * scale) / 2;
  const offsetY = (frameHeight - videoHeight * scale) / 2;
  const guideWidth = frameWidth * DOCUMENT_GUIDE_WIDTH;
  const guideHeight = guideWidth / DOCUMENT_ASPECT;
  const guideX = (frameWidth - guideWidth) / 2;
  const guideY = (frameHeight - guideHeight) / 2;
  const sx = Math.max(0, (guideX - offsetX) / scale);
  const sy = Math.max(0, (guideY - offsetY) / scale);
  return {
    sx: Math.floor(sx),
    sy: Math.floor(sy),
    sw: Math.floor(Math.min(videoWidth - sx, guideWidth / scale)),
    sh: Math.floor(Math.min(videoHeight - sy, guideHeight / scale)),
  };
}

interface CameraCaptureProps {
  initialFacing: CameraFacing;
  shape: 'document' | 'face';
  onCapture: (blob: Blob, previewUrl: string) => void;
  captured: { previewUrl: string } | null;
  onRetake: () => void;
  allowSwitch?: boolean;
}

export default function CameraCapture({
  initialFacing,
  shape,
  onCapture,
  captured,
  onRetake,
  allowSwitch = true,
}: CameraCaptureProps) {
  const { t } = useSettings();
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facing, setFacing] = useState<CameraFacing>(initialFacing);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setReady(false);
  }, []);

  useEffect(() => {
    if (captured || attempt > 0) return;
    let cancelled = false;
    navigator.permissions
      ?.query({ name: 'camera' as PermissionName })
      .then((status) => {
        if (!cancelled && status.state === 'granted') setAttempt(1);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [captured, attempt]);

  useEffect(() => {
    if (captured || attempt === 0) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setError(t.cameraUnsupported);
      return;
    }
    let cancelled = false;
    setError(null);
    navigator.mediaDevices
      .getUserMedia({
        video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      })
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play().catch(() => undefined);
        }
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) setError(t.cameraDenied);
      });
    return () => {
      cancelled = true;
      stopStream();
    };
  }, [facing, captured, attempt, stopStream, t.cameraDenied, t.cameraUnsupported]);

  function takePhoto() {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || !video.videoWidth) return;
    const crop = sourceCrop(video.videoWidth, video.videoHeight, frame.clientWidth, frame.clientHeight, shape);
    const canvas = document.createElement('canvas');
    canvas.width = crop.sw;
    canvas.height = crop.sh;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, crop.sw, crop.sh);

    if (sharpnessScore(canvas) < MIN_SHARPNESS) {
      setWarning(t.photoBlocked);
      return;
    }
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setWarning(t.genericError);
          return;
        }
        setWarning(null);
        stopStream();
        onCapture(blob, URL.createObjectURL(blob));
      },
      'image/jpeg',
      0.92
    );
  }

  function retake() {
    onRetake();
  }

  if (captured) {
    return (
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-2xl border border-accent/40 bg-ink-900">
          <img src={captured.previewUrl} alt={t.photoReady} className="h-auto w-full select-none" draggable={false} />
          <span className="absolute left-3 top-3 rounded-full bg-success-500/90 px-3 py-1 text-xs font-semibold text-ink-950">
            {t.photoReady}
          </span>
        </div>
        <button type="button" onClick={retake} className="btn-ghost w-full">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {t.retake}
        </button>
      </div>
    );
  }

  if (!captured && attempt === 0) {
    return (
      <div className="animate-fade-up card flex flex-col items-center gap-5 p-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Camera className="h-8 w-8" aria-hidden="true" />
        </span>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-ink-50">{t.cameraPermissionTitle}</h3>
          <p className="text-sm text-ink-300">{t.cameraPermissionText}</p>
        </div>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary w-full">
          <Camera className="h-4 w-4" aria-hidden="true" />
          {t.cameraAllow}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        ref={frameRef}
        className={`relative overflow-hidden rounded-2xl border border-ink-700 bg-black select-none ${
          shape === 'face' ? 'mx-auto aspect-[3/4] w-full max-w-sm' : 'aspect-[4/3]'
        }`}
      >
        {error ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
            <ShieldAlert className="h-8 w-8 text-warning-400" aria-hidden="true" />
            <p className="text-sm text-ink-200">{error}</p>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              onContextMenu={(e) => e.preventDefault()}
              className="h-full w-full object-cover"
              style={facing === 'user' ? { transform: 'scaleX(-1)' } : undefined}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute border-2 border-accent/70 shadow-[0_0_0_9999px_rgb(0_0_0/0.35)] ${
                shape === 'face' ? 'inset-6 rounded-[50%]' : 'rounded-xl'
              }`}
              style={shape === 'document' ? DOCUMENT_GUIDE_STYLE : undefined}
            >
              <span className="absolute inset-x-0 top-0 h-px animate-scan-line bg-accent shadow-[0_0_12px_rgb(var(--accent))]" />
            </div>
          </>
        )}
      </div>

      {warning && (
        <p role="alert" className="text-sm text-warning-400">
          {warning}
        </p>
      )}

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <button type="button" onClick={takePhoto} disabled={!ready || !!error} className="btn-primary">
          <Camera className="h-5 w-5" aria-hidden="true" />
          {t.capture}
        </button>
        {allowSwitch && (
          <button
            type="button"
            onClick={() => setFacing((f) => (f === 'user' ? 'environment' : 'user'))}
            disabled={!ready}
            aria-label={t.switchCamera}
            title={t.switchCamera}
            className="btn-ghost !px-4"
          >
            <RefreshCw className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
