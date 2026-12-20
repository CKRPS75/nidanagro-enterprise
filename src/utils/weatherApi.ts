import { FarmPlot, TelemetryReading } from '../types/agronomy';
import { computeLeafWetness, HourlyForecastPoint } from './sprayWindow';

export interface Forecast72hResult {
  hourly: HourlyForecastPoint[];
  currentTelemetry: TelemetryReading;
  isLive: boolean;
}

export async function fetchOpenMeteoTelemetry(
  plot: FarmPlot
): Promise<{ telemetry: TelemetryReading; isLive: boolean }> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${plot.lat}&longitude=${plot.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('API unreachable');
    const data = await response.json();

    if (data?.current) {
      const temp = Number(data.current.temperature_2m.toFixed(1));
      const rh = Math.round(data.current.relative_humidity_2m);
      const wind = Number(data.current.wind_speed_10m.toFixed(1));
      const wet = rh >= 85 ? 6.5 : 2.0;

      return {
        telemetry: { temp, rh, wet, wind },
        isLive: true
      };
    }
    throw new Error('Malformed payload');
  } catch {
    return {
      telemetry: { temp: 25.4, rh: 82, wet: 4.5, wind: 6.2 },
      isLive: false
    };
  }
}

export function buildSimulated72hForecast(base: TelemetryReading): HourlyForecastPoint[] {
  const now = new Date();
  now.setMinutes(0, 0, 0);

  return Array.from({ length: 72 }, (_, idx) => {
    const dt = new Date(now.getTime() + idx * 60 * 60 * 1000);
    const diurnal = Math.sin(((dt.getHours() - 6) / 24) * Math.PI * 2);
    const temp = Number((base.temp + diurnal * 3.2).toFixed(1));
    const rh = Math.max(30, Math.min(99, Math.round(base.rh - diurnal * 10)));
    const dewPoint = Number((temp - (100 - rh) / 5).toFixed(1));
    const precipProb = rh >= 90 ? 35 : rh >= 82 ? 15 : 5;
    const wind = Number(Math.max(2, base.wind + diurnal * 2.5).toFixed(1));
    const leafWetness = computeLeafWetness(temp, rh, dewPoint, precipProb);

    return {
      hourIndex: idx,
      timeIso: dt.toISOString(),
      temp,
      rh,
      precipProb,
      wind,
      dewPoint,
      leafWetness,
      wetHoursEquivalent: Number(((leafWetness / 100) * 12).toFixed(1))
    };
  });
}

export async function fetchOpenMeteo72hForecast(
  plot: FarmPlot,
  fallbackTelemetry: TelemetryReading
): Promise<Forecast72hResult> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${plot.lat}&longitude=${plot.lon}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m,dew_point_2m&forecast_days=3&timezone=auto`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Open-Meteo 72h API unreachable');
    const data = await response.json();

    const h = data?.hourly;
    if (
      !h ||
      !Array.isArray(h.time) ||
      !Array.isArray(h.temperature_2m) ||
      !Array.isArray(h.relative_humidity_2m) ||
      !Array.isArray(h.precipitation_probability) ||
      !Array.isArray(h.wind_speed_10m) ||
      !Array.isArray(h.dew_point_2m)
    ) {
      throw new Error('Malformed Open-Meteo 72h payload');
    }

    const count = Math.min(72, h.time.length);
    const hourly: HourlyForecastPoint[] = [];

    for (let i = 0; i < count; i++) {
      const temp = Number((h.temperature_2m[i] ?? fallbackTelemetry.temp).toFixed(1));
      const rh = Math.round(h.relative_humidity_2m[i] ?? fallbackTelemetry.rh);
      const precipProb = Math.round(h.precipitation_probability[i] ?? 0);
      const wind = Number((h.wind_speed_10m[i] ?? fallbackTelemetry.wind).toFixed(1));
      const dewPoint = Number((h.dew_point_2m[i] ?? temp - 3).toFixed(1));
      const leafWetness = computeLeafWetness(temp, rh, dewPoint, precipProb);

      hourly.push({
        hourIndex: i,
        timeIso: h.time[i],
        temp,
        rh,
        precipProb,
        wind,
        dewPoint,
        leafWetness,
        wetHoursEquivalent: Number(((leafWetness / 100) * 12).toFixed(1))
      });
    }

    if (hourly.length === 0) throw new Error('Empty hourly forecast');

    const first = hourly[0];
    return {
      hourly,
      currentTelemetry: {
        temp: first.temp,
        rh: first.rh,
        wet: first.wetHoursEquivalent,
        wind: first.wind
      },
      isLive: true
    };
  } catch {
    return {
      hourly: buildSimulated72hForecast(fallbackTelemetry),
      currentTelemetry: fallbackTelemetry,
      isLive: false
    };
  }
}
