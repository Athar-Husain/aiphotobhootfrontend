import React from "react";
import { Activity } from "lucide-react";
import { EnergyButton } from "./EnergyButton";

const Landing = ({ setStep }) => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center animate-in fade-in zoom-in duration-700 text-center">
        {/* ICON */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-10 bg-orange-500/20 blur-3xl rounded-full group-hover:bg-orange-500/40 transition-all duration-500" />

          <Activity
            size={100}
            className="text-orange-500 relative animate-[pulse_3s_infinite]"
          />
        </div>

        {/* LOGO */}
        <img
          src="./logo.png"
          className="w-[300px] h-[300px] object-contain transition-transform duration-300 group-hover:scale-110"
          alt="Logo"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300?text=Fast&Up+Logo";
          }}
        />

        {/* TEXT */}
        <p className="text-white/40 tracking-[0.4em] uppercase font-bold text-xs mt-4 mb-12">
          PEAK PERFORMANCE SYNTHESIZER
        </p>

        {/* BUTTON */}
        <EnergyButton
          onClick={() => setStep(2)}
          variant="orange"
          className="px-16 py-8"
        >
          Start
        </EnergyButton>
      </div>
    </div>
  );
};

export default Landing;
