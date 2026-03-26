import React from "react";
import { User, UserRound } from "lucide-react";

const Gender = ({ setGender, setStep }) => {
  return (
    <div className="flex flex-col items-center animate-in fade-in duration-500">
      <h3 className="text-4xl font-black italic uppercase mb-12 tracking-tighter">
        Select Gender
      </h3>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-3xl px-4">
        {/* MALE */}
        <button
          onClick={() => {
            setGender("male");
            setStep(4);
          }}
          className="flex-1 bg-white/5 border border-white/10 rounded-[2.5rem] p-10 hover:bg-blue-600/20 hover:border-blue-500 transition-all group aspect-square flex flex-col items-center justify-center"
        >
          <User
            size={80}
            className="text-blue-500 group-hover:scale-110 transition-transform mb-4"
          />
          <div className="text-xl font-black italic tracking-tighter">MALE</div>
        </button>

        {/* FEMALE */}
        <button
          onClick={() => {
            setGender("female");
            setStep(4);
          }}
          className="flex-1 bg-white/5 border border-white/10 rounded-[2.5rem] p-10 hover:bg-orange-600/20 hover:border-orange-500 transition-all group aspect-square flex flex-col items-center justify-center"
        >
          <UserRound
            size={80}
            className="text-orange-500 group-hover:scale-110 transition-transform mb-4"
          />
          <div className="text-xl font-black italic tracking-tighter">
            FEMALE
          </div>
        </button>
      </div>
    </div>
  );
};

export default Gender;
