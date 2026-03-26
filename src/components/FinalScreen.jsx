import React from "react";
import { RefreshCw } from "lucide-react";
import { EnergyButton } from "./EnergyButton";
import { QRCodeSVG } from "qrcode.react"; // ✅ correct import

const FinalScreen = ({ generatedImage, reset }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center gap-10 animate-in zoom-in fade-in duration-1000">
      {/* IMAGE */}
      <div className="relative group w-full max-w-[320px]">
        <div className="absolute -inset-10 bg-blue-500/20 blur-[80px] rounded-full" />
        <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden border-8 border-white/10 bg-zinc-950 shadow-2xl">
          <img
            src={generatedImage}
            className="w-full h-full object-cover brightness-110 contrast-125 saturate-150"
            alt="Generated Avatar"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/400x600?text=Avatar+Ready";
            }}
          />
        </div>
      </div>

      {/* QR */}
      <h3 className="text-2xl font-black italic uppercase tracking-tighter">
        Scan Qr to download image
      </h3>
      <div className="bg-white p-4 rounded-2xl shadow-xl">
        <QRCodeSVG value={generatedImage} size={140} />
      </div>

      {/* BUTTON */}
      <EnergyButton onClick={reset} variant="orange" icon={RefreshCw}>
        Start New
      </EnergyButton>
    </div>
  );
};

export default FinalScreen;
