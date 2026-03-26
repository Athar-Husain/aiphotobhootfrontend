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

// --- Brand System ---
export const BRAND = {
  orange: "#ff8c00",
  blue: "#0000f0",
  cyan: "#00f2ff",
  dark: "#050510",
  white: "#ffffff",
};

export const GLOWS = {
  orange: "0 0 20px rgba(255, 140, 0, 0.6), 0 0 40px rgba(255, 140, 0, 0.3)",
  blue: "0 0 20px rgba(0, 0, 240, 0.6), 0 0 40px rgba(0, 0, 240, 0.3)",
};

export const THEMES = [
  {
    id: "fitness",
    name: "Fitness Expert",
    icon: Dumbbell,
    color: BRAND.orange,
    desc: "Peak Physical Performance",
  },
  {
    id: "sports",
    name: "Sport Expert",
    icon: Trophy,
    color: BRAND.blue,
    desc: "Elite Athletic Agility",
  },
  {
    id: "hydration",
    name: "Hydration Expert",
    icon: Droplets,
    color: BRAND.cyan,
    desc: "Limitless Energy Flow",
  },
  {
    id: "nightlife",
    name: "Party High-Drated",
    icon: Music,
    color: "#bc13fe",
    desc: "Futuristic Energy",
  },
];
