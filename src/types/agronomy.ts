export type Language = 'en' | 'mr';
export type UserRole = 'farmer' | 'admin';
export type ViewState = 'landing' | 'login' | 'app';
export type AppTab =
  | 'dashboard'
  | 'forecaster'
  | 'knowledge'
  | 'iot'
  | 'planner'
  | 'alerts'
  | 'admin';

export type DataIngestionMode = 'iot' | 'api';

export interface CropProfile {
  id: string;
  en: string;
  mr: string;
  sci: string;
  category: 'Horticulture' | 'Cash Crop' | 'Cereal / Pulse';
  stages: string;
}

export interface DiseaseThresholdRule {
  id: string;
  cropId: string;
  en: string;
  mr: string;
  sci: string;
  type: 'Fungal' | 'Bacterial' | 'Insect Pest' | 'Viral Vector';
  uni: string;
  tMin: number;
  tMax: number;
  rhMin: number;
  wetMin: number;
  lead: string;
  organic: string;
  chemical: string;
}

export interface TelemetryReading {
  temp: number;
  rh: number;
  wet: number;
  wind: number;
}

export interface FarmPlot {
  id: string;
  name: string;
  district: string;
  lat: number;
  lon: number;
  defaultCropId: string;
}

export type AlertFeedbackStatus = 'pending' | 'confirmed' | 'false_alarm';

export interface AlertFeedback {
  status: AlertFeedbackStatus;
  verifiedAt: string | null;
  note?: string;
}

export interface DispatchLogEntry {
  id: string;
  timestamp: string;
  plotName: string;
  cropId?: string;
  cropName: string;
  diseaseName: string;
  riskScore?: number;
  channel?: 'WhatsApp' | 'SMS';
  leadTime: string;
  estimatedSavedInr: number;
  feedback?: AlertFeedback;
}
