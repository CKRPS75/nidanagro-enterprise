import React, { useState } from 'react';
import { CropProfile, DiseaseThresholdRule, Language } from '../../types/agronomy';
import {
  BestSprayWindow,
  formatSprayWindowSummary,
  getSprayStatusMeta
} from '../../utils/sprayWindow';

interface SprayPlannerViewProps {
  crop: CropProfile;
  primaryRule: DiseaseThresholdRule;
  bestSprayWindow: BestSprayWindow | null;
  isLiveForecast: boolean;
  lang: Language;
}

export const SprayPlannerView: React.FC<SprayPlannerViewProps> = ({
  crop,
  primaryRule,
  bestSprayWindow,
  isLiveForecast,
  lang
}) => {
  const [acres, setAcres] = useState(2);
  const [strategy, setStrategy] = useState<'organic' | 'chemical'>('organic');

  const waterLiters = Math.round(acres * 200);
  const preventiveCost = strategy === 'organic' ? Math.round(acres * 680) : Math.round(acres * 1150);
  const savedAmount = Math.round(acres * 4200);

  const windowMeta = bestSprayWindow
    ? getSprayStatusMeta(bestSprayWindow.status, lang)
    : null;
  const windowSummary = formatSprayWindowSummary(bestSprayWindow, lang);

  return (
    <div className="p-6 max-w-[1280px] space-y-5">
      {/* Compact Safe Spray Window Banner */}
      {bestSprayWindow && windowMeta && (
        <div
          className={`px-4 py-3 rounded-lg border flex items-center justify-between flex-wrap gap-3 ${windowMeta.bannerClass}`}
        >
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="tabular-mono text-[11px] font-bold uppercase">
                {lang === 'mr' ? 'सुरक्षित फवारणी वेळ' : 'Safe Spray Window'}
              </span>
              <span className="text-[11px] opacity-80">
                (
                {isLiveForecast
                  ? lang === 'mr'
                    ? 'Open-Meteo ७२ तास'
                    : 'Open-Meteo 72h'
                  : lang === 'mr'
                  ? 'ऑफलाइन अंदाज'
                  : 'Offline Projection'}
                )
              </span>
            </div>
            <div className="text-sm font-bold mt-0.5">{windowSummary}</div>
          </div>
          <span className={`px-2.5 py-1 rounded border text-xs font-bold ${windowMeta.badgeClass}`}>
            {windowMeta.message}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-borderline rounded-lg p-5">
          <h3 className="text-base font-bold">
            {lang === 'mr' ? 'फवारणी नियोजन' : 'Plan your spray'}
          </h3>
          <p className="text-xs text-[#526058] mt-0.5">
            {lang === 'mr'
              ? 'सल्ल्याचे रूपांतर लिटर द्रावण, मात्रा आणि एकरी खर्चात करा.'
              : 'Turn the advice into litres of solution, the dose, and the cost per acre.'}
          </p>

          <div className="mt-4 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold mb-1">
                {lang === 'mr' ? 'किती एकर?' : 'How many acres?'}
              </label>
              <input
                type="number"
                min={0.5}
                max={100}
                step={0.5}
                value={acres}
                onChange={(e) => setAcres(parseFloat(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                {lang === 'mr' ? 'तुम्हाला कोणती पद्धत हवी आहे?' : 'Which way do you want to go?'}
              </label>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value as 'organic' | 'chemical')}
                className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs bg-white"
              >
                <option value="organic">
                  {lang === 'mr' ? 'सेंद्रिय आणि जैविक नियंत्रण' : 'Organic and biocontrol'}
                </option>
                <option value="chemical">
                  {lang === 'mr' ? 'नियंत्रित रासायनिक फवारणी' : 'Targeted chemical'}
                </option>
              </select>
            </div>
          </div>

          <div className="mt-4 p-4 bg-forest-soft border border-forest-border rounded-md text-xs space-y-2">
            <div>
              <strong>{lang === 'mr' ? 'पीक आणि धोका:' : 'Crop & risk:'}</strong>{' '}
              {lang === 'mr' ? crop.mr : crop.en} —{' '}
              {lang === 'mr' ? primaryRule.mr : primaryRule.en}
            </div>
            <div>
              {lang === 'mr' ? (
                <>
                  तुम्हाला <span className="tabular-mono font-bold">{waterLiters}</span> लिटर फवारणी द्रावण लागेल (एकरला २०० लिटर).
                </>
              ) : (
                <>
                  You will need <span className="tabular-mono font-bold">{waterLiters}</span> litres of spray mix (200 litres per acre).
                </>
              )}
            </div>
            <div>
              <strong>{lang === 'mr' ? 'मात्रा:' : 'Dose:'}</strong>{' '}
              {strategy === 'organic' ? primaryRule.organic : primaryRule.chemical}
            </div>
            <div className="pt-1 border-t border-forest-border">
              {lang === 'mr' ? (
                <>
                  धोका येण्याआधी फवारणी: सुमारे{' '}
                  <span className="tabular-mono font-bold">₹{preventiveCost.toLocaleString()}</span>. लक्षणे दिसल्यावर: सुमारे{' '}
                  <span className="tabular-mono font-bold">₹{(acres * 10500).toLocaleString()}</span>.
                </>
              ) : (
                <>
                  Spraying ahead of the risk: about{' '}
                  <span className="tabular-mono font-bold">₹{preventiveCost.toLocaleString()}</span>. Waiting until it shows: about{' '}
                  <span className="tabular-mono font-bold">₹{(acres * 10500).toLocaleString()}</span>.
                </>
              )}
            </div>
            <div>
              {lang === 'mr' ? (
                <>
                  तुमची सुमारे{' '}
                  <span className="tabular-mono font-bold text-forest">
                    ₹{savedAmount.toLocaleString()}
                  </span>{' '}
                  बचत होऊ शकते.
                </>
              ) : (
                <>
                  You could keep about{' '}
                  <span className="tabular-mono font-bold text-forest">
                    ₹{savedAmount.toLocaleString()}
                  </span>.
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-5">
          <h3 className="text-base font-bold">
            {lang === 'mr' ? 'नुकसानानंतर फवारणी की आधीच तयारी' : 'Reacting or getting ready'}
          </h3>
          <p className="text-xs text-[#526058] mt-0.5">
            {lang === 'mr'
              ? '१२० दिवसांच्या पिकासाठी अंदाज. प्रत्यक्ष खर्च शेतानुसार बदलतो.'
              : 'Estimates for a 120-day crop. Real costs vary by farm.'}
          </p>

          <div className="mt-4 space-y-3">
            <div className="p-3.5 border border-borderline rounded-md flex justify-between items-center text-xs">
              <span>
                {lang === 'mr'
                  ? 'लक्षणे दिसल्यावर: ७ फेऱ्या, एकरी ₹१०,५००'
                  : 'After symptoms: 7 rounds, ₹10,500 an acre'}
              </span>
              <strong className="tabular-mono text-sm text-red-700">
                {lang === 'mr' ? '₹१०,५०० / एकर' : '₹10,500 / acre'}
              </strong>
            </div>
            <div className="p-3.5 border border-borderline rounded-md flex justify-between items-center text-xs">
              <span>
                {lang === 'mr'
                  ? 'धोक्यापूर्वीच तयारी: ४ फेऱ्या, एकरी ₹६,३००'
                  : 'Ahead of the risk: 4 rounds, ₹6,300 an acre'}
              </span>
              <strong className="tabular-mono text-sm text-forest">
                {lang === 'mr' ? '₹६,३०० / एकर' : '₹6,300 / acre'}
              </strong>
            </div>
            <div className="p-3.5 bg-forest-soft border border-forest-border rounded-md flex justify-between items-center text-xs">
              <span className="font-semibold">
                {lang === 'mr' ? 'फरक: एकरी ₹४,२०० बचत' : 'Difference: ₹4,200 an acre'}
              </span>
              <strong className="tabular-mono text-sm text-forest">
                {lang === 'mr' ? '₹४,२०० (४०% बचत)' : '₹4,200 (40% saved)'}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
