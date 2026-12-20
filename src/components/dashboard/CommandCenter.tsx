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
            {lang === 'mr' ? 'माझ्या सेन्सरवरून' : 'From my sensor'}
          </button>
          <button
            onClick={() => onChangeDataMode('api')}
            className={`px-3 py-1.5 rounded text-xs font-semibold ${
              dataMode === 'api' ? 'bg-forest text-white' : 'text-[#526058]'
            }`}
          >
            {lang === 'mr' ? 'थेट हवामानावरून' : 'From live weather'}
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="tabular-mono text-[11px] font-semibold uppercase text-[#526058]">
            {lang === 'mr' ? 'स्थिती तपासा' : 'Try a scenario'}
          </span>
          <button
            onClick={() => applyPreset('normal')}
            className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            {lang === 'mr' ? 'कोरडा, स्वच्छ दिवस' : 'Dry, clear day'}
          </button>
          <button
            onClick={() => applyPreset('moderate')}
            className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            {lang === 'mr' ? 'सकाळचे दव' : 'Morning dew'}
          </button>
          <button
            onClick={() => applyPreset('outbreak')}
            className="px-3 py-1.5 bg-white border border-red-300 text-red-700 rounded-md text-xs font-semibold hover:bg-red-50"
          >
            {lang === 'mr' ? 'बुरशीचे वादळ' : 'Fungal storm'}
          </button>
        </div>
      </div>

      {/* Telemetry Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>{lang === 'mr' ? 'तापमान' : 'Temperature'}</span>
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
          <p className="text-[11px] text-[#526058] leading-snug">
            {lang === 'mr'
              ? 'पिकातील तापमान. अनेक बुरशी २० ते २८°C मध्ये वेगाने वाढतात.'
              : 'Temperature inside the crop. Many fungi grow best between 20 and 28°C.'}
          </p>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>{lang === 'mr' ? 'आर्द्रता' : 'Humidity'}</span>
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
          <p className="text-[11px] text-[#526058] leading-snug">
            {lang === 'mr'
              ? 'पिकातील आर्द्रता. ८५% पेक्षा जास्त झाल्यावर धोका सुरू होतो.'
              : 'Humidity inside the crop. Above 85% is where trouble starts.'}
          </p>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>{lang === 'mr' ? 'पानांवरील ओलावा' : 'Leaf wetness'}</span>
            <span className="tabular-mono text-[11px]">
              {lang === 'mr' ? 'दव तास' : 'DEW HRS'}
            </span>
          </div>
          <div className="tabular-mono text-2xl font-bold mb-2.5">
            {telemetry.wet.toFixed(1)} {lang === 'mr' ? 'तास' : 'hrs'}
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
          <p className="text-[11px] text-[#526058] leading-snug">
            {lang === 'mr'
              ? 'पाने किती तास ओली राहिली. ६ तास किंवा जास्त ही धोक्याची खूण आहे.'
              : 'Hours the leaves stayed wet. Six hours or more is a warning sign.'}
          </p>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-4">
          <div className="flex justify-between text-xs text-[#526058] mb-1">
            <span>{lang === 'mr' ? 'वारा' : 'Wind'}</span>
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
          <p className="text-[11px] text-[#526058] leading-snug">
            {lang === 'mr'
              ? 'पिकातील वारा. ८ km/h पेक्षा कमी शांत वारा आर्द्रता साठवून ठेवतो.'
              : 'Wind in the crop. Still air, under 8 km/h, traps moisture.'}
          </p>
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
          {lang === 'mr'
            ? `सध्या तुमच्या ${crop.mr} पिकावर कोणता धोका येऊ शकतो`
            : `What could hit your ${crop.en} right now`}
        </h3>
        <span className="tabular-mono text-[11px] font-semibold uppercase text-[#526058]">
          {lang === 'mr'
            ? `${rules.length} रोग व किडींची तपासणी`
            : `${rules.length} diseases and pests tracked`}
        </span>
      </div>

      {rules.length === 0 ? (
        <div className="bg-white border border-borderline rounded-lg p-6 text-xs text-[#526058]">
          {lang === 'mr'
            ? 'या पिकासाठी अद्याप कोणतेही रोग नियम जोडलेले नाहीत. KVK तज्ज्ञांना नियम जोडण्यास सांगा.'
            : 'We do not track any diseases for this crop yet. Ask your KVK expert to add some.'}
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
                      {lang === 'mr' ? riskLabelMr : evalRes.level} ({evalRes.score}%)
                    </span>
                  </div>

                  <div className="bg-stonebg border border-borderline rounded px-2.5 py-2 text-xs text-[#141A17] mb-3">
                    {lang === 'mr'
                      ? evalRes.severity === 'high'
                        ? 'आजच उपाय करा. पुढील २ ते ३ दिवसात प्रादुर्भाव होण्याची शक्यता आहे.'
                        : evalRes.severity === 'medium'
                        ? 'धोका वाढत आहे. फवारणीची तयारी ठेवा.'
                        : 'सध्या शांतता आहे. फक्त लक्ष ठेवा.'
                      : evalRes.severity === 'high'
                      ? 'Act today. This can take hold within the next 2 to 3 days.'
                      : evalRes.severity === 'medium'
                      ? 'Conditions are building. Get your spray ready.'
                      : 'Quiet for now. Keep an eye out.'}
                  </div>
                </div>

                <div className="border-t border-borderline pt-2.5 text-xs space-y-1.5">
                  <div>
                    <strong>{lang === 'mr' ? 'सेंद्रिय उपाय:' : 'Organic option:'}</strong> {rule.organic}
                  </div>
                  <div>
                    <strong>
                      {lang === 'mr'
                        ? 'रासायनिक पर्याय (प्रतिबंधात्मक):'
                        : 'Chemical option (preventive contact):'}
                    </strong>{' '}
                    {rule.chemical}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <div className="tabular-mono text-[10.5px] uppercase text-[#526058]">
                      {lang === 'mr' ? `नियम स्रोत: ${rule.uni}` : `Rule from ${rule.uni}`}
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
