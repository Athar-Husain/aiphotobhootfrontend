import {
  Zap,
  ArrowRight,
  User,
  UserRound,
  Camera,
  RotateCcw,
  RefreshCw,
  Check,
  Dumbbell,
  Trophy,
  Droplets,
  Music,
  QrCode,
  Activity,
  Smartphone,
  Shield,
  Sparkles,
  Zap as ZapIcon,
  MapPin,
} from "lucide-react";

export const EnergyInput = ({
  icon: Icon,
  placeholder,
  value,
  onChange,
  type = "text",
}) => (
  <div className="relative w-full group">
    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-[#0000f0] group-focus-within:scale-110 transition-all">
      <Icon size={24} />
    </div>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-white/5 border-2 border-white/10 rounded-[1.5rem] py-4 pl-16 pr-6 text-white text-lg placeholder:text-white/20 focus:outline-none focus:border-[#0000f0] focus:bg-white/10 transition-all backdrop-blur-xl"
    />
  </div>
);
