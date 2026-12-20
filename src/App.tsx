import React, { useEffect, useState } from 'react';
import {
  AlertFeedbackStatus,
  AppTab,
  CropProfile,
  DataIngestionMode,
  DiseaseThresholdRule,
  DispatchLogEntry,
  Language,
  TelemetryReading,
  UserRole,
  ViewState
} from './types/agronomy';
import {
  FARM_PLOTS,
  INITIAL_CROPS,
  INITIAL_DISEASES,
  INITIAL_DISPATCH_LOGS
} from './data/kvkDatabase';
import {
  buildSimulated72hForecast,
  fetchOpenMeteo72hForecast,
  fetchOpenMeteoTelemetry
} from './utils/weatherApi';
import {
  EvaluatedSprayHour,
  evaluateSprayWindows,
  findBest3HourSprayWindow,
  formatSprayWindowSummary
} from './utils/sprayWindow';
import { LandingPage } from './components/landing/LandingPage';
import { LoginGate } from './components/auth/LoginGate';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { CommandCenter } from './components/dashboard/CommandCenter';
import { ForecasterView } from './components/forecaster/ForecasterView';
import { KnowledgeBaseView } from './components/knowledge/KnowledgeBaseView';
import { IotHardwareLab } from './components/iot/IotHardwareLab';
import { SprayPlannerView } from './components/planner/SprayPlannerView';
import { WhatsAppAlertsView } from './components/alerts/WhatsAppAlertsView';
import { KvkAdminBuilder } from './components/admin/KvkAdminBuilder';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [lang, setLang] = useState<Language>(
    () => (localStorage.getItem('na_lang') as Language) || 'en'
  );
  const [role, setRole] = useState<UserRole>(
    () => (localStorage.getItem('na_role') as UserRole) || 'farmer'
  );
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [crops, setCrops] = useState<CropProfile[]>(() => {
    const saved = localStorage.getItem('na_crops_v2');
    return saved ? JSON.parse(saved) : INITIAL_CROPS;
  });

  const [diseases, setDiseases] = useState<DiseaseThresholdRule[]>(() => {
    const saved = localStorage.getItem('na_diseases_v2');
    return saved ? JSON.parse(saved) : INITIAL_DISEASES;
  });

  const [selectedPlotId, setSelectedPlotId] = useState<string>('nashik');
  const [selectedCropId, setSelectedCropId] = useState<string>('grapes');
  const [dataMode, setDataMode] = useState<DataIngestionMode>('iot');
  const [telemetry, setTelemetry] = useState<TelemetryReading>({
    temp: 24.2,
    rh: 87,
    wet: 7.5,
    wind: 4.5
  });
  const [apiBannerText, setApiBannerText] = useState<string | null>(null);
  const [dispatchLogs, setDispatchLogs] = useState<DispatchLogEntry[]>(() => {
    const saved = localStorage.getItem('na_dispatch_logs_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_DISPATCH_LOGS;
      }
    }
    return INITIAL_DISPATCH_LOGS;
  });
  const [toast, setToast] = useState<string | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<EvaluatedSprayHour[]>(() =>
    evaluateSprayWindows(
      buildSimulated72hForecast({ temp: 24.2, rh: 87, wet: 7.5, wind: 4.5 })
    )
  );
  const [isLiveForecast, setIsLiveForecast] = useState<boolean>(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    localStorage.setItem('na_crops_v2', JSON.stringify(crops));
  }, [crops]);

  useEffect(() => {
    localStorage.setItem('na_diseases_v2', JSON.stringify(diseases));
  }, [diseases]);

  useEffect(() => {
    localStorage.setItem('na_dispatch_logs_v2', JSON.stringify(dispatchLogs));
  }, [dispatchLogs]);

  useEffect(() => {
    let cancelled = false;
    const plot = FARM_PLOTS.find((p) => p.id === selectedPlotId) || FARM_PLOTS[0];
    fetchOpenMeteo72hForecast(plot, telemetry).then((res) => {
      if (cancelled) return;
      setHourlyForecast(evaluateSprayWindows(res.hourly));
      setIsLiveForecast(res.isLive);
    });
    return () => {
      cancelled = true;
    };
    // Fetch 72h forecast whenever selected plot changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPlotId]);

  const handleUpdateAlertFeedback = (id: string, status: AlertFeedbackStatus) => {
    setDispatchLogs((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              feedback: {
                status,
                verifiedAt: status === 'pending' ? null : new Date().toISOString(),
                note: entry.feedback?.note ?? ''
              }
            }
          : entry
      )
    );
    if (status === 'confirmed') notify('Alert marked as Confirmed Outbreak.');
    else if (status === 'false_alarm') notify('Alert marked as False Alarm.');
    else notify('Alert verification reset to Pending.');
  };

  const toggleLang = () => {
    const next = lang === 'en' ? 'mr' : 'en';
    setLang(next);
    localStorage.setItem('na_lang', next);
  };

  const handleLoginSuccess = (chosenRole: UserRole) => {
    setRole(chosenRole);
    localStorage.setItem('na_role', chosenRole);
    setView('app');
    notify(
      chosenRole === 'admin'
        ? 'Signed in as KVK Agronomy Admin'
        : 'Signed in as Farmer / FPO Field User'
    );
  };

  const handleSwitchRole = () => {
    const nextRole = role === 'admin' ? 'farmer' : 'admin';
    setRole(nextRole);
    localStorage.setItem('na_role', nextRole);
    notify(`Switched role to ${nextRole === 'admin' ? 'KVK Agronomy Admin' : 'Farmer / FPO'}`);
  };

  const handleSelectPlot = async (plotId: string) => {
    setSelectedPlotId(plotId);
    const plot = FARM_PLOTS.find((p) => p.id === plotId);
    if (plot) {
      setSelectedCropId(plot.defaultCropId);
      if (dataMode === 'api') {
        const res = await fetchOpenMeteoTelemetry(plot);
        setTelemetry(res.telemetry);
        setApiBannerText(
          res.isLive
            ? `Live Open-Meteo Synced (${plot.name}): Temp ${res.telemetry.temp}°C, RH ${res.telemetry.rh}%, Wind ${res.telemetry.wind} km/h`
            : `Offline Fallback Active (${plot.name}): Using cached regional meteorological feed.`
        );
      }
    }
  };

  const handleChangeDataMode = async (mode: DataIngestionMode) => {
    setDataMode(mode);
    if (mode === 'api') {
      const plot = FARM_PLOTS.find((p) => p.id === selectedPlotId) || FARM_PLOTS[0];
      setApiBannerText('Syncing live regional coordinates from Open-Meteo API...');
      const res = await fetchOpenMeteoTelemetry(plot);
      setTelemetry(res.telemetry);
      setApiBannerText(
        res.isLive
          ? `Live Open-Meteo Synced (${plot.name}): Temp ${res.telemetry.temp}°C, RH ${res.telemetry.rh}%, Wind ${res.telemetry.wind} km/h`
          : `Offline Fallback Active (${plot.name}): Using cached regional meteorological feed.`
      );
    } else {
      setApiBannerText(null);
    }
  };

  const activeCrop = crops.find((c) => c.id === selectedCropId) || crops[0];
  const activePlot = FARM_PLOTS.find((p) => p.id === selectedPlotId) || FARM_PLOTS[0];
  const activeCropRules = diseases.filter((d) => d.cropId === activeCrop.id);
  const primaryRule = activeCropRules[0] || diseases[0];
  const bestSprayWindow = findBest3HourSprayWindow(hourlyForecast);
  const sprayWindowSummary = formatSprayWindowSummary(bestSprayWindow, lang);

  if (view === 'landing') {
    return (
      <LandingPage
        crops={crops}
        diseases={diseases}
        lang={lang}
        onToggleLang={toggleLang}
        onNavigateLogin={() => setView('login')}
        onSelectCropAndLaunch={(cropId) => {
          setSelectedCropId(cropId);
          setActiveTab('dashboard');
          setView('app');
        }}
      />
    );
  }

  if (view === 'login') {
    return (
      <LoginGate
        lang={lang}
        onToggleLang={toggleLang}
        onBackLanding={() => setView('landing')}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen flex bg-stonebg">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        role={role}
        onSwitchRole={handleSwitchRole}
        onExitLanding={() => setView('landing')}
        lang={lang}
      />

      <main className="flex-1 min-w-0 flex flex-col">
        <Topbar
          activeTab={activeTab}
          plots={FARM_PLOTS}
          selectedPlotId={selectedPlotId}
          onSelectPlot={handleSelectPlot}
          crops={crops}
          selectedCropId={selectedCropId}
          onSelectCrop={setSelectedCropId}
          lang={lang}
          onToggleLang={toggleLang}
        />

        {activeTab === 'dashboard' && (
          <CommandCenter
            crop={activeCrop}
            rules={activeCropRules}
            telemetry={telemetry}
            onUpdateTelemetry={setTelemetry}
            dataMode={dataMode}
            onChangeDataMode={handleChangeDataMode}
            apiBannerText={apiBannerText}
            sprayWindowSummary={sprayWindowSummary}
            lang={lang}
          />
        )}

        {activeTab === 'forecaster' && (
          <ForecasterView
            primaryRule={primaryRule}
            telemetry={telemetry}
            hourlyForecast={hourlyForecast}
            bestSprayWindow={bestSprayWindow}
            isLiveForecast={isLiveForecast}
            plotName={activePlot.name}
            lang={lang}
          />
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeBaseView crops={crops} diseases={diseases} />
        )}

        {activeTab === 'iot' && <IotHardwareLab />}

        {activeTab === 'planner' && (
          <SprayPlannerView
            crop={activeCrop}
            primaryRule={primaryRule}
            bestSprayWindow={bestSprayWindow}
            isLiveForecast={isLiveForecast}
            lang={lang}
          />
        )}

        {activeTab === 'alerts' && (
          <WhatsAppAlertsView
            plot={activePlot}
            crop={activeCrop}
            primaryRule={primaryRule}
            telemetry={telemetry}
            sprayWindowSummary={sprayWindowSummary}
            lang={lang}
            logs={dispatchLogs}
            onDispatchLog={(entry) => {
              setDispatchLogs([entry, ...dispatchLogs]);
              notify('WhatsApp & SMS preventive advisory dispatched.');
            }}
            onUpdateFeedback={handleUpdateAlertFeedback}
          />
        )}

        {activeTab === 'admin' && (
          <KvkAdminBuilder
            role={role}
            onSwitchToAdmin={handleSwitchRole}
            crops={crops}
            diseases={diseases}
            dispatchLogs={dispatchLogs}
            onAddCrop={(newCrop) => {
              setCrops([...crops, newCrop]);
              notify(`Published new crop "${newCrop.en}" across all modules.`);
            }}
            onAddDisease={(newRule) => {
              setDiseases([newRule, ...diseases]);
              notify(`Added Krishi Vidyapeeth rule for "${newRule.en}".`);
            }}
            onDeleteDisease={(id) => {
              setDiseases(diseases.filter((d) => d.id !== id));
              notify('Disease rule removed.');
            }}
            onResetDefaults={() => {
              setCrops(INITIAL_CROPS);
              setDiseases(INITIAL_DISEASES);
              setDispatchLogs(INITIAL_DISPATCH_LOGS);
              notify('Reset database to default Krishi Vidyapeeth models.');
            }}
          />
        )}
      </main>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#141A17] text-white px-4 py-2.5 rounded-md text-xs font-medium border border-slate-700">
          {toast}
        </div>
      )}
    </div>
  );
}
