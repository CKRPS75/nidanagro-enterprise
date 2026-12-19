import React, { useState } from 'react';
import { CropProfile, DiseaseThresholdRule, UserRole } from '../../types/agronomy';

interface KvkAdminBuilderProps {
  role: UserRole;
  onSwitchToAdmin: () => void;
  crops: CropProfile[];
  diseases: DiseaseThresholdRule[];
  onAddCrop: (crop: CropProfile) => void;
  onAddDisease: (rule: DiseaseThresholdRule) => void;
  onDeleteDisease: (id: string) => void;
  onResetDefaults: () => void;
}

export const KvkAdminBuilder: React.FC<KvkAdminBuilderProps> = ({
  role,
  onSwitchToAdmin,
  crops,
  diseases,
  onAddCrop,
  onAddDisease,
  onDeleteDisease,
  onResetDefaults
}) => {
  // Crop Form State
  const [cropEn, setCropEn] = useState('');
  const [cropMr, setCropMr] = useState('');
  const [cropSci, setCropSci] = useState('');
  const [cropCat, setCropCat] = useState<'Horticulture' | 'Cash Crop' | 'Cereal / Pulse'>('Horticulture');
  const [cropStages, setCropStages] = useState('Vegetative, Flowering, Fruiting');

  // Disease Form State
  const [disCropId, setDisCropId] = useState(crops[0]?.id || 'grapes');
  const [disType, setDisType] = useState<'Fungal' | 'Bacterial' | 'Insect Pest' | 'Viral Vector'>('Fungal');
  const [disEn, setDisEn] = useState('');
  const [disMr, setDisMr] = useState('');
  const [disSci, setDisSci] = useState('');
  const [disUni, setDisUni] = useState('MPKV Rahuri');
  const [tMin, setTMin] = useState(21);
  const [tMax, setTMax] = useState(30);
  const [rhMin, setRhMin] = useState(85);
  const [wetMin, setWetMin] = useState(6);
  const [organic, setOrganic] = useState('');
  const [chemical, setChemical] = useState('');

  if (role !== 'admin') {
    return (
      <div className="p-6 max-w-[1280px]">
        <div className="bg-white border border-borderline rounded-lg p-6">
          <h3 className="text-base font-bold">KVK Agronomy Admin Access Required</h3>
          <p className="text-xs text-[#526058] mt-1">
            You are currently signed in with a Farmer/FPO Field account. Switch to KVK Agronomy Admin to add new crops or Krishi Vidyapeeth epidemiological rules.
          </p>
          <button
            onClick={onSwitchToAdmin}
            className="mt-4 px-4 py-2 bg-forest text-white rounded-md text-xs font-semibold hover:bg-forest-hover"
          >
            Switch to KVK Agronomy Admin
          </button>
        </div>
      </div>
    );
  }

  const submitCrop = (e: React.FormEvent) => {
    e.preventDefault();
    const id = cropEn.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now().toString().slice(-3);
    onAddCrop({
      id,
      en: cropEn.trim(),
      mr: cropMr.trim(),
      sci: cropSci.trim(),
      category: cropCat,
      stages: cropStages.trim()
    });
    setCropEn('');
    setCropMr('');
    setCropSci('');
  };

  const submitDisease = (e: React.FormEvent) => {
    e.preventDefault();
    onAddDisease({
      id: 'd_' + Date.now(),
      cropId: disCropId,
      type: disType,
      en: disEn.trim(),
      mr: disMr.trim(),
      sci: disSci.trim(),
      uni: disUni.trim(),
      tMin,
      tMax,
      rhMin,
      wetMin,
      lead: '48–72 hrs',
      organic: organic.trim(),
      chemical: chemical.trim()
    });
    setDisEn('');
    setDisMr('');
    setDisSci('');
    setOrganic('');
    setChemical('');
  };

  return (
    <div className="p-6 max-w-[1280px] space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Form 1: Add Crop */}
        <div className="bg-white border border-borderline rounded-lg p-5">
          <h3 className="text-base font-bold">1. Register New Plant / Crop Profile</h3>
          <p className="text-xs text-[#526058] mt-0.5">
            Adds crop across Landing Page, Command Center &amp; Knowledge Base
          </p>

          <form onSubmit={submitCrop} className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Crop Name (English) *</label>
                <input
                  type="text"
                  placeholder="e.g., Onion"
                  value={cropEn}
                  onChange={(e) => setCropEn(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Crop Name (Marathi) *</label>
                <input
                  type="text"
                  placeholder="e.g., कांदा"
                  value={cropMr}
                  onChange={(e) => setCropMr(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Botanical Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Allium cepa"
                  value={cropSci}
                  onChange={(e) => setCropSci(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={cropCat}
                  onChange={(e) =>
                    setCropCat(e.target.value as 'Horticulture' | 'Cash Crop' | 'Cereal / Pulse')
                  }
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs bg-white"
                >
                  <option value="Horticulture">Horticulture</option>
                  <option value="Cash Crop">Cash Crop</option>
                  <option value="Cereal / Pulse">Cereal / Pulse</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Vulnerable Growth Stages</label>
              <input
                type="text"
                value={cropStages}
                onChange={(e) => setCropStages(e.target.value)}
                required
                className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-forest text-white rounded-md text-xs font-semibold hover:bg-forest-hover"
            >
              Save &amp; Publish Crop
            </button>
          </form>
        </div>

        {/* Form 2: Add Disease Threshold */}
        <div className="bg-white border border-borderline rounded-lg p-5">
          <h3 className="text-base font-bold">2. Add Krishi Vidyapeeth Disease / Pest Rule</h3>
          <p className="text-xs text-[#526058] mt-0.5">
            Define microclimatic incubation thresholds for predictive alerting
          </p>

          <form onSubmit={submitDisease} className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Target Crop *</label>
                <select
                  value={disCropId}
                  onChange={(e) => setDisCropId(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs bg-white"
                >
                  {crops.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Pathogen Type *</label>
                <select
                  value={disType}
                  onChange={(e) =>
                    setDisType(
                      e.target.value as 'Fungal' | 'Bacterial' | 'Insect Pest' | 'Viral Vector'
                    )
                  }
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs bg-white"
                >
                  <option value="Fungal">Fungal</option>
                  <option value="Bacterial">Bacterial</option>
                  <option value="Insect Pest">Insect Pest</option>
                  <option value="Viral Vector">Viral Vector</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Disease / Pest Name (EN) *</label>
                <input
                  type="text"
                  placeholder="e.g., Purple Blotch"
                  value={disEn}
                  onChange={(e) => setDisEn(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Name (Marathi) *</label>
                <input
                  type="text"
                  placeholder="e.g., करपा रोग"
                  value={disMr}
                  onChange={(e) => setDisMr(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Scientific Pathogen *</label>
                <input
                  type="text"
                  placeholder="e.g., Alternaria porri"
                  value={disSci}
                  onChange={(e) => setDisSci(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">University Source *</label>
                <input
                  type="text"
                  value={disUni}
                  onChange={(e) => setDisUni(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold mb-1">Min Temp (°C)</label>
                <input
                  type="number"
                  value={tMin}
                  onChange={(e) => setTMin(parseFloat(e.target.value))}
                  required
                  className="w-full px-2.5 py-1.5 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Max Temp (°C)</label>
                <input
                  type="number"
                  value={tMax}
                  onChange={(e) => setTMax(parseFloat(e.target.value))}
                  required
                  className="w-full px-2.5 py-1.5 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Min RH (%)</label>
                <input
                  type="number"
                  value={rhMin}
                  onChange={(e) => setRhMin(parseInt(e.target.value, 10))}
                  required
                  className="w-full px-2.5 py-1.5 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Dew Hrs</label>
                <input
                  type="number"
                  step="0.5"
                  value={wetMin}
                  onChange={(e) => setWetMin(parseFloat(e.target.value))}
                  required
                  className="w-full px-2.5 py-1.5 border border-[#CBD2C5] rounded-md text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Organic / Biocontrol Preventive Action *
              </label>
              <input
                type="text"
                placeholder="e.g., Foliar spray of Trichoderma viride 5g/L"
                value={organic}
                onChange={(e) => setOrganic(e.target.value)}
                required
                className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Targeted Chemical Preventive Dosage *
              </label>
              <input
                type="text"
                placeholder="e.g., Mancozeb 75% WP @ 2.5g/L water"
                value={chemical}
                onChange={(e) => setChemical(e.target.value)}
                required
                className="w-full px-3 py-2 border border-[#CBD2C5] rounded-md text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-forest text-white rounded-md text-xs font-semibold hover:bg-forest-hover"
            >
              Add Rule to Predictive Engine
            </button>
          </form>
        </div>
      </div>

      {/* Active Rules Table */}
      <div className="bg-white border border-borderline rounded-lg p-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-base font-bold">
            Active Digitized Crop-Pathogen Models ({diseases.length})
          </h3>
          <button
            onClick={onResetDefaults}
            className="px-3 py-1.5 bg-white border border-[#CBD2C5] rounded-md text-xs font-semibold hover:bg-stonesubtle"
          >
            Reset to Default KVK Dataset
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11px] uppercase text-[#526058]">
                <th className="py-2.5 px-3">Crop</th>
                <th className="py-2.5 px-3">Disease / Pest</th>
                <th className="py-2.5 px-3">Thresholds</th>
                <th className="py-2.5 px-3">Source</th>
                <th className="py-2.5 px-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderline">
              {diseases.map((d) => {
                const crop = crops.find((c) => c.id === d.cropId);
                return (
                  <tr key={d.id}>
                    <td className="py-2.5 px-3 font-semibold">{crop ? crop.en : d.cropId}</td>
                    <td className="py-2.5 px-3">
                      {d.en} ({d.mr})
                    </td>
                    <td className="py-2.5 px-3 tabular-mono text-xs">
                      {d.tMin}–{d.tMax}°C | RH &ge;{d.rhMin}% | Dew &ge;{d.wetMin}h
                    </td>
                    <td className="py-2.5 px-3">{d.uni}</td>
                    <td className="py-2.5 px-3">
                      <button
                        onClick={() => onDeleteDisease(d.id)}
                        className="px-2.5 py-1 border border-red-300 text-red-700 rounded text-xs font-semibold hover:bg-red-50"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
