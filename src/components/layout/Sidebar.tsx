import React from 'react';
import {
  LayoutGrid,
  Activity,
  BookOpen,
  Cpu,
  FlaskConical,
  MessageSquare,
  ShieldCheck,
  PanelLeft,
  Leaf
} from 'lucide-react';
import { AppTab, Language, UserRole } from '../../types/agronomy';
import { TRANSLATIONS } from '../../data/translations';

interface SidebarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  role: UserRole;
  onSwitchRole: () => void;
  onExitLanding: () => void;
  lang: Language;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  role,
  onSwitchRole,
  onExitLanding,
  lang
}) => {
  const t = TRANSLATIONS[lang];

  const navItems: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: t.nav_cmd, icon: <LayoutGrid className="w-4 h-4 shrink-0" /> },
    { id: 'forecaster', label: t.nav_fc, icon: <Activity className="w-4 h-4 shrink-0" /> },
    { id: 'knowledge', label: t.nav_kb, icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'iot', label: t.nav_iot, icon: <Cpu className="w-4 h-4 shrink-0" /> },
    { id: 'planner', label: t.nav_spray, icon: <FlaskConical className="w-4 h-4 shrink-0" /> },
    { id: 'alerts', label: t.nav_wa, icon: <MessageSquare className="w-4 h-4 shrink-0" /> }
  ];

  return (
    <aside
      className={`bg-white border-r border-borderline flex flex-col shrink-0 transition-all duration-200 ${
        collapsed ? 'w-[72px]' : 'w-[260px]'
      }`}
    >
      <div className="h-16 px-4 border-b border-borderline flex items-center justify-between">
        <button
          onClick={onExitLanding}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="w-8 h-8 rounded-md bg-forest text-white flex items-center justify-center shrink-0">
            <Leaf className="w-4 h-4" />
          </div>
          {!collapsed && (
            <div>
              <span className="font-display font-extrabold text-[15px] block leading-tight">
                NidanAgro
              </span>
              <span className="text-[11px] text-[#526058] block">निदान ॲग्रो</span>
            </div>
          )}
        </button>
        <button
          onClick={onToggleCollapse}
          title="Toggle Sidebar"
          className="p-1.5 border border-borderline rounded-md text-[#526058] hover:bg-stonesubtle hover:text-[#141A17]"
        >
          <PanelLeft className="w-4 h-4" />
        </button>
      </div>

      {!collapsed && (
        <div className="px-4 pt-4 pb-1.5 tabular-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#526058]">
          {lang === 'mr' ? 'कामकाज' : 'Operations'}
        </div>
      )}

      <nav className="px-2.5 py-1 flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] transition-colors ${
                active
                  ? 'bg-forest-soft text-forest border border-forest-border font-semibold'
                  : 'text-[#526058] hover:bg-stonesubtle hover:text-[#141A17] border border-transparent font-medium'
              }`}
            >
              {item.icon}
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}

        <div className="h-px bg-borderline my-2.5 mx-1.5" />

        {!collapsed && (
          <div className="px-2 pb-1 tabular-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#526058]">
            {lang === 'mr' ? 'संशोधन आणि प्रशासन' : 'Research & Admin'}
          </div>
        )}

        <button
          onClick={() => onSelectTab('admin')}
          className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] transition-colors ${
            activeTab === 'admin'
              ? 'bg-forest-soft text-forest border border-forest-border font-semibold'
              : 'text-[#526058] hover:bg-stonesubtle hover:text-[#141A17] border border-transparent font-medium'
          }`}
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          {!collapsed && <span className="truncate">{t.nav_admin}</span>}
        </button>
      </nav>

      <div className="p-3.5 border-t border-borderline flex flex-col gap-2">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-8 h-8 rounded-md bg-forest text-white tabular-mono text-xs font-bold flex items-center justify-center shrink-0">
            {role === 'admin' ? 'KV' : 'FM'}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <strong className="block text-[12.5px] truncate">
                {lang === 'mr'
                  ? role === 'admin'
                    ? 'KVK कृषी तज्ज्ञ'
                    : 'शेतकरी / FPO'
                  : role === 'admin'
                  ? 'KVK Agronomy Admin'
                  : 'Farmer / FPO'}
              </strong>
              <span className="block text-[11px] text-[#526058] truncate">
                {lang === 'mr'
                  ? role === 'admin'
                    ? 'MPKV संशोधन प्रवेश'
                    : 'शेतकरी सल्ला प्रवेश'
                  : role === 'admin'
                  ? 'MPKV Research Access'
                  : 'Field Advisory Access'}
              </span>
            </div>
          )}
        </div>

        {!collapsed && (
          <>
            <button
              onClick={onSwitchRole}
              className="w-full py-1.5 px-3 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
            >
              {lang === 'mr'
                ? role === 'admin'
                  ? 'शेतकरी मोडमध्ये पहा'
                  : 'KVK तज्ज्ञ मोडवर जा'
                : role === 'admin'
                ? 'Switch to Farmer View'
                : 'Switch to KVK Admin'}
            </button>
            <button
              onClick={onExitLanding}
              className="w-full py-1 text-xs font-medium text-[#526058] hover:text-[#141A17]"
            >
              {lang === 'mr' ? 'मुख्य पानावर जा' : 'Exit to Landing Page'}
            </button>
          </>
        )}
      </div>
    </aside>
  );
};
