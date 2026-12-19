import { CropProfile, DiseaseThresholdRule, FarmPlot, DispatchLogEntry } from '../types/agronomy';

export const INITIAL_CROPS: CropProfile[] = [
  {
    id: 'grapes',
    en: 'Grapes (Thompson Seedless)',
    mr: 'द्राक्षे (थॉम्पसन सीडलेस)',
    sci: 'Vitis vinifera',
    category: 'Horticulture',
    stages: 'Flowering, Berry Setting, Veraison'
  },
  {
    id: 'tomato',
    en: 'Tomato',
    mr: 'टोमॅटो',
    sci: 'Solanum lycopersicum',
    category: 'Horticulture',
    stages: 'Vegetative Canopy, Flowering, Fruit Ripening'
  },
  {
    id: 'pomegranate',
    en: 'Pomegranate (Bhagwa)',
    mr: 'डाळिंब (भगवा)',
    sci: 'Punica granatum',
    category: 'Horticulture',
    stages: 'Bahar Initiation, Flowering, Fruit Enlargement'
  },
  {
    id: 'cotton',
    en: 'Cotton (Bt Hybrid)',
    mr: 'कापूस (बीटी संकरित)',
    sci: 'Gossypium hirsutum',
    category: 'Cash Crop',
    stages: 'Square Formation, Boll Development'
  },
  {
    id: 'soybean',
    en: 'Soybean',
    mr: 'सोयाबीन',
    sci: 'Glycine max',
    category: 'Cereal / Pulse',
    stages: 'Pod Initiation, Seed Fill'
  }
];

export const INITIAL_DISEASES: DiseaseThresholdRule[] = [
  {
    id: 'd1',
    cropId: 'grapes',
    en: 'Downy Mildew',
    mr: 'केवडा रोग (डाउनी मिल्ड्यू)',
    sci: 'Plasmopara viticola',
    type: 'Fungal',
    uni: 'MPKV Rahuri / NRC Grapes',
    tMin: 20,
    tMax: 28,
    rhMin: 85,
    wetMin: 6,
    lead: '48–72 hrs',
    organic: 'Foliar spray of Trichoderma viride (5g/L) or Potassium Bicarbonate (3g/L) before evening dew.',
    chemical: 'Preventive contact barrier: Mancozeb 75% WP @ 2.5g/L water.'
  },
  {
    id: 'd2',
    cropId: 'grapes',
    en: 'Powdery Mildew',
    mr: 'भुरी रोग (पावडरी मिल्ड्यू)',
    sci: 'Erysiphe necator',
    type: 'Fungal',
    uni: 'NRC Grapes Pune',
    tMin: 21,
    tMax: 31,
    rhMin: 70,
    wetMin: 2,
    lead: '60–72 hrs',
    organic: 'Ampelomyces quisqualis bio-fungicide (5g/L) or Wettable Sulphur 80% WP (2g/L).',
    chemical: 'Targeted preventive Myclobutanil 10% WP @ 0.4g/L water.'
  },
  {
    id: 'd3',
    cropId: 'tomato',
    en: 'Late Blight',
    mr: 'उशिरा येणारा करपा (लेट ब्लाईट)',
    sci: 'Phytophthora infestans',
    type: 'Fungal',
    uni: 'MPKV Rahuri',
    tMin: 16,
    tMax: 24,
    rhMin: 88,
    wetMin: 7,
    lead: '48–60 hrs',
    organic: 'Pseudomonas fluorescens (10g/L) + Copper hydroxide protective barrier.',
    chemical: 'Cymoxanil 8% + Mancozeb 64% WP @ 2.5g/L water.'
  },
  {
    id: 'd4',
    cropId: 'tomato',
    en: 'Early Blight',
    mr: 'लवकर येणारा करपा',
    sci: 'Alternaria solani',
    type: 'Fungal',
    uni: 'VNMKV Parbhani',
    tMin: 24,
    tMax: 30,
    rhMin: 80,
    wetMin: 5,
    lead: '48–72 hrs',
    organic: 'Azadirachtin 1500 ppm Neem oil (3ml/L) + Trichoderma foliar application.',
    chemical: 'Chlorothalonil 75% WP @ 2g/L water.'
  },
  {
    id: 'd5',
    cropId: 'pomegranate',
    en: 'Bacterial Blight (Telya)',
    mr: 'तेल्या रोग (बॅक्टेरियल ब्लाईट)',
    sci: 'Xanthomonas axonopodis',
    type: 'Bacterial',
    uni: 'NRCP Solapur / MPKV',
    tMin: 25,
    tMax: 34,
    rhMin: 80,
    wetMin: 5,
    lead: '48–72 hrs',
    organic: 'Bordeaux mixture (0.5%) + Bacillus subtilis bio-bactericide spray.',
    chemical: 'Copper Oxychloride 50% WP (2.5g/L) + Streptocycline (0.5g/L).'
  },
  {
    id: 'd6',
    cropId: 'cotton',
    en: 'Pink Bollworm Surge',
    mr: 'गुलाबी बोंडअळी प्रादुर्भाव',
    sci: 'Pectinophora gossypiella',
    type: 'Insect Pest',
    uni: 'Dr. PDKV Akola',
    tMin: 24,
    tMax: 33,
    rhMin: 75,
    wetMin: 2,
    lead: '60–72 hrs',
    organic: 'Install 5 pheromone traps/acre + Neem Seed Kernel Extract (NSKE 5%).',
    chemical: 'Profenofos 50% EC @ 2ml/L water at early pin-square stage.'
  },
  {
    id: 'd7',
    cropId: 'soybean',
    en: 'Soybean Rust',
    mr: 'सोयाबीन तांबेरा रोग',
    sci: 'Phakopsora pachyrhizi',
    type: 'Fungal',
    uni: 'VNMKV Parbhani',
    tMin: 18,
    tMax: 26,
    rhMin: 85,
    wetMin: 6,
    lead: '48–72 hrs',
    organic: 'Trichoderma harzianum (5g/L) preventive canopy drench.',
    chemical: 'Hexaconazole 5% EC @ 1ml/L water.'
  }
];

export const FARM_PLOTS: FarmPlot[] = [
  { id: 'nashik', name: 'Plot #01 — Nashik', district: 'Nashik', lat: 19.9975, lon: 73.7898, defaultCropId: 'grapes' },
  { id: 'junnar', name: 'Plot #02 — Junnar', district: 'Pune', lat: 19.2089, lon: 73.8745, defaultCropId: 'tomato' },
  { id: 'rahuri', name: 'Plot #03 — Rahuri', district: 'Ahmednagar', lat: 19.3927, lon: 74.6488, defaultCropId: 'pomegranate' }
];

export const INITIAL_DISPATCH_LOGS: DispatchLogEntry[] = [
  {
    id: 'log1',
    timestamp: '24 Nov 2026',
    plotName: 'Plot #01 — Nashik',
    cropId: 'grapes',
    cropName: 'Grapes',
    diseaseName: 'Downy Mildew',
    riskScore: 84,
    channel: 'WhatsApp',
    leadTime: '54 hrs',
    estimatedSavedInr: 4200,
    feedback: { status: 'pending', verifiedAt: null, note: '' }
  },
  {
    id: 'log2',
    timestamp: '19 Nov 2026',
    plotName: 'Plot #02 — Junnar',
    cropId: 'tomato',
    cropName: 'Tomato',
    diseaseName: 'Late Blight',
    riskScore: 79,
    channel: 'WhatsApp',
    leadTime: '62 hrs',
    estimatedSavedInr: 3800,
    feedback: { status: 'pending', verifiedAt: null, note: '' }
  },
  {
    id: 'log3',
    timestamp: '12 Nov 2026',
    plotName: 'Plot #03 — Rahuri',
    cropId: 'pomegranate',
    cropName: 'Pomegranate',
    diseaseName: 'Bacterial Blight',
    riskScore: 74,
    channel: 'SMS',
    leadTime: '48 hrs',
    estimatedSavedInr: 4500,
    feedback: { status: 'pending', verifiedAt: null, note: '' }
  }
];
