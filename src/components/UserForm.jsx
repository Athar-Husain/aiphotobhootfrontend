import React from "react";
import { EnergyButton } from "./EnergyButton";
import { User, Smartphone, MapPin } from "lucide-react";

const InputField = ({ icon: Icon, ...props }) => (
  <div className="relative">
    <Icon className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30" />
    <input
      {...props}
      className="w-full h-[64px] bg-white/5 border border-white/10 rounded-2xl pl-16 pr-8 
      focus:outline-none focus:border-blue-500 transition-all 
      font-bold tracking-wider text-center placeholder:text-white/30"
    />
  </div>
);

const UserForm = ({ userData, setUserData, setStep }) => {
  return (
    <div className="w-full max-w-xl mx-auto bg-white/5 backdrop-blur-3xl p-10 rounded-[3rem] border border-white/10 animate-in slide-in-from-bottom-10 shadow-2xl flex flex-col items-center text-center gap-8">
      {/* HEADER */}
      <h3 className="text-3xl font-black italic uppercase tracking-tighter">
        Register Profile
      </h3>

      {/* FORM */}
      <div className="w-full space-y-6">
        {/* NAME */}
        <InputField
          icon={User}
          type="text"
          placeholder="NAME"
          value={userData.name}
          onChange={(e) =>
            setUserData({
              ...userData,
              name: e.target.value.toUpperCase(),
            })
          }
        />

        {/* PHONE */}
        <InputField
          icon={Smartphone}
          type="tel"
          placeholder="NUMBER"
          value={userData.phone}
          onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
        />

        {/* CITY */}
        <InputField
          icon={MapPin}
          type="text"
          placeholder="CITY"
          value={userData.city}
          onChange={(e) => setUserData({ ...userData, city: e.target.value })}
        />

        {/* BUTTON */}
        <EnergyButton
          onClick={() => setStep(3)}
          variant="blue"
          className="w-full h-[64px]"
          disabled={!userData.name || !userData.phone}
        >
          Register
        </EnergyButton>
      </div>
    </div>
  );
};

export default UserForm;
