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
│   │   ├── riskEngine.ts                       # Epidemiological spore germination risk & 72h trajectory engine
│   │   └── weatherApi.ts                       # Live Open-Meteo API client with offline fallback
│   └── components/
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
