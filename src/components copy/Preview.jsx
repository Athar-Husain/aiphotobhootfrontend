import React from "react";
import { EnergyButton } from "./EnergyButton";
import { Check, RotateCcw } from "lucide-react";

const Preview = ({ photo, setStep }) => {
  return (
    <div className="w-full max-w-xl flex flex-col items-center animate-in fade-in duration-500">
      <h3 className="text-3xl font-black italic uppercase mb-8 tracking-tighter">
        Looking Good
      </h3>

      <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden border-4 border-white/10 mb-10 shadow-2xl">
        <img src={photo} className="w-full h-full object-cover" alt="Preview" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-8">
          <div className="px-4 py-2 bg-blue-600 rounded-full text-xs font-black tracking-widest flex items-center gap-2">
            <Check size={14} /> IMAGE_LOCKED_SECURE
          </div>
        </div>
      </div>

      <div className="flex gap-4 w-full px-6">
        {/* RETAKE */}
        <EnergyButton
          onClick={() => setStep(4)}
          variant="blue"
          icon={RotateCcw}
          className="flex-1 !px-4"
        >
          Retake
        </EnergyButton>

        {/* CONFIRM */}
        <EnergyButton
          onClick={() => setStep(6)}
          variant="orange"
          icon={Check}
          className="flex-1 !px-4"
        >
          Confirm
        </EnergyButton>
      </div>
    </div>
  );
};

export default Preview;
