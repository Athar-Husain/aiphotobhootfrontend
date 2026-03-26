import React from "react";
import { EnergyButton } from "./EnergyButton";

const ThemeSelect = ({
  THEMES,
  setTheme,
  setStep,
  photo,
  userData,
  gender,
  setGeneratedImage,
}) => {
  const handleSelect = async (selectedTheme) => {
    setTheme(selectedTheme);
    setStep(7); // go to processing

    // send to backend
    try {
      const blob = await fetch(photo).then((res) => res.blob());
      const formData = new FormData();
      formData.append("image", blob, "photo.jpg");
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("city", userData.city);
      formData.append("gender", gender);
      formData.append("theme", selectedTheme);

      const res = await fetch(`${process.env.REACT_APP_API_URL}/generate`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      setGeneratedImage(data.data.generatedImage);

      setStep(8); // go to final
    } catch (err) {
      console.error(err);
      alert("Failed to generate avatar.");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => handleSelect(t.id)}
          className="flex items-center gap-6 bg-white/5 border border-white/10 p-6 rounded-[2rem] text-left hover:scale-[1.02] transition-all"
        >
          <div
            className="p-4 rounded-xl bg-black/40"
            style={{ color: t.color }}
          >
            <t.icon size={36} />
          </div>
          <div>
            <h4 className="text-2xl font-black italic uppercase tracking-tighter">
              {t.name}
            </h4>
            <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase">
              {t.desc}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ThemeSelect;
