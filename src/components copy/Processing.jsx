import React from "react";

const Processing = ({ photo, loadingMsg }) => {
  return (
    <div className="flex flex-col items-center animate-in fade-in duration-300">
      <div className="relative w-64 h-64 mb-12">
        <div className="absolute inset-0 border-4 border-dashed border-blue-500/20 rounded-full animate-[spin_10s_linear_infinite]" />
        <div className="absolute inset-4 border-4 border-orange-500 rounded-full animate-[spin_3s_linear_infinite] border-t-transparent" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-white/20">
            <img
              src={photo}
              className="w-full h-full object-cover grayscale blur-sm opacity-50"
              alt="processing"
            />
          </div>
        </div>
      </div>

      <h3 className="text-3xl font-black italic uppercase tracking-widest text-center animate-pulse text-orange-500">
        {loadingMsg || "INITIALIZING..."}
      </h3>
    </div>
  );
};

export default Processing;
