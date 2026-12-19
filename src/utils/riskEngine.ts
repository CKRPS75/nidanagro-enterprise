import { DiseaseThresholdRule, TelemetryReading } from '../types/agronomy';

export interface RiskEvaluation {
  score: number;
  level: 'HIGH RISK' | 'MODERATE' | 'LOW RISK';
  severity: 'high' | 'medium' | 'low';
}

export function evaluatePathogenRisk(
  rule: DiseaseThresholdRule,
  telemetry: TelemetryReading
): RiskEvaluation {
  let score = 15;

  // Temperature window matching
  if (telemetry.temp >= rule.tMin && telemetry.temp <= rule.tMax) {
    score += 32;
  } else if (
    Math.abs(telemetry.temp - rule.tMin) <= 3 ||
    Math.abs(telemetry.temp - rule.tMax) <= 3
  ) {
    score += 14;
  }

  // Canopy relative humidity threshold
  if (telemetry.rh >= rule.rhMin) {
    score += 30 + Math.min(8, telemetry.rh - rule.rhMin);
  } else if (telemetry.rh >= rule.rhMin - 8) {
    score += 14;
  }

  // Continuous leaf wetness duration
  if (telemetry.wet >= rule.wetMin) {
    score += 22;
  } else if (telemetry.wet >= rule.wetMin * 0.6) {
    score += 10;
  }

  // Low canopy wind speed retains stagnant humidity pockets
  if (telemetry.wind < 8) {
    score += 5;
  }

  const finalScore = Math.min(98, Math.max(8, Math.round(score)));

  if (finalScore >= 70) {
    return { score: finalScore, level: 'HIGH RISK', severity: 'high' };
  }
  if (finalScore >= 45) {
    return { score: finalScore, level: 'MODERATE', severity: 'medium' };
  }
  return { score: finalScore, level: 'LOW RISK', severity: 'low' };
}

export function generate72HourTrajectory(
  rule: DiseaseThresholdRule,
  baseTelemetry: TelemetryReading
) {
  const horizons = [0, 12, 24, 36, 48, 60, 72];
  return horizons.map((hr, idx) => {
    const wave = Math.sin((idx / 6) * Math.PI);
    const simTemp = Number((baseTelemetry.temp - wave * 1.4).toFixed(1));
    const simRh = Math.min(99, Math.round(baseTelemetry.rh + wave * 5));
    const simWet = Number((baseTelemetry.wet + wave * 1.5).toFixed(1));
    const evalRes = evaluatePathogenRisk(rule, {
      temp: simTemp,
      rh: simRh,
      wet: simWet,
      wind: baseTelemetry.wind
    });
    return {
      horizonHours: hr,
      temp: simTemp,
      rh: simRh,
      wet: simWet,
      ...evalRes
    };
  });
}
