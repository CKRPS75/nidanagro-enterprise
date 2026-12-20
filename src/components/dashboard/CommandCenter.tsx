import React from 'react';
import {
  CropProfile,
  DataIngestionMode,
  DiseaseThresholdRule,
  Language,
  TelemetryReading
} from '../../types/agronomy';
import { evaluatePathogenRisk } from '../../utils/riskEngine';
import { buildAdvisorySpeechText, useSpeechAdvisory } from '../../hooks/useSpeechAdvisory';
import { ListenAdvisoryButton } from '../common/ListenAdvisoryButton';

interface CommandCenterProps {
  crop: CropProfile;
  rules: DiseaseThresholdRule[];
  telemetry: TelemetryReading;
  onUpdateTelemetry: (next: TelemetryReading) => void;
  dataMode: DataIngestionMode;
  onChangeDataMode: (mode: DataIngestionMode) => void;
  apiBannerText: string | null;
  sprayWindowSummary?: string;
  lang: Language;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({
  crop,
  rules,
  telemetry,
  onUpdateTelemetry,
  dataMode,
  onChangeDataMode,
  apiBannerText,
  sprayWindowSummary,
  lang
}) => {
  const { status: speechStatus, activeId, speak, stop } = useSpeechAdvisory(`${lang}-${crop.id}`);
  const applyPreset = (type: 'normal' | 'moderate' | 'outbreak') => {
    onChangeDataMode('iot');
    if (type === 'normal') onUpdateTelemetry({ temp: 31.5, rh: 54, wet: 0.5, wind: 14.0 });
    if (type === 'moderate') onUpdateTelemetry({ temp: 25.0, rh: 82, wet: 4.5, wind: 6.5 });
    if (type === 'outbreak') onUpdateTelemetry({ temp: 23.8, rh: 91, wet: 8.5, wind: 3.5 });
  };

  return (
    <div className="p-6 max-w-[1280px]">
      {/* Control Bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
        <div className="inline-flex bg-white border border-[#CBD2C5] rounded-md p-1">
          <button
            onClick={() => onChangeDataMode('iot')}
            className={`px-3 py-1.5 rounded text-xs font-semibold ${
              dataMode === 'iot' ? 'bg-forest text-white' : 'text-[#526058]'
            }`}
          >
            ESP32 Canopy Node (Edge)
          </button>
          <button
            onClick={() => onChangeDataMode('api')}
            className={`px-3 py-1.5 rounded text-xs font-semibold ${
              dataMode === 'api' ? 'bg-forest text-white' : 'text-[#526058]'
            }`}
          >
            Open-Meteo Weather API (Live)
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="tabular-mono text-[11px] font-semibold uppercase text-[#526058]">
            Simulate:
          </span>
          <button
            onClick={() => applyPreset('normal')}
            className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            Clear Dry Day
          </button>
          <button
            onClick={() => applyPreset('moderate')}
            className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            Morning Dew
          </button>
          <button
            onClick={() => applyPreset('outbreak')}
            className="px-3 py-1.5 bg-white border border-red-300 text-red-700 rounded-md text-xs font-semibold hover:bg-red-50"
          >
            Fungal Storm (72h Alert)
          </button>
        </div>
      </div>

      {/* Telemetry Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>Canopy Temperature</span>
            <span className="tabular-mono text-[11px]">DHT22</span>
          </div>
          <div className="tabular-mono text-2xl font-bold mb-2.5">
            {telemetry.temp.toFixed(1)}°C
          </div>
          <input
            type="range"
            min={10}
            max={42}
            step={0.2}
            value={telemetry.temp}
            onChange={(e) =>
              onUpdateTelemetry({ ...telemetry, temp: parseFloat(e.target.value) })
            }
            className="w-full accent-[#134E3A] mb-1.5"
          />
          <div className="flex justify-between tabular-mono text-[10.5px] text-[#526058]">
            <span>10°C</span>
            <span>Optimal: 20–28°C</span>
            <span>42°C</span>
          </div>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>Canopy Relative Humidity</span>
            <span className="tabular-mono text-[11px]">RH %</span>
          </div>
          <div className="tabular-mono text-2xl font-bold mb-2.5">{telemetry.rh}%</div>
          <input
            type="range"
            min={30}
            max={100}
            step={1}
            value={telemetry.rh}
            onChange={(e) =>
              onUpdateTelemetry({ ...telemetry, rh: parseInt(e.target.value, 10) })
            }
            className="w-full accent-[#134E3A] mb-1.5"
          />
          <div className="flex justify-between tabular-mono text-[10.5px] text-[#526058]">
            <span>30%</span>
            <span>Critical: &gt;85%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>Leaf Wetness Duration</span>
            <span className="tabular-mono text-[11px]">DEW HRS</span>
          </div>
          <div className="tabular-mono text-2xl font-bold mb-2.5">
            {telemetry.wet.toFixed(1)} hrs
          </div>
          <input
            type="range"
            min={0}
            max={18}
            step={0.5}
            value={telemetry.wet}
            onChange={(e) =>
              onUpdateTelemetry({ ...telemetry, wet: parseFloat(e.target.value) })
            }
            className="w-full accent-[#134E3A] mb-1.5"
          />
          <div className="flex justify-between tabular-mono text-[10.5px] text-[#526058]">
            <span>0h</span>
            <span>Trigger: &ge;6h</span>
            <span>18h</span>
          </div>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>Canopy Wind Speed</span>
            <span className="tabular-mono text-[11px]">ANEMO / API</span>
          </div>
          <div className="tabular-mono text-2xl font-bold mb-2.5">
            {telemetry.wind.toFixed(1)} km/h
          </div>
          <input
            type="range"
            min={0}
            max={35}
            step={0.5}
            value={telemetry.wind}
            onChange={(e) =>
              onUpdateTelemetry({ ...telemetry, wind: parseFloat(e.target.value) })
            }
            className="w-full accent-[#134E3A] mb-1.5"
          />
          <div className="flex justify-between tabular-mono text-[10.5px] text-[#526058]">
            <span>0 km/h</span>
            <span>Stagnant &lt;8</span>
            <span>35 km/h</span>
          </div>
        </div>
      </div>

      {apiBannerText && (
        <div className="mb-5 px-3.5 py-2.5 bg-forest-soft border border-forest-border text-forest rounded-md text-xs font-medium">
          {apiBannerText}
        </div>
      )}

      {/* Pathogen Evaluation Grid */}
      <div className="flex justify-between items-center mb-3.5">
        <h3 className="text-base font-bold">
          Active Pathogen &amp; Pest Risk Evaluation ({lang === 'mr' ? crop.mr : crop.en})
        </h3>
        <span className="tabular-mono text-[11px] font-semibold uppercase text-[#526058]">
          {rules.length} University Models Active
        </span>
      </div>

      {rules.length === 0 ? (
        <div className="bg-white border border-borderline rounded-lg p-6 text-xs text-[#526058]">
          No disease rules registered for this crop yet. Switch to KVK Agronomy Admin to add rules.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rules.map((rule) => {
            const evalRes = evaluatePathogenRisk(rule, telemetry);
            const borderCls =
              evalRes.severity === 'high'
                ? 'border-l-4 border-l-red-700'
                : evalRes.severity === 'medium'
                ? 'border-l-4 border-l-amber-600'
                : 'border-l-4 border-l-forest';

            const badgeCls =
              evalRes.severity === 'high'
                ? 'bg-red-100 text-red-800'
                : evalRes.severity === 'medium'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-forest-soft text-forest';

            const isSpeakingThis = speechStatus === 'speaking' && activeId === rule.id;
            const riskLabelMr =
              evalRes.severity === 'high'
                ? 'उच्च'
                : evalRes.severity === 'medium'
                ? 'मध्यम'
                : 'कमी';
            const defaultSprayWindow =
              lang === 'mr'
                ? telemetry.wind <= 12
                  ? 'सध्या वारा अनुकूल आहे'
                  : 'जोरदार वाऱ्यामुळे फवारणी टाळा'
                : telemetry.wind <= 12
                ? 'Current wind conditions favorable'
                : 'Avoid spraying due to high wind';

            const handleToggleSpeech = () => {
              if (isSpeakingThis) {
                stop();
                return;
              }
              const speechText = buildAdvisorySpeechText({
                lang,
                cropName: lang === 'mr' ? crop.mr : crop.en,
                riskScore: evalRes.score,
                diseaseName: lang === 'mr' ? rule.mr : rule.en,
                riskLevel: lang === 'mr' ? riskLabelMr : evalRes.level,
                recommendedAction: rule.organic,
                sprayWindow: sprayWindowSummary || defaultSprayWindow
              });
              speak(speechText, lang, rule.id);
            };

            return (
              <div
                key={rule.id}
                className={`bg-white border border-borderline rounded-lg p-4.5 p-5 flex flex-col justify-between ${borderCls}`}
              >
                <div>
                  <div className="flex justify-between items-start gap-3 mb-2.5">
                    <div>
                      <h4 className="text-[15px] font-bold">
                        {lang === 'mr' ? `${rule.mr} (${rule.en})` : rule.en}
                      </h4>
                      <div className="text-xs italic text-[#526058]">
                        {rule.sci} • {rule.type}
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded tabular-mono text-[11px] font-bold ${badgeCls}`}>
                      {evalRes.level} ({evalRes.score}%)
                    </span>
                  </div>

                  <div className="bg-stonebg border border-borderline rounded px-2.5 py-2 tabular-mono text-[11px] text-[#526058] mb-3">
                    Threshold: {rule.tMin}–{rule.tMax}°C | RH &ge;{rule.rhMin}% | Dew &ge;{rule.wetMin}h | Lead: {rule.lead}
                  </div>
                </div>

                <div className="border-t border-borderline pt-2.5 text-xs space-y-1.5">
                  <div>
                    <strong>Organic / Biocontrol:</strong> {rule.organic}
                  </div>
                  <div>
                    <strong>Preventive Contact:</strong> {rule.chemical}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <div className="tabular-mono text-[10.5px] uppercase text-[#526058]">
                      Source: {rule.uni}
                    </div>
                    <ListenAdvisoryButton
                      lang={lang}
                      status={speechStatus}
                      isActive={activeId === rule.id}
                      onToggle={handleToggleSpeech}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
