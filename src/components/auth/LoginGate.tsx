import React, { useState } from 'react';
import { Leaf } from 'lucide-react';
import { Language, UserRole } from '../../types/agronomy';

interface LoginGateProps {
  lang: Language;
  onToggleLang: () => void;
  onBackLanding: () => void;
  onLoginSuccess: (role: UserRole) => void;
}

export const LoginGate: React.FC<LoginGateProps> = ({
  onToggleLang,
  onBackLanding,
  onLoginSuccess
}) => {
  const [email, setEmail] = useState('farmer@nidanagro.in');
  const [password, setPassword] = useState('demo123');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isAdmin =
      email.toLowerCase().includes('admin') || email.toLowerCase().includes('kvk');
    onLoginSuccess(isAdmin ? 'admin' : 'farmer');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-stonebg">
      <div className="w-full max-w-[440px] bg-white border border-[#CBD2C5] rounded-lg p-7">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={onBackLanding}
            className="text-xs font-medium text-[#526058] hover:text-[#141A17]"
          >
            &larr; Back to Overview
          </button>
          <button
            onClick={onToggleLang}
            className="px-2.5 py-1 bg-white border border-[#CBD2C5] rounded tabular-mono text-xs font-semibold hover:bg-stonesubtle"
          >
            मराठी / EN
          </button>
        </div>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-md bg-forest text-white flex items-center justify-center shrink-0">
            <Leaf className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Platform Access Gate</h2>
            <p className="text-xs text-[#526058]">
              Select an operational role to enter the NidanAgro workspace.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Account Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs focus:outline-none focus:border-forest"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Access Passkey</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs focus:outline-none focus:border-forest"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-forest text-white rounded-md text-xs font-semibold hover:bg-forest-hover"
          >
            Sign In to Workspace
          </button>
        </form>

        <div className="relative text-center my-5 border-t border-borderline">
          <span className="relative -top-2.5 bg-white px-2.5 tabular-mono text-[10.5px] text-[#526058]">
            QUICK EVALUATOR ROLE ACCESS
          </span>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => onLoginSuccess('farmer')}
            className="w-full text-left p-3 bg-stonebg border border-[#CBD2C5] hover:border-forest hover:bg-forest-soft rounded-md transition-colors"
          >
            <div className="flex justify-between items-center mb-1">
              <strong className="text-xs">Farmer / FPO Field User</strong>
              <span className="px-1.5 py-0.5 bg-white border border-[#CBD2C5] rounded tabular-mono text-[10px] font-semibold">
                FIELD ACCESS
              </span>
            </div>
            <p className="text-[11.5px] text-[#526058]">
              Command Center, 72h Forecaster, Spray Calculator &amp; WhatsApp Alerts
            </p>
          </button>

          <button
            type="button"
            onClick={() => onLoginSuccess('admin')}
            className="w-full text-left p-3 bg-stonebg border border-[#CBD2C5] hover:border-forest hover:bg-forest-soft rounded-md transition-colors"
          >
            <div className="flex justify-between items-center mb-1">
              <strong className="text-xs">KVK Agronomy Admin</strong>
              <span className="px-1.5 py-0.5 bg-forest text-white rounded tabular-mono text-[10px] font-semibold">
                ADMIN + BUILDER
              </span>
            </div>
            <p className="text-[11.5px] text-[#526058]">
              Full Field Access + Add New Crops &amp; Krishi Vidyapeeth Disease Rules
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};
