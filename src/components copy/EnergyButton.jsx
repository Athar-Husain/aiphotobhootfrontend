import { BRAND, GLOWS } from "../utils/Utils";

export const EnergyButton = ({
  onClick,
  children,
  variant = "orange",
  icon: Icon,
  className = "",
  disabled = false,
  pulse = false,
  type = "button",
}) => {
  const isOrange = variant === "orange";
  const color = isOrange ? BRAND.orange : BRAND.blue;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group relative flex items-center justify-center gap-4 px-10 py-6 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.05] active:scale-95 disabled:opacity-50 disabled:grayscale ${pulse ? "animate-pulse" : ""} ${className}`}
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        border: `1px solid ${color}66`,
        boxShadow: isOrange ? GLOWS.orange : GLOWS.blue,
      }}
    >
      <div
        className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 opacity-20"
        style={{ backgroundColor: color }}
      />
      {Icon && (
        <Icon className="w-6 h-6 relative z-10" style={{ color: "#fff" }} />
      )}
      <span className="relative z-10 text-white font-black italic uppercase tracking-[0.2em] text-lg">
        {children}
      </span>
    </button>
  );
};
