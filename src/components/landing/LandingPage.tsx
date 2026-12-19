import React from 'react';
import { Leaf, ArrowRight } from 'lucide-react';
import { CropProfile, DiseaseThresholdRule, Language } from '../../types/agronomy';
import { TRANSLATIONS } from '../../data/translations';

interface LandingPageProps {
  crops: CropProfile[];
  diseases: DiseaseThresholdRule[];
  lang: Language;
  onToggleLang: () => void;
  onNavigateLogin: () => void;
  onSelectCropAndLaunch: (cropId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  crops,
  diseases,
  lang,
  onToggleLang,
  onNavigateLogin,
  onSelectCropAndLaunch
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-borderline">
        <div className="max-w-[1180px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-forest text-white flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-extrabold text-base block leading-none">
                NidanAgro
              </span>
              <span className="text-[11px] text-[#526058] block mt-0.5">निदान ॲग्रो</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#526058]">
            <a href="#architecture" className="hover:text-forest">{t.nav_arch}</a>
            <a href="#comparison" className="hover:text-forest">{t.nav_comp}</a>
            <a href="#crops-section" className="hover:text-forest">{t.nav_crops}</a>
            <a href="#sdg-section" className="hover:text-forest">{t.nav_impact}</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleLang}
              className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md tabular-mono text-xs font-semibold hover:bg-stonesubtle"
            >
              मराठी / EN
            </button>
            <button
              onClick={onNavigateLogin}
              className="px-4 py-2 bg-forest text-white rounded-md text-xs font-semibold hover:bg-forest-hover"
            >
              {t.btn_launch}
            </button>
          </div>
        </div>
      </header>

      {/* Live Telemetry Bar */}
      <div className="bg-[#141A17] text-slate-200 py-2 text-xs">
        <div className="max-w-[1180px] mx-auto px-6 flex items-center gap-2.5 overflow-x-auto whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="tabular-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            LIVE TELEMETRY STREAM:
          </span>
          <span className="tabular-mono">
            Plot #01 Nashik (Thompson Grapes): Temp 24.2°C | Canopy RH 87% | Leaf Wetness 7.5h | Downy Mildew Risk: HIGH (54h Lead)
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-2.5 py-1 bg-forest-soft text-forest border border-forest-border rounded text-[11px] tabular-mono font-semibold mb-4">
              {t.hero_badge}
            </span>
            <h1 className="text-3xl sm:text-[40px] font-extrabold leading-[1.15] mb-4">
              {t.hero_title}
            </h1>
            <p className="text-base text-[#526058] mb-6 max-w-2xl">{t.hero_sub}</p>

            <div className="flex flex-wrap gap-3 mb-8">
              <button
                onClick={onNavigateLogin}
                className="px-5 py-3 bg-forest text-white rounded-md text-sm font-semibold hover:bg-forest-hover inline-flex items-center gap-2"
              >
                {t.hero_cta1}
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#crops-section"
                className="px-5 py-3 bg-white border border-[#CBD2C5] rounded-md text-sm font-semibold hover:bg-stonesubtle"
              >
                {t.hero_cta2}
              </a>
            </div>

            <div className="flex items-center gap-6 pt-5 border-t border-borderline">
              <div>
                <span className="tabular-mono text-xl font-bold text-forest block">48–72h</span>
                <span className="text-xs text-[#526058]">{t.m_lead}</span>
              </div>
              <div className="w-px h-8 bg-borderline" />
              <div>
                <span className="tabular-mono text-xl font-bold text-forest block">35–40%</span>
                <span className="text-xs text-[#526058]">{t.m_save}</span>
              </div>
              <div className="w-px h-8 bg-borderline" />
              <div>
                <span className="tabular-mono text-xl font-bold text-forest block">₹1,200</span>
                <span className="text-xs text-[#526058]">{t.m_node}</span>
              </div>
            </div>
          </div>

          {/* Active Incubation Monitor Card */}
          <div className="lg:col-span-5 bg-white border border-[#CBD2C5] rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-stonesubtle border-b border-borderline flex items-center justify-between">
              <span className="tabular-mono text-[11px] font-semibold text-[#526058]">
                ACTIVE INCUBATION MONITOR
              </span>
              <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 tabular-mono text-[10.5px] font-bold">
                ALERT WINDOW ACTIVE
              </span>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start gap-3 mb-4">
                <div>
                  <h3 className="text-[15px] font-bold">
                    Downy Mildew (Plasmopara viticola)
                  </h3>
                  <p className="text-xs text-[#526058] mt-0.5">
                    Crop: Grapes (Thompson Seedless) • Source: MPKV Rahuri
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded bg-red-100 border border-red-300 text-red-800 text-center">
                  <span className="tabular-mono text-lg font-bold block leading-none">88%</span>
                  <small className="text-[10px] font-bold">RISK</small>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 mb-4">
                <div className="p-2.5 bg-stonebg border border-borderline rounded-md">
                  <span className="text-[11px] text-[#526058] block">Canopy Temp</span>
                  <strong className="tabular-mono text-base block my-0.5">24.2°C</strong>
                  <span className="tabular-mono text-[10.5px] text-forest">Rule: 20–28°C</span>
                </div>
                <div className="p-2.5 bg-stonebg border border-borderline rounded-md">
                  <span className="text-[11px] text-[#526058] block">Canopy RH</span>
                  <strong className="tabular-mono text-base block my-0.5">87.0%</strong>
                  <span className="tabular-mono text-[10.5px] text-forest">Rule: &gt;85%</span>
                </div>
                <div className="p-2.5 bg-stonebg border border-borderline rounded-md">
                  <span className="text-[11px] text-[#526058] block">Leaf Wetness</span>
                  <strong className="tabular-mono text-base block my-0.5">7.5 hrs</strong>
                  <span className="tabular-mono text-[10.5px] text-forest">Rule: &ge;6.0h</span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-300 rounded-md text-xs text-amber-950">
                <strong>Preemptive Advisory (54h before lesion onset):</strong> Apply Trichoderma viride biocontrol (5g/L) or targeted Mancozeb 75% WP contact barrier before evening dew condensation.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="py-14 border-t border-borderline">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
            SYSTEM WORKFLOW
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-8">{t.arch_title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                num: '01',
                title: 'Dual-Tier Microclimate Ingestion',
                desc: 'Operates at ₹0 via localized Open-Meteo agrometeorological APIs or pairs with an optional ₹1,200 ESP32 + DHT22 + resistive leaf-wetness node to measure exact within-canopy dew hours.'
              },
              {
                num: '02',
                title: 'Krishi Vidyapeeth Rule Engine',
                desc: 'Evaluates 15-minute telemetry streams against digitized pathogen incubation matrices, temperature-humidity windows, and pest degree-day thresholds from state agricultural universities.'
              },
              {
                num: '03',
                title: 'Vernacular Preventive Dispatch',
                desc: 'Triggers automated Marathi & English WhatsApp/SMS risk alerts 48–72 hours before symptom emergence with exact organic biocontrol and preventive spray dosages.'
              }
            ].map((step) => (
              <div key={step.num} className="bg-white border border-borderline rounded-lg p-6">
                <span className="inline-block px-2 py-0.5 bg-forest-soft text-forest tabular-mono text-xs font-bold rounded mb-3">
                  {step.num}
                </span>
                <h3 className="text-base font-bold mb-2">{step.title}</h3>
                <p className="text-[13.5px] text-[#526058]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmark Comparison */}
      <section id="comparison" className="py-14 border-t border-borderline bg-stonesubtle">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
            BENCHMARK MATRIX
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-8">{t.comp_title}</h2>

          <div className="overflow-x-auto bg-white border border-borderline rounded-lg">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11.5px] uppercase text-[#526058]">
                  <th className="py-3 px-4">Evaluation Parameter</th>
                  <th className="py-3 px-4">Existing Reactive Approach</th>
                  <th className="py-3 px-4">NidanAgro Predictive Platform</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderline">
                <tr>
                  <td className="py-3 px-4 font-semibold">Hardware &amp; Access Cost</td>
                  <td className="py-3 px-4 text-[#526058]">₹30,000+ commercial stations or high crop loss</td>
                  <td className="py-3 px-4 font-semibold text-forest">₹0 API mobile mode / ₹1,200 shared canopy node</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Intervention Window</td>
                  <td className="py-3 px-4 text-[#526058]">Reactive: 3–5 days post-infection after leaf damage</td>
                  <td className="py-3 px-4 font-semibold text-forest">Predictive: 48–72 hours prior to spore germination</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Spatial Resolution</td>
                  <td className="py-3 px-4 text-[#526058]">Coarse district/tehsil forecasts missing canopy dew</td>
                  <td className="py-3 px-4 font-semibold text-forest">Hyper-local field canopy temperature &amp; wetness</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Farmer Usability</td>
                  <td className="py-3 px-4 text-[#526058]">Technical weather charts or daytime photo scanning</td>
                  <td className="py-3 px-4 font-semibold text-forest">One-click crop selection &amp; plain vernacular alerts</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Supported Crops Grid */}
      <section id="crops-section" className="py-14 border-t border-borderline">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
            DIGITIZED EPIDEMIOLOGICAL MODELS
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-8">{t.crops_title}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {crops.map((crop) => {
              const ruleCount = diseases.filter((d) => d.cropId === crop.id).length;
              return (
                <button
                  key={crop.id}
                  onClick={() => onSelectCropAndLaunch(crop.id)}
                  className="text-left bg-white border border-borderline hover:border-forest rounded-lg p-5 transition-colors"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-base">
                      {lang === 'mr' ? crop.mr : crop.en}
                    </h4>
                    <span className="tabular-mono text-[10.5px] uppercase text-[#526058]">
                      {crop.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#526058] mb-3">
                    <em>{crop.sci}</em> • {crop.stages}
                  </p>
                  <div className="tabular-mono text-xs font-semibold text-forest">
                    {ruleCount} University Disease Models &rarr;
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* UN SDGs */}
      <section id="sdg-section" className="py-14 border-t border-borderline bg-stonesubtle">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
            MEASURABLE IMPACT &amp; UN SDGS
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-8">
            Aligned with National Agrarian Resilience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-borderline rounded-lg p-6">
              <span className="inline-block px-2 py-0.5 bg-forest-soft text-forest tabular-mono text-xs font-bold rounded mb-3">
                SDG 02
              </span>
              <h3 className="text-base font-bold mb-2">Zero Hunger</h3>
              <p className="text-[13.5px] text-[#526058]">
                Contains preventable seasonal crop yield losses under 10% across 126M+ small and marginal Indian farm holdings.
              </p>
            </div>
            <div className="bg-white border border-borderline rounded-lg p-6">
              <span className="inline-block px-2 py-0.5 bg-forest-soft text-forest tabular-mono text-xs font-bold rounded mb-3">
                SDG 12
              </span>
              <h3 className="text-base font-bold mb-2">Responsible Production</h3>
              <p className="text-[13.5px] text-[#526058]">
                Cuts redundant calendar-based pesticide sprays by 35–40%, protecting soil microbiota and rural groundwater tables.
              </p>
            </div>
            <div className="bg-white border border-borderline rounded-lg p-6">
              <span className="inline-block px-2 py-0.5 bg-forest-soft text-forest tabular-mono text-xs font-bold rounded mb-3">
                SDG 01
              </span>
              <h3 className="text-base font-bold mb-2">No Poverty</h3>
              <p className="text-[13.5px] text-[#526058]">
                Saves ₹3,000–₹4,500 per acre per season in input costs, shielding smallholder families from crop-failure debt traps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-auto bg-white border-t border-borderline py-6 text-xs text-[#526058]">
        <div className="max-w-[1180px] mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div>
            <strong className="text-[#141A17]">NidanAgro (निदान ॲग्रो)</strong> — Hyper-Local Agrometeorological Decision Support System
          </div>
          <div className="tabular-mono">Seva Innovation Challenge 2026 • React + TypeScript Architecture</div>
        </div>
      </footer>
    </div>
  );
};
