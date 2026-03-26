import React from "react";

const ThemeSelect = ({ THEMES, startProcessing }) => {
  return (
    <div className="flex flex-col items-center animate-in fade-in duration-500">
      <h3 className="text-4xl font-black italic uppercase mb-10 tracking-tighter text-center">
        Select Yours
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {THEMES.map((t) => (
          <button
            key={t.id}
            onClick={() => startProcessing(t.id)}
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
