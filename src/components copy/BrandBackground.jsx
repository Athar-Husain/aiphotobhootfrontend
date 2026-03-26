export const BrandBackground = () => (
  <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#020208]">
    <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-[#ff8c00] opacity-[0.15] blur-[160px] animate-pulse" />
    <div
      className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-[#0000f0] opacity-[0.15] blur-[160px] animate-pulse"
      style={{ animationDelay: "2s" }}
    />
    <div
      className="absolute inset-0 opacity-[0.05]"
      style={{
        backgroundImage:
          "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff8c00]/40 to-transparent absolute top-0 left-0 animate-[scan-v_8s_linear_infinite]" />
    </div>
    <style>{`
      @keyframes scan-v { 0% { top: 0% } 100% { top: 100% } }
      @keyframes scan-h { 0% { left: 0% } 100% { left: 100% } }
    `}</style>
  </div>
);
