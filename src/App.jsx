import React, { useState } from "react";
import { BRAND, THEMES } from "./utils/Utils";
import Landing from "./components/Landing";
import UserForm from "./components/UserForm";
import Gender from "./components/Gender";
import CameraModule from "./components/CameraModule";
import Preview from "./components/Preview";
import ThemeSelect from "./components/ThemeSelect";
import Processing from "./components/Processing";
import FinalScreen from "./components/FinalScreen";
import { BrandBackground } from "./components/BrandBackground";

export default function App() {
  const [step, setStep] = useState(1); // steps 1-8
  const [userData, setUserData] = useState({ name: "", phone: "", city: "" });
  const [gender, setGender] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [theme, setTheme] = useState(null);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);

  const reset = () => {
    setStep(1);
    setUserData({ name: "", phone: "", city: "" });
    setGender(null);
    setPhoto(null);
    setTheme(null);
    setGeneratedImage(null);
    setLoadingMsg("");
  };

  return (
    <div className="fixed inset-0 text-white font-sans select-none overflow-hidden">
      <BrandBackground />
      {/* Header */}
      <div className="absolute top-0 inset-x-0 h-24 flex items-center justify-center z-50">
        <img
          src="./logo1.png"
          className="h-[100px] object-contain"
          alt="Logo"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300?text=Fast&Up+Logo";
          }}
          onClick={reset}
        />
      </div>

      <main className="h-full flex flex-col items-center justify-center p-6">
        {step === 1 && <Landing setStep={setStep} />}
        {step === 2 && (
          <UserForm
            userData={userData}
            setUserData={setUserData}
            setStep={setStep}
          />
        )}
        {step === 3 && <Gender setGender={setGender} setStep={setStep} />}
        {step === 4 && (
          <div className="w-full max-w-4xl h-[550px] animate-in zoom-in duration-700">
            <CameraModule
              onCapture={(img) => {
                setPhoto(img);
                setStep(5);
              }}
            />
          </div>
        )}
        {step === 5 && <Preview photo={photo} setStep={setStep} />}
        {/* SCREEN 6: THEME */}
        {step === 6 && (
          <ThemeSelect
            THEMES={THEMES}
            photo={photo}
            userData={userData}
            gender={gender}
            setStep={setStep}
            setTheme={setTheme}
            setGeneratedImage={setGeneratedImage} // add state in App.js
          />
        )}
        {/* {step === 7 && <Processing photo={photo} loadingMsg={loadingMsg} />} */}
        {step === 7 && <Processing photo={photo} loadingMsg={loadingMsg} />}
        {step === 8 && (
          <FinalScreen generatedImage={generatedImage} reset={reset} />
        )}
      </main>

      {/* Footer */}
      <div className="absolute bottom-6 inset-x-0 flex justify-center opacity-30 pointer-events-none">
        <div className="flex items-center gap-6 text-[8px] font-black uppercase tracking-[0.5em]">
          <span>Fast&Up Labs</span>
          <div className="w-1 h-1 rounded-full bg-white" />
          <span>AI Research</span>
          <div className="w-1 h-1 rounded-full bg-white" />
          <span>2026</span>
        </div>
      </div>
    </div>
  );
}
