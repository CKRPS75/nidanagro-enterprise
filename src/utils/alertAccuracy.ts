import { CropProfile, DiseaseThresholdRule, DispatchLogEntry } from '../types/agronomy';

export interface AccuracyMetrics {
  confirmed: number;
  falseAlarm: number;
  pending: number;
  verified: number;
  accuracyPercent: number | null;
}

export function computeOverallAccuracy(logs: DispatchLogEntry[]): AccuracyMetrics {
  let confirmed = 0;
  let falseAlarm = 0;
  let pending = 0;

  for (const log of logs) {
    const status = log.feedback?.status ?? 'pending';
    if (status === 'confirmed') confirmed += 1;
    else if (status === 'false_alarm') falseAlarm += 1;
    else pending += 1;
  }

  const verified = confirmed + falseAlarm;
  const accuracyPercent = verified > 0 ? Math.round((confirmed / verified) * 100) : null;

  return { confirmed, falseAlarm, pending, verified, accuracyPercent };
}

export function computeRuleAccuracy(
  logs: DispatchLogEntry[],
  rule: DiseaseThresholdRule,
  crop?: CropProfile
): AccuracyMetrics {
  const matchingLogs = logs.filter((log) => {
    const cropMatch =
      (log.cropId && log.cropId === rule.cropId) ||
      (crop && log.cropName.toLowerCase() === crop.en.toLowerCase());
    const diseaseMatch = log.diseaseName.toLowerCase() === rule.en.toLowerCase();
    return Boolean(cropMatch && diseaseMatch);
  });

  return computeOverallAccuracy(matchingLogs);
}
