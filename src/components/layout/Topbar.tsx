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

const TAB_TITLES: Record<AppTab, [string, string]> = {
  dashboard: [
    'Field Command Center',
    'Real-time microclimate telemetry & 48–72h pathogen incubation evaluation'
  ],
  forecaster: [
    '72-Hour Incubation Forecaster',
    'Projected spore germination trajectory & hourly humidity risk'
  ],
  knowledge: [
    'Krishi Vidyapeeth Knowledge Base',
    'Digitized university disease-weather correlation matrices'
  ],
  iot: [
    'IoT Fleet & Hardware Lab',
    'ESP32 canopy node diagnostics, wiring pinout & ₹1,200 BOM'
  ],
  planner: [
    'Preventive Spray & Dosage Planner',
    'Acreage biocontrol vs. preventive contact spray calculator'
  ],
  alerts: [
    'WhatsApp / SMS Dispatch & ROI Log',
    'Vernacular farmer advisory preview & seasonal input savings ledger'
  ],
  admin: [
    'KVK Crop & Rule Builder',
    'Add new plant profiles and Krishi Vidyapeeth meteorological thresholds'
  ]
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
  const [title, subtitle] = TAB_TITLES[activeTab];

  return (
    <header className="min-h-[64px] bg-white border-b border-borderline px-6 py-2.5 flex items-center justify-between gap-4 flex-wrap">
      <div>
        <h1 className="text-[18px] font-bold">{title}</h1>
        <p className="text-xs text-[#526058]">{subtitle}</p>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        <div className="flex items-center gap-1.5 bg-stonebg border border-[#CBD2C5] rounded-md px-2.5 py-1">
          <label className="text-xs font-semibold text-[#526058]">Plot:</label>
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
          <label className="text-xs font-semibold text-[#526058]">Crop:</label>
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
