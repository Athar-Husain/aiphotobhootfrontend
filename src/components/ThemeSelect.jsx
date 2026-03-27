import React, { useState } from "react";
import axios from "axios";
import { EnergyButton } from "./EnergyButton";

const ThemeSelect = ({
  THEMES,
  photo,
  userData,
  gender,
  setStep,
  setTheme,
  setGeneratedImage,
}) => {
  const [loading, setLoading] = useState(false);

  const startProcessing = async (selectedTheme) => {
    if (!photo) return alert("Photo not found!");
    setTheme(selectedTheme);
    setStep(7); // Move to Processing

    try {
      setLoading(true);

      // Prepare form data for backend
      const formData = new FormData();
      formData.append("image", dataURLtoFile(photo, "avatar.jpg")); // photo is a base64 URL
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("city", userData.city);
      formData.append("gender", gender);
      formData.append("theme", selectedTheme);

      //   const res = await axios.post(
      //     `${import.meta.env.VITE_API_URL}/api/avatar/generate`,
      //     formData,
      const res = await axios.post(
        `https://lightgoldenrodyellow-opossum-165218.hostingersite.com/api/avatar/generate`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (e) => {
            const percent = Math.round((e.loaded / e.total) * 100);
            console.log("Upload progress:", percent);
          },
        },
      );

      const generatedUrl = res.data.data.generatedImage;
      setGeneratedImage(generatedUrl); // Save to show on FinalScreen
      setStep(8); // Move to Final
    } catch (err) {
      console.error(err);
      alert("Error generating avatar!");
    } finally {
      setLoading(false);
    }
  };

  // Helper: convert base64 URL to File
  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) u8arr[n] = bstr.charCodeAt(n);

    return new File([u8arr], filename, { type: mime });
  };

  return (
    <div className="flex flex-col items-center animate-in fade-in duration-500">
      <h3 className="text-4xl font-black italic uppercase mb-10 tracking-tighter text-center">
        Select Your Theme
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {THEMES.map((t) => (
          <button
            key={t.id}
            onClick={() => startProcessing(t.id)}
            disabled={loading}
            className="flex items-center gap-6 bg-white/5 border border-white/10 p-6 rounded-[2rem] text-left hover:scale-[1.02] active:scale-95 transition-all group overflow-hidden relative"
          >
            <div
              className="p-4 rounded-xl bg-black/40 group-hover:rotate-12 transition-transform"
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
    </div>
  );
};

export default ThemeSelect;
