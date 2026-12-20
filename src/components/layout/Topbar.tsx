import React from 'react';
import { AppTab, CropProfile, FarmPlot, Language } from '../../types/agronomy';

interface TopbarProps {
  activeTab: AppTab;
  plots: FarmPlot[];
  selectedPlotId: string;
  onSelectPlot: (id: string) => void;
  crops: CropProfile[];
  selectedCropId: string;
  onSelectCrop: (id: string) => void;
  lang: Language;
  onToggleLang: () => void;
}

const TAB_TITLES: Record<Language, Record<AppTab, [string, string]>> = {
  en: {
    dashboard: ['Today in your crop', 'Updated just now.'],
    forecaster: ['The next 3 days', 'How the risk is likely to move'],
    knowledge: ['The rules behind every alert', 'Every threshold shows which university it comes from.'],
    iot: ['The sensor node', 'What it is made of, how it is wired, and what it costs. The readings shown are samples.'],
    planner: ['Plan your spray', 'Turn the advice into litres of solution, dose, and cost per acre.'],
    alerts: ['Alerts for your phone', 'A message you can forward, print or read aloud'],
    admin: ['Teach NidanAgro a new crop', 'Add a crop or a disease or pest rule']
  },
  mr: {
    dashboard: ['आज तुमच्या पिकात', 'आत्ताच अद्यतनित केले.'],
    forecaster: ['पुढील ३ दिवस', 'धोका कसा बदलू शकतो ते पहा'],
    knowledge: ['प्रत्येक संदेशामागचे नियम', 'प्रत्येक निकष कोणत्या कृषी विद्यापीठाचा आहे ते पहा.'],
    iot: ['सेन्सर नोड', 'हा कसा बनवला आहे, वायरिंग कशी आहे आणि खर्च किती येतो. येथे दाखवलेले आकडे नमुन्यादाखल आहेत.'],
    planner: ['फवारणी नियोजन', 'सल्ल्याचे रूपांतर लिटर द्रावण, मात्रा आणि एकरी खर्चात करा.'],
    alerts: ['फोनसाठी संदेश', 'पुढे पाठवता, प्रिंट करता किंवा ऐकता येणारा संदेश'],
    admin: ['निदान ॲग्रोला नवीन पीक शिकवा', 'नवीन पीक किंवा रोग व किडीचा नियम जोडा']
  }
};

export const Topbar: React.FC<TopbarProps> = ({
  activeTab,
  plots,
  selectedPlotId,
  onSelectPlot,
  crops,
  selectedCropId,
  onSelectCrop,
  lang,
  onToggleLang
}) => {
  const [title, defaultSubtitle] = TAB_TITLES[lang][activeTab];
  const activeCrop = crops.find((c) => c.id === selectedCropId);
  const activePlot = plots.find((p) => p.id === selectedPlotId);
  const subtitle =
    activeTab === 'dashboard' && activeCrop && activePlot
      ? lang === 'mr'
        ? `${activePlot.name} येथे ${activeCrop.mr}. आत्ताच अद्यतनित केले.`
        : `${activeCrop.en} at ${activePlot.name}. Updated just now.`
      : defaultSubtitle;

  return (
    <header className="min-h-[64px] bg-white border-b border-borderline px-6 py-2.5 flex items-center justify-between gap-4 flex-wrap">
      <div>
        <h1 className="text-[18px] font-bold">{title}</h1>
        <p className="text-xs text-[#526058]">{subtitle}</p>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        <div className="flex items-center gap-1.5 bg-stonebg border border-[#CBD2C5] rounded-md px-2.5 py-1">
          <label className="text-xs font-semibold text-[#526058]">
            {lang === 'mr' ? 'शेत:' : 'Plot:'}
          </label>
          <select
            value={selectedPlotId}
            onChange={(e) => onSelectPlot(e.target.value)}
            className="bg-transparent text-xs font-semibold focus:outline-none"
          >
            {plots.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.lat.toFixed(2)}°N)
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 bg-stonebg border border-[#CBD2C5] rounded-md px-2.5 py-1">
          <label className="text-xs font-semibold text-[#526058]">
            {lang === 'mr' ? 'पीक:' : 'Crop:'}
          </label>
          <select
            value={selectedCropId}
            onChange={(e) => onSelectCrop(e.target.value)}
            className="bg-transparent text-xs font-semibold focus:outline-none"
          >
            {crops.map((c) => (
              <option key={c.id} value={c.id}>
                {lang === 'mr' ? `${c.mr} (${c.en})` : c.en}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={onToggleLang}
          className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md tabular-mono text-xs font-semibold hover:bg-stonesubtle"
        >
          {lang === 'en' ? 'मराठी / EN' : 'EN / मराठी'}
        </button>
      </div>
    </header>
  );
};
