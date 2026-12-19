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
                ({isLiveForecast ? 'Open-Meteo 72h' : 'Offline Projection'})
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
          <h3 className="text-base font-bold">Preventive Spray &amp; Acreage Dosage Calculator</h3>
          <p className="text-xs text-[#526058] mt-0.5">
            Compute exact water volume, biocontrol dosage, and input savings vs. curative spraying
          </p>

          <div className="mt-4 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold mb-1">Farm Area (in Acres)</label>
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
              <label className="block text-xs font-semibold mb-1">Intervention Strategy</label>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value as 'organic' | 'chemical')}
                className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs bg-white"
              >
                <option value="organic">
                  Organic / Biocontrol Preventive (Trichoderma / Neem / Pseudomonas)
                </option>
                <option value="chemical">
                  Targeted Contact Preventive (Mancozeb / Copper Oxychloride)
                </option>
              </select>
            </div>
          </div>

          <div className="mt-4 p-4 bg-forest-soft border border-forest-border rounded-md text-xs space-y-2">
            <div>
              <strong>Target Crop &amp; Risk:</strong> {lang === 'mr' ? crop.mr : crop.en} —{' '}
              {lang === 'mr' ? primaryRule.mr : primaryRule.en}
            </div>
            <div>
              <strong>Total Spray Solution Volume:</strong>{' '}
              <span className="tabular-mono font-bold">{waterLiters} Liters</span> (200L/acre)
            </div>
            <div>
              <strong>Recommended Formulation:</strong>{' '}
              {strategy === 'organic' ? primaryRule.organic : primaryRule.chemical}
            </div>
            <div className="pt-1 border-t border-forest-border">
              <strong>Estimated Preventive Cost:</strong>{' '}
              <span className="tabular-mono font-bold">₹{preventiveCost.toLocaleString()}</span> (vs. ₹
              {(acres * 10500).toLocaleString()} curative)
            </div>
            <div>
              <strong>Projected Season Savings:</strong>{' '}
              <span className="tabular-mono font-bold text-forest">
                ₹{savedAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-borderline rounded-lg p-5">
          <h3 className="text-base font-bold">Seasonal Economic ROI Comparison</h3>
          <p className="text-xs text-[#526058] mt-0.5">
            Benchmark per-acre expenditure across a 120-day horticulture cycle
          </p>

          <div className="mt-4 space-y-3">
            <div className="p-3.5 border border-borderline rounded-md flex justify-between items-center text-xs">
              <span>Traditional Curative Spraying (7 Rounds)</span>
              <strong className="tabular-mono text-sm text-red-700">₹10,500 / acre</strong>
            </div>
            <div className="p-3.5 border border-borderline rounded-md flex justify-between items-center text-xs">
              <span>NidanAgro Predictive Regime (4 Rounds)</span>
              <strong className="tabular-mono text-sm text-forest">₹6,300 / acre</strong>
            </div>
            <div className="p-3.5 bg-forest-soft border border-forest-border rounded-md flex justify-between items-center text-xs">
              <span className="font-semibold">Net Input Cost Saved Per Acre</span>
              <strong className="tabular-mono text-sm text-forest">₹4,200 (40% Reduction)</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
