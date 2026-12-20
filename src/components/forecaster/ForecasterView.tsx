import React, { useState } from 'react';
import { DiseaseThresholdRule, Language, TelemetryReading } from '../../types/agronomy';
import { evaluatePathogenRisk } from '../../utils/riskEngine';
import {
  BestSprayWindow,
  EvaluatedSprayHour,
  formatSprayWindowSummary,
  getSprayStatusMeta
} from '../../utils/sprayWindow';

interface ForecasterViewProps {
  primaryRule: DiseaseThresholdRule;
  telemetry: TelemetryReading;
  hourlyForecast: EvaluatedSprayHour[];
  bestSprayWindow: BestSprayWindow | null;
  isLiveForecast: boolean;
  plotName: string;
  lang: Language;
}

export const ForecasterView: React.FC<ForecasterViewProps> = ({
  primaryRule,
  hourlyForecast,
  bestSprayWindow,
  isLiveForecast,
  plotName,
  lang
}) => {
  const [showAllHours, setShowAllHours] = useState(false);

  const points = hourlyForecast.map((h) => {
    const evalRes = evaluatePathogenRisk(primaryRule, {
      temp: h.temp,
      rh: h.rh,
      wet: h.wetHoursEquivalent,
      wind: h.wind
    });
    return {
      ...h,
      ...evalRes
    };
  });

  const peakScore = points.length > 0 ? Math.max(...points.map((p) => p.score)) : 0;

  const width = 760;
  const height = 220;
  const pad = 36;
  const denom = Math.max(1, points.length - 1);
  const xStep = (width - pad * 2) / denom;

  const polyPoints = points
    .map((p, i) => {
      const x = pad + i * xStep;
      const y = height - pad - (p.score / 100) * (height - pad * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const axisTicks = points.filter((p) => p.hourIndex % 12 === 0 || p.hourIndex === points.length - 1);

  const bestWindowMeta = bestSprayWindow
    ? getSprayStatusMeta(bestSprayWindow.status, lang)
    : null;
  const bestWindowSummary = formatSprayWindowSummary(bestSprayWindow, lang);

  const bestWindowX =
    bestSprayWindow && points.length > 1
      ? pad + bestSprayWindow.startHourIndex * xStep
      : null;
  const bestWindowW =
    bestSprayWindow && points.length > 1
      ? Math.max(14, (bestSprayWindow.endHourIndex - bestSprayWindow.startHourIndex) * xStep)
      : 0;

  const displayedRows = showAllHours
    ? points
    : points.filter((p) => p.hourIndex % 3 === 0);

  return (
    <div className="p-6 max-w-[1280px] space-y-5">
      <div className="bg-white border border-borderline rounded-lg p-5">
        <div className="flex justify-between items-start flex-wrap gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-base font-bold">
                {lang === 'mr'
                  ? 'पुढील ३ दिवस — रोग प्रसार आणि फवारणी अंदाज'
                  : 'The next 3 days'}
              </h3>
              <span
                className={`px-2 py-0.5 rounded tabular-mono text-[11px] font-semibold border ${
                  isLiveForecast
                    ? 'bg-forest-soft text-forest border-forest-border'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {isLiveForecast
                  ? lang === 'mr'
                    ? 'थेट ७२ तासांचा अंदाज (Open-Meteo)'
                    : 'Live 72h Forecast (Open-Meteo)'
                  : lang === 'mr'
                  ? 'ऑफलाइन मोड: आजच्या नोंदीवरून अंदाज'
                  : 'This is a projection from today’s readings, not a weather forecast.'}
              </span>
            </div>
            <p className="text-xs text-[#526058]">
              {lang === 'mr'
                ? `${primaryRule.mr} चा धोका कसा बदलू शकतो (${plotName})`
                : `How the risk of ${primaryRule.en} is likely to move (${plotName})`}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded bg-red-100 text-red-800 tabular-mono text-xs font-bold">
            {lang === 'mr' ? 'कमाल धोका' : 'Highest risk'}: {peakScore}%
          </span>
        </div>

        {/* Best 3-Hour Spray Window Highlight */}
        {bestSprayWindow && bestWindowMeta && (
          <div
            className={`mb-4 px-3.5 py-2.5 rounded-md border flex items-center justify-between flex-wrap gap-2 text-xs ${bestWindowMeta.bannerClass}`}
          >
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold uppercase tabular-mono text-[11px]">
                {lang === 'mr' ? 'पुढील सर्वोत्तम ३-तास फवारणी वेळ:' : 'Next Best 3-Hour Spray Window:'}
              </span>
              <span className="font-semibold">{bestWindowSummary}</span>
            </div>
            <span className={`px-2 py-0.5 rounded border text-[11px] font-bold ${bestWindowMeta.badgeClass}`}>
              {bestWindowMeta.message}
            </span>
          </div>
        )}

        <div className="overflow-x-auto">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[220px]">
            {bestWindowX !== null && (
              <rect
                x={bestWindowX}
                y={pad}
                width={bestWindowW}
                height={height - pad * 2}
                fill="#134E3A"
                fillOpacity="0.12"
              />
            )}
            <line
              x1={pad}
              y1={height - pad}
              x2={width - pad}
              y2={height - pad}
              stroke="#CBD2C5"
            />
            <line
              x1={pad}
              y1={pad}
              x2={width - pad}
              y2={pad}
              stroke="#E2E6DF"
              strokeDasharray="4"
            />
            {polyPoints && (
              <polyline
                fill="none"
                stroke="#134E3A"
                strokeWidth="2.5"
                points={polyPoints}
              />
            )}
            {axisTicks.map((p) => {
              const x = pad + p.hourIndex * xStep;
              const y = height - pad - (p.score / 100) * (height - pad * 2);
              return (
                <g key={p.hourIndex}>
                  <circle cx={x} cy={y} r="4" fill="#134E3A" />
                  <text
                    x={x}
                    y={y - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="JetBrains Mono"
                    fill="#141A17"
                  >
                    {p.score}%
                  </text>
                  <text
                    x={x}
                    y={height - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="JetBrains Mono"
                    fill="#526058"
                  >
                    +{p.hourIndex}h
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="bg-white border border-borderline rounded-lg p-5">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <h3 className="text-base font-bold">
            {lang === 'mr'
              ? 'तासानुसार हवामान आणि फवारणी सुरक्षितता'
              : 'Hourly Microclimate & Safe Spray Window Breakdown'}
          </h3>
          <button
            type="button"
            onClick={() => setShowAllHours((v) => !v)}
            className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            {showAllHours
              ? lang === 'mr'
                ? 'दर ३ तासांनी पहा'
                : 'Show 3-Hour Intervals'
              : lang === 'mr'
              ? 'सर्व ७२ तास पहा'
              : 'Show All 72 Hours'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11px] uppercase text-[#526058]">
                <th className="py-2.5 px-3">{lang === 'mr' ? 'वेळ' : 'When'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'तापमान' : 'Temp'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'आर्द्रता' : 'Humidity'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'पानांचा ओलावा' : 'Hours wet'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'वारा / पाऊस' : 'Wind / Rain'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'रोग धोका' : 'Risk'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'काय करावे' : 'What to do'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'फवारणी स्थिती' : 'Spray Window'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderline">
              {displayedRows.map((p) => {
                const badgeCls =
                  p.severity === 'high'
                    ? 'bg-red-100 text-red-800'
                    : p.severity === 'medium'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-forest-soft text-forest';
                const sprayMeta = getSprayStatusMeta(p.sprayStatus, lang);
                const actionText =
                  lang === 'mr'
                    ? p.severity === 'high'
                      ? 'रोग पसरण्याआधी आत्ताच फवारणी करा'
                      : p.severity === 'medium'
                      ? 'फवारणीची टाकी तयार ठेवा'
                      : 'लक्ष ठेवत रहा'
                    : p.severity === 'high'
                    ? 'Spray now, before it takes hold'
                    : p.severity === 'medium'
                    ? 'Get your spray tank ready'
                    : 'Keep watching';
                const timeLabel = new Date(p.timeIso).toLocaleTimeString('en-US', {
                  weekday: 'short',
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true
                });

                return (
                  <tr key={p.hourIndex}>
                    <td className="py-2.5 px-3 tabular-mono text-xs">
                      +{p.hourIndex}h ({timeLabel})
                    </td>
                    <td className="py-2.5 px-3 tabular-mono">{p.temp}°C</td>
                    <td className="py-2.5 px-3 tabular-mono">{p.rh}%</td>
                    <td className="py-2.5 px-3 tabular-mono">{p.leafWetness}%</td>
                    <td className="py-2.5 px-3 tabular-mono text-xs">
                      {p.wind} km/h • {p.precipProb}%
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded tabular-mono text-[11px] font-bold ${badgeCls}`}>
                        {p.score}% (
                        {lang === 'mr'
                          ? p.severity === 'high'
                            ? 'उच्च'
                            : p.severity === 'medium'
                            ? 'मध्यम'
                            : 'कमी'
                          : p.level}
                        )
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-xs font-medium text-[#141A17]">
                      {actionText}
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        title={sprayMeta.message}
                        className={`inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${sprayMeta.badgeClass}`}
                      >
                        {sprayMeta.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-[#526058] mt-3">
          {lang === 'mr'
            ? 'हा आजच्या नोंदींवरून काढलेला अंदाज आहे, हवामान अंदाज नाही.'
            : 'This is a projection from today’s readings, not a weather forecast.'}
        </p>
      </div>
    </div>
  );
};
