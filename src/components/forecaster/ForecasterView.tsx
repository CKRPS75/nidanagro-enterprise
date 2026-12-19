import React from 'react';
import { DiseaseThresholdRule, TelemetryReading } from '../../types/agronomy';
import { generate72HourTrajectory } from '../../utils/riskEngine';

interface ForecasterViewProps {
  primaryRule: DiseaseThresholdRule;
  telemetry: TelemetryReading;
}

export const ForecasterView: React.FC<ForecasterViewProps> = ({
  primaryRule,
  telemetry
}) => {
  const points = generate72HourTrajectory(primaryRule, telemetry);
  const peakScore = Math.max(...points.map((p) => p.score));

  const width = 760;
  const height = 220;
  const pad = 36;
  const xStep = (width - pad * 2) / (points.length - 1);

  const polyPoints = points
    .map((p, i) => {
      const x = pad + i * xStep;
      const y = height - pad - (p.score / 100) * (height - pad * 2);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="p-6 max-w-[1280px] space-y-5">
      <div className="bg-white border border-borderline rounded-lg p-5">
        <div className="flex justify-between items-center flex-wrap gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold">
              72-Hour Pathogen Spore Germination Trajectory
            </h3>
            <p className="text-xs text-[#526058]">
              Projected outbreak risk index vs. canopy relative humidity ({primaryRule.en})
            </p>
          </div>
          <span className="px-2.5 py-1 rounded bg-red-100 text-red-800 tabular-mono text-xs font-bold">
            Peak Outbreak Risk: {peakScore}%
          </span>
        </div>

        <div className="overflow-x-auto">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[220px]">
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
            <polyline
              fill="none"
              stroke="#134E3A"
              strokeWidth="2.5"
              points={polyPoints}
            />
            {points.map((p, i) => {
              const x = pad + i * xStep;
              const y = height - pad - (p.score / 100) * (height - pad * 2);
              return (
                <g key={p.horizonHours}>
                  <circle cx={x} cy={y} r="4.5" fill="#134E3A" />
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
                    +{p.horizonHours}h
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="bg-white border border-borderline rounded-lg p-5">
        <h3 className="text-base font-bold mb-3">Hourly Microclimate Window Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11px] uppercase text-[#526058]">
                <th className="py-2.5 px-3">Forecast Horizon</th>
                <th className="py-2.5 px-3">Projected Temp</th>
                <th className="py-2.5 px-3">Canopy RH</th>
                <th className="py-2.5 px-3">Accumulated Dew</th>
                <th className="py-2.5 px-3">Incubation Risk</th>
                <th className="py-2.5 px-3">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderline">
              {points.map((p) => {
                const badgeCls =
                  p.severity === 'high'
                    ? 'bg-red-100 text-red-800'
                    : p.severity === 'medium'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-forest-soft text-forest';
                const action =
                  p.score >= 70
                    ? 'Execute Preventive Biocontrol / Contact Barrier'
                    : p.score >= 45
                    ? 'Prepare Spray Tank & Monitor Canopy'
                    : 'Routine Sensor Monitoring';
                return (
                  <tr key={p.horizonHours}>
                    <td className="py-2.5 px-3 tabular-mono">+{p.horizonHours} Hours</td>
                    <td className="py-2.5 px-3 tabular-mono">{p.temp}°C</td>
                    <td className="py-2.5 px-3 tabular-mono">{p.rh}%</td>
                    <td className="py-2.5 px-3 tabular-mono">{p.wet} hrs</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded tabular-mono text-[11px] font-bold ${badgeCls}`}>
                        {p.score}% ({p.level})
                      </span>
                    </td>
                    <td className="py-2.5 px-3">{action}</td>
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
