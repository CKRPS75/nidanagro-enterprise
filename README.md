# NidanAgro (निदान ॲग्रो) — Modular React + TypeScript + FastAPI + ESP32 Codebase

A production-structured, multi-tier agrometeorological early-warning platform combining **Krishi Vidyapeeth epidemiological threshold matrices**, **Open-Meteo weather APIs**, and a **sub-₹1,200 ESP32 canopy microclimate sensor node** to predict crop disease and pest outbreaks **48–72 hours prior to spore germination**.

## Project Directory Structure

```text
nidanagro-enterprise/
├── index.html                                  # Vite entry HTML
├── package.json                                # React 18, TypeScript, Tailwind, Lucide dependencies
├── tsconfig.json                               # Strict TypeScript compiler config
├── vite.config.ts                              # Vite dev/build config
├── tailwind.config.js                          # Custom agritech design tokens
├── postcss.config.js
├── src/
│   ├── main.tsx                                # React DOM mount
│   ├── index.css                               # Tailwind directives & print styles
│   ├── App.tsx                                 # Root application state & role-based router
│   ├── types/
│   │   └── agronomy.ts                         # Domain interfaces (CropProfile, DiseaseThresholdRule, TelemetryReading)
│   ├── data/
│   │   ├── kvkDatabase.ts                      # Digitized Krishi Vidyapeeth crop-pathogen matrices & plots
│   │   └── translations.ts                     # Bilingual English / Marathi (EN / मराठी) dictionary
│   ├── utils/
│   │   ├── alertAccuracy.ts                    # KVK ground-truth validation & alert accuracy metrics
│   │   ├── riskEngine.ts                       # Epidemiological spore germination risk & 72h trajectory engine
│   │   ├── sprayWindow.ts                      # 72-hour Open-Meteo spray window & rain wash-off scorer
│   │   └── weatherApi.ts                       # Live Open-Meteo API client with offline fallback
│   ├── hooks/
│   │   └── useSpeechAdvisory.ts                # Bilingual (EN / मराठी) Web Speech API voice advisory hook
│   └── components/
│       ├── common/
│       │   └── ListenAdvisoryButton.tsx        # Reusable voice advisory playback control
│       ├── layout/
│       │   ├── Sidebar.tsx                     # Collapsible role-aware navigation sidebar
│       │   └── Topbar.tsx                      # Plot/Crop context switcher & language toggle
│       ├── landing/
│       │   └── LandingPage.tsx                 # Executive landing page, live ticker, benchmark & SDGs
│       ├── auth/
│       │   └── LoginGate.tsx                   # Role-based login gate (Farmer/FPO vs. KVK Admin)
│       ├── dashboard/
│       │   └── CommandCenter.tsx               # Dual-tier telemetry & live pathogen risk cards
│       ├── forecaster/
│       │   └── ForecasterView.tsx              # 72-hour SVG incubation trajectory & hourly table
│       ├── knowledge/
│       │   └── KnowledgeBaseView.tsx           # Searchable Krishi Vidyapeeth threshold encyclopedia
│       ├── iot/
│       │   └── IotHardwareLab.tsx              # ESP32 node diagnostics, pinout & itemized ₹1,200 BOM
│       ├── planner/
│       │   └── SprayPlannerView.tsx            # Acreage biocontrol/chemical dosage & ROI calculator
│       ├── alerts/
│       │   └── WhatsAppAlertsView.tsx          # Vernacular WhatsApp preview, print slip & savings ledger
│       └── admin/
│           └── KvkAdminBuilder.tsx             # Admin portal to add new crops & KVK threshold rules
├── firmware/
│   └── esp32_canopy_node/
│       └── esp32_canopy_node.ino               # ESP32 + DHT22 + resistive leaf-wetness telemetry firmware
└── backend/
    ├── requirements.txt
    └── app/
        └── main.py                             # FastAPI microservice for ESP32 telemetry ingestion
```

## Key Capabilities

- **48–72h Disease Outbreak Forecasting**: Evaluates Krishi Vidyapeeth crop-pathogen threshold matrices against live Open-Meteo hourly forecasts and ESP32 canopy microclimate telemetry.
- **72h Optimal Spray Window & Wash-Off Scoring**: Analyzes hourly wind speed, precipitation probability, temperature, and humidity (`sprayWindow.ts`) to recommend safe spraying windows and prevent chemical wash-off.
- **Bilingual Voice Advisory (EN / मराठी)**: Synthesizes spoken Marathi and English advisories via the Web Speech API (`useSpeechAdvisory.ts` & `ListenAdvisoryButton.tsx`) across Command Center, Forecaster, Spray Planner, and WhatsApp Alerts.
- **KVK Ground-Truth Validation Loop**: Captures field outcomes and tracks alert precision (`alertAccuracy.ts`) in the KVK Admin Builder.
- **Farmer-Friendly Bilingual UI Copy (EN / मराठी)**: Plain-language risk guidance, full Marathi/English translation across all landing, auth, and dashboard screens, Marathi risk messages, scenario presets, and print-ready advisory slips.

## Local Setup & Execution

### 1. Frontend (React + TypeScript + Vite)
```bash
cd nidanagro-enterprise
npm install
npm run dev
```

### 2. Optional Telemetry Ingestion Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
