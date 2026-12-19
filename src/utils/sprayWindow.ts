import { Language } from '../types/agronomy';

export type SpraySafetyStatus = 'optimal' | 'caution' | 'unsafe_wind' | 'unsafe_rain';

export interface HourlyForecastPoint {
  hourIndex: number;
  timeIso: string;
  temp: number;
  rh: number;
  precipProb: number;
  wind: number;
  dewPoint: number;
  leafWetness: number; // 0-100%
  wetHoursEquivalent: number;
}

export interface EvaluatedSprayHour extends HourlyForecastPoint {
  sprayStatus: SpraySafetyStatus;
  maxRainNext4h: number;
}

export interface BestSprayWindow {
  startHourIndex: number;
  endHourIndex: number;
  startTimeIso: string;
  endTimeIso: string;
  avgWind: number;
  maxRain: number;
  avgTemp: number;
  status: SpraySafetyStatus;
}

export function computeLeafWetness(
  temp: number,
  rh: number,
  dewPoint: number,
  precipProb: number
): number {
  const tempDewDiff = temp - dewPoint;
  if (precipProb >= 50) {
    return Math.min(100, Math.round(90 + ((precipProb - 50) / 50) * 10));
  }
  if (rh >= 85 || tempDewDiff <= 2.5) {
    const rhFactor = Math.max(0, Math.min(1, (rh - 75) / 25));
    const dewFactor = Math.max(0, Math.min(1, (2.5 - tempDewDiff) / 2.5));
    const combined = Math.max(rhFactor, dewFactor);
    return Math.round(70 + combined * 20);
  }
  return Math.max(0, Math.min(65, Math.round((rh / 84) * 65)));
}

export function evaluateSprayWindows(hourly: HourlyForecastPoint[]): EvaluatedSprayHour[] {
  return hourly.map((pt, idx) => {
    const next4 = hourly.slice(idx, idx + 4);
    const maxRainNext4h = Math.max(...next4.map((h) => h.precipProb));

    let sprayStatus: SpraySafetyStatus = 'caution';
    if (maxRainNext4h >= 40) {
      sprayStatus = 'unsafe_rain';
    } else if (pt.wind > 15) {
      sprayStatus = 'unsafe_wind';
    } else if (pt.wind <= 12 && maxRainNext4h < 20 && pt.temp <= 32) {
      sprayStatus = 'optimal';
    }

    return {
      ...pt,
      sprayStatus,
      maxRainNext4h
    };
  });
}

export function getSprayStatusMeta(status: SpraySafetyStatus, lang: Language) {
  switch (status) {
    case 'unsafe_rain':
      return {
        label: lang === 'mr' ? 'असुरक्षित – पावसाची शक्यता' : 'Unsafe – Rain Risk',
        message:
          lang === 'mr'
            ? 'फवारणी टाळा (पावसाची शक्यता)'
            : 'Avoid spraying (rain wash-off risk)',
        badgeClass: 'bg-red-100 text-red-800 border-red-200',
        bannerClass: 'bg-red-50 border-red-200 text-red-900'
      };
    case 'unsafe_wind':
      return {
        label: lang === 'mr' ? 'असुरक्षित – जोरदार वारा' : 'Unsafe – High Wind',
        message:
          lang === 'mr'
            ? 'फवारणी टाळा (जोरदार वारा)'
            : 'Avoid spraying (wind drift risk)',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
        bannerClass: 'bg-amber-50 border-amber-200 text-amber-900'
      };
    case 'optimal':
      return {
        label: lang === 'mr' ? 'फवारणीसाठी उत्तम वेळ' : 'Optimal Spray Window',
        message:
          lang === 'mr' ? 'फवारणीसाठी सर्वोत्तम वेळ' : 'Best time to spray',
        badgeClass: 'bg-forest-soft text-forest border-forest-border',
        bannerClass: 'bg-forest-soft border-forest-border text-forest'
      };
    case 'caution':
    default:
      return {
        label: lang === 'mr' ? 'मध्यम परिस्थिती' : 'Caution',
        message:
          lang === 'mr' ? 'मध्यम परिस्थिती' : 'Moderate conditions',
        badgeClass: 'bg-yellow-100 text-yellow-800 border-yellow-300',
        bannerClass: 'bg-yellow-50 border-yellow-200 text-yellow-900'
      };
  }
}

export function findBest3HourSprayWindow(
  evaluated: EvaluatedSprayHour[]
): BestSprayWindow | null {
  if (evaluated.length < 3) return null;

  const scoreStatus = (s: SpraySafetyStatus) => {
    if (s === 'optimal') return 3;
    if (s === 'caution') return 2;
    if (s === 'unsafe_wind') return 1;
    return 0;
  };

  let bestBlock: EvaluatedSprayHour[] | null = null;
  let bestScore = -1;

  for (let i = 0; i <= evaluated.length - 3; i++) {
    const block = [evaluated[i], evaluated[i + 1], evaluated[i + 2]];
    const minStatusScore = Math.min(...block.map((b) => scoreStatus(b.sprayStatus)));
    const avgWind = block.reduce((acc, b) => acc + b.wind, 0) / 3;
    // Prefer earlier optimal block with lowest wind
    const composite = minStatusScore * 100 - avgWind - i * 0.05;

    if (composite > bestScore) {
      bestScore = composite;
      bestBlock = block;
    }
  }

  if (!bestBlock) return null;

  const worstInBlock = bestBlock.reduce<SpraySafetyStatus>((worst, cur) => {
    return scoreStatus(cur.sprayStatus) < scoreStatus(worst) ? cur.sprayStatus : worst;
  }, 'optimal');

  return {
    startHourIndex: bestBlock[0].hourIndex,
    endHourIndex: bestBlock[2].hourIndex + 1,
    startTimeIso: bestBlock[0].timeIso,
    endTimeIso: bestBlock[2].timeIso,
    avgWind: Number((bestBlock.reduce((s, b) => s + b.wind, 0) / 3).toFixed(1)),
    maxRain: Math.max(...bestBlock.map((b) => b.precipProb)),
    avgTemp: Number((bestBlock.reduce((s, b) => s + b.temp, 0) / 3).toFixed(1)),
    status: worstInBlock
  };
}

export function formatSprayWindowSummary(
  window: BestSprayWindow | null,
  lang: Language
): string {
  if (!window) {
    return lang === 'mr'
      ? 'पुढील ७२ तासांत कोणतीही माहिती उपलब्ध नाही'
      : 'No 72h forecast window available';
  }

  const startDate = new Date(window.startTimeIso);
  const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);
  const now = new Date();

  const isToday = startDate.toDateString() === now.toDateString();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const isTomorrow = startDate.toDateString() === tomorrow.toDateString();

  const dayLabel = isToday
    ? lang === 'mr'
      ? 'आज'
      : 'Today'
    : isTomorrow
    ? lang === 'mr'
      ? 'उद्या'
      : 'Tomorrow'
    : startDate.toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      });

  const fmtTime = (d: Date) =>
    d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

  if (lang === 'mr') {
    return `${dayLabel}, ${fmtTime(startDate)} – ${fmtTime(endDate)} • वारा: ${window.avgWind} km/h • पाऊस: ${window.maxRain}%`;
  }
  return `${dayLabel}, ${fmtTime(startDate)} – ${fmtTime(endDate)} • Wind: ${window.avgWind} km/h • Rain: ${window.maxRain}%`;
}
