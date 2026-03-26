import React, { useState, useEffect, useRef } from "react";
import {
  Zap,
  ArrowRight,
  User,
  UserRound,
  Camera,
  RotateCcw,
  Zap as ZapIcon,
  MapPin,
} from "lucide-react";

const CameraModule = ({ onCapture }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let stream = null;
    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 1280, height: 720 },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsReady(true);
        }
      } catch (e) {
        console.error("Camera error:", e);
      }
    };
    start();
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      // Mirrored capture
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0);
      onCapture(canvas.toDataURL("image/jpeg", 0.85));
    }
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden rounded-[3rem] border-4 border-white/10 shadow-2xl">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover scale-x-[-1] brightness-110 contrast-110"
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* HUD Overlays */}
      <div className="absolute inset-0 pointer-events-none border-[30px] border-black/40" />
      <div className="absolute top-10 left-10 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-red-500 font-mono text-xs font-bold animate-pulse">
          <div className="w-2 h-2 rounded-full bg-red-500" /> REC:
          BIO_SYNC_ACTIVE
        </div>
        <div className="text-white/40 font-mono text-[10px]">
          MODE: IDENTITY_SCAN_V2.5
        </div>
      </div>

      {/* Reticle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-72 h-72 border-2 border-dashed border-cyan-500/40 rounded-full flex items-center justify-center relative">
          <div className="absolute inset-0 bg-cyan-500/5 rounded-full" />
          <div className="w-full h-1 bg-cyan-500/30 animate-[scan_2s_infinite]" />
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 flex justify-center">
        <button
          onClick={capture}
          className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center bg-white/10 backdrop-blur-md hover:scale-110 active:scale-95 transition-all shadow-2xl"
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <Camera className="text-black" size={32} />
          </div>
        </button>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(-140px); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(140px); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default CameraModule;
