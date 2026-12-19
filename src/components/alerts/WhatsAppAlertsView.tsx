import React from 'react';
import {
  CropProfile,
  DiseaseThresholdRule,
  DispatchLogEntry,
  FarmPlot,
  Language,
  TelemetryReading
} from '../../types/agronomy';
import { evaluatePathogenRisk } from '../../utils/riskEngine';

interface WhatsAppAlertsViewProps {
  plot: FarmPlot;
  crop: CropProfile;
  primaryRule: DiseaseThresholdRule;
  telemetry: TelemetryReading;
  lang: Language;
  logs: DispatchLogEntry[];
  onDispatchLog: (entry: DispatchLogEntry) => void;
}

export const WhatsAppAlertsView: React.FC<WhatsAppAlertsViewProps> = ({
  plot,
  crop,
  primaryRule,
  telemetry,
  lang,
  logs,
  onDispatchLog
}) => {
  const evalRes = evaluatePathogenRisk(primaryRule, telemetry);

  const messageText =
    lang === 'mr'
      ? `निदान ॲग्रो पूर्वसूचना (${plot.name})
पीक: ${crop.mr}
संभाव्य धोका: ${primaryRule.mr} (${evalRes.score}% जोखीम)
हवामान: तापमान ${telemetry.temp}°C | आर्द्रता ${telemetry.rh}% | दव ${telemetry.wet} तास

पुढील ४८–७२ तासांत प्रादुर्भाव होण्याची शक्यता आहे.
प्रतिबंधात्मक उपाय: ${primaryRule.organic}
स्रोत: ${primaryRule.uni}`
      : `NIDANAGRO EARLY WARNING (${plot.name})
Crop: ${crop.en}
Detected Risk: ${primaryRule.en} (${evalRes.score}% Probability)
Canopy Telemetry: ${telemetry.temp}°C | RH ${telemetry.rh}% | Dew ${telemetry.wet}h

Spore germination window active (${primaryRule.lead} pre-infection lead).
Preventive Action: ${primaryRule.organic}
Verified Model: ${primaryRule.uni}`;

  const handleDispatch = () => {
    onDispatchLog({
      id: 'log_' + Date.now(),
      timestamp: 'Just Now',
      plotName: plot.name,
      cropName: crop.en,
      diseaseName: primaryRule.en,
      leadTime: primaryRule.lead,
      estimatedSavedInr: 4200
    });
  };

  return (
    <div className="p-6 max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="bg-white border border-borderline rounded-lg p-5">
        <h3 className="text-base font-bold">Vernacular WhatsApp / SMS Gateway Preview</h3>
        <p className="text-xs text-[#526058] mt-0.5">
          Automated Marathi &amp; English push alert generated from active telemetry
        </p>

        <div className="mt-4 border border-[#CBD2C5] rounded-lg overflow-hidden bg-[#EFEAE2]">
          <div className="bg-[#075E54] text-white px-3.5 py-2.5 flex justify-between text-xs">
            <strong>NidanAgro Krishi Alert</strong>
            <span>Verified Official Bot</span>
          </div>
          <div className="m-3.5 bg-white p-3.5 rounded-md border border-[#DCD6CC] text-xs leading-relaxed whitespace-pre-line">
            {messageText}
          </div>
        </div>

        <div className="flex gap-2.5 mt-4 flex-wrap no-print">
          <button
            onClick={handleDispatch}
            className="px-4 py-2 bg-forest text-white rounded-md text-xs font-semibold hover:bg-forest-hover"
          >
            Send Test Alert to Log
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            Print / Export Advisory Slip
          </button>
        </div>
      </div>

      <div className="bg-white border border-borderline rounded-lg p-5">
        <h3 className="text-base font-bold">Farmer Input Savings &amp; Dispatch Ledger</h3>
        <p className="text-xs text-[#526058] mt-0.5">
          Verified pilot logs across Maharashtra horticulture clusters
        </p>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11px] uppercase text-[#526058]">
                <th className="py-2.5 px-3">Date / Plot</th>
                <th className="py-2.5 px-3">Crop &amp; Alert</th>
                <th className="py-2.5 px-3">Lead</th>
                <th className="py-2.5 px-3">Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderline">
              {logs.map((entry) => (
                <tr key={entry.id}>
                  <td className="py-2.5 px-3 tabular-mono text-xs">
                    {entry.timestamp} • {entry.plotName.split('—')[0]}
                  </td>
                  <td className="py-2.5 px-3">
                    {entry.cropName} — {entry.diseaseName}
                  </td>
                  <td className="py-2.5 px-3 tabular-mono">{entry.leadTime}</td>
                  <td className="py-2.5 px-3 tabular-mono font-bold text-forest">
                    ₹{entry.estimatedSavedInr.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
