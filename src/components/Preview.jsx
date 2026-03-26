import React from "react";
import { EnergyButton } from "./EnergyButton";
import { RotateCcw, Check } from "lucide-react";

const Preview = ({ photo, setStep }) => {
  return (
    <div className="w-full max-w-xl flex flex-col items-center animate-in fade-in duration-500">
      <h3 className="text-3xl font-black italic uppercase mb-8 tracking-tighter">
        Looking Good
      </h3>
      <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden border-4 border-white/10 mb-10 shadow-2xl">
        <img src={photo} className="w-full h-full object-cover" alt="Preview" />
      </div>
      <div className="flex gap-4 w-full px-6">
        <EnergyButton
          onClick={() => setStep(4)}
          variant="blue"
          icon={RotateCcw}
          className="flex-1 !px-4"
        >
          Retake
        </EnergyButton>
        <EnergyButton
          onClick={() => setStep(6)}
          variant="orange"
          icon={Check}
          className="flex-1 !px-4"
        >
          Next: Select Theme
        </EnergyButton>
      </div>
    </div>
  );
};

export default Preview;
