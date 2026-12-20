import React from 'react';
import {
  AlertFeedbackStatus,
  CropProfile,
  DiseaseThresholdRule,
  DispatchLogEntry,
  FarmPlot,
  Language,
  TelemetryReading
} from '../../types/agronomy';
import { evaluatePathogenRisk } from '../../utils/riskEngine';
import { buildAdvisorySpeechText, useSpeechAdvisory } from '../../hooks/useSpeechAdvisory';
import { ListenAdvisoryButton } from '../common/ListenAdvisoryButton';

interface WhatsAppAlertsViewProps {
  plot: FarmPlot;
  crop: CropProfile;
  primaryRule: DiseaseThresholdRule;
  telemetry: TelemetryReading;
  sprayWindowSummary?: string;
  lang: Language;
  logs: DispatchLogEntry[];
  onDispatchLog: (entry: DispatchLogEntry) => void;
  onUpdateFeedback: (id: string, status: AlertFeedbackStatus) => void;
}

export const WhatsAppAlertsView: React.FC<WhatsAppAlertsViewProps> = ({
  plot,
  crop,
  primaryRule,
  telemetry,
  sprayWindowSummary,
  lang,
  logs,
  onDispatchLog,
  onUpdateFeedback
}) => {
  const evalRes = evaluatePathogenRisk(primaryRule, telemetry);
  const { status: speechStatus, activeId, speak, stop } = useSpeechAdvisory(`${lang}-${crop.id}-${plot.id}`);

  const handleToggleSpeech = () => {
    if (speechStatus === 'speaking' && activeId === 'whatsapp-preview') {
      stop();
      return;
    }
    const riskLabelMr =
      evalRes.severity === 'high' ? 'उच्च' : evalRes.severity === 'medium' ? 'मध्यम' : 'कमी';
    const defaultSprayWindow =
      lang === 'mr'
        ? telemetry.wind <= 12
          ? 'सध्या वारा अनुकूल आहे'
          : 'जोरदार वाऱ्यामुळे फवारणी टाळा'
        : telemetry.wind <= 12
        ? 'Current wind conditions favorable'
        : 'Avoid spraying due to high wind';

    const speechText = buildAdvisorySpeechText({
      lang,
      cropName: lang === 'mr' ? crop.mr : crop.en,
      riskScore: evalRes.score,
      diseaseName: lang === 'mr' ? primaryRule.mr : primaryRule.en,
      riskLevel: lang === 'mr' ? riskLabelMr : evalRes.level,
      recommendedAction: primaryRule.organic,
      sprayWindow: sprayWindowSummary || defaultSprayWindow
    });
    speak(speechText, lang, 'whatsapp-preview');
  };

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
      id: 'alert_' + Date.now(),
      timestamp: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      plotName: plot.name,
      cropId: crop.id,
      cropName: crop.en,
      diseaseName: primaryRule.en,
      riskScore: evalRes.score,
      channel: 'WhatsApp',
      leadTime: primaryRule.lead,
      estimatedSavedInr: 4200,
      feedback: {
        status: 'pending',
        verifiedAt: null,
        note: ''
      }
    });
  };

  return (
    <div className="p-6 max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="bg-white border border-borderline rounded-lg p-5">
        <h3 className="text-base font-bold">
          {lang === 'mr' ? 'फोनसाठी संदेश' : 'Alerts for your phone'}
        </h3>
        <p className="text-xs text-[#526058] mt-0.5">
          {lang === 'mr'
            ? 'पुढे पाठवता, प्रिंट करता किंवा ऐकता येणारा संदेश'
            : 'A message you can forward, print or read aloud'}
        </p>

        <div className="mt-4 border border-[#CBD2C5] rounded-lg overflow-hidden bg-[#EFEAE2]">
          <div className="bg-[#075E54] text-white px-3.5 py-2.5 flex justify-between text-xs">
            <strong>{lang === 'mr' ? 'निदान ॲग्रो कृषी संदेश' : 'NidanAgro Krishi Alert'}</strong>
            <span>{lang === 'mr' ? 'अधिकृत बॉट' : 'Verified Official Bot'}</span>
          </div>
          <div className="m-3.5 bg-white p-3.5 rounded-md border border-[#DCD6CC] text-xs leading-relaxed whitespace-pre-line">
            {messageText}
          </div>
        </div>

        <div className="flex gap-2.5 mt-4 flex-wrap items-center no-print">
          <ListenAdvisoryButton
            lang={lang}
            status={speechStatus}
            isActive={activeId === 'whatsapp-preview'}
            onToggle={handleToggleSpeech}
          />
          <button
            onClick={handleDispatch}
            className="px-4 min-h-[44px] py-2 bg-forest text-white rounded-md text-xs font-semibold hover:bg-forest-hover"
          >
            {lang === 'mr' ? 'नोंदीत चाचणी संदेश जोडा' : 'Add a test alert to the log'}
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 min-h-[44px] py-2 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            {lang === 'mr' ? 'चिठ्ठी म्हणून प्रिंट करा' : 'Print as a slip'}
          </button>
        </div>
      </div>

      <div className="bg-white border border-borderline rounded-lg p-5">
        <h3 className="text-base font-bold">
          {lang === 'mr' ? 'पाठवलेले संदेश आणि वाचलेले पैसे' : 'Alerts sent and money saved'}
        </h3>
        <p className="text-xs text-[#526058] mt-0.5">
          {lang === 'mr'
            ? 'सध्या नमुना नोंदी आहेत. संदेश पाठवल्यावर खऱ्या नोंदी येथे दिसतील. बचत अंदाजे आहे.'
            : 'Sample entries for now. Real ones will appear here once alerts go out. Savings are estimates.'}
        </p>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11px] uppercase text-[#526058]">
                <th className="py-2.5 px-3">{lang === 'mr' ? 'तारीख / शेत' : 'Date / Plot'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'पीक आणि संदेश' : 'Crop & Alert'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'आगाऊ वेळ' : 'Lead'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'बचत' : 'Saved'}</th>
                <th className="py-2.5 px-3">
                  {lang === 'mr' ? 'शेतकरी पडताळणी' : 'Field Verification'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderline">
              {logs.map((entry) => {
                const fbStatus = entry.feedback?.status ?? 'pending';
                return (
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
                    <td className="py-2.5 px-3">
                      {fbStatus === 'pending' && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            type="button"
                            onClick={() => onUpdateFeedback(entry.id, 'confirmed')}
                            className="px-2 py-1 rounded text-[11px] font-semibold bg-forest-soft text-forest border border-forest-border hover:bg-forest hover:text-white transition-colors"
                          >
                            ✅ {lang === 'mr' ? 'पुष्टी करा' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onUpdateFeedback(entry.id, 'false_alarm')}
                            className="px-2 py-1 rounded text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100 transition-colors"
                          >
                            ⚠️ {lang === 'mr' ? 'खोटी सूचना' : 'False Alarm'}
                          </button>
                        </div>
                      )}
                      {fbStatus === 'confirmed' && (
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded bg-forest-soft text-forest border border-forest-border text-[11px] font-bold">
                            {lang === 'mr' ? 'रोगाची पुष्टी' : 'Confirmed Outbreak'}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateFeedback(entry.id, 'pending')}
                            className="text-[11px] text-[#526058] underline hover:text-[#141A17]"
                          >
                            {lang === 'mr' ? 'बदला' : 'Undo'}
                          </button>
                        </div>
                      )}
                      {fbStatus === 'false_alarm' && (
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 border border-red-200 text-[11px] font-bold">
                            {lang === 'mr' ? 'खोटी सूचना' : 'False Alarm'}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateFeedback(entry.id, 'pending')}
                            className="text-[11px] text-[#526058] underline hover:text-[#141A17]"
                          >
                            {lang === 'mr' ? 'बदला' : 'Undo'}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
