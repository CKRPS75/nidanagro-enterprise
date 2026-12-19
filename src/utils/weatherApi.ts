import { FarmPlot, TelemetryReading } from '../types/agronomy';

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
