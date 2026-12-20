import React, { useState } from 'react';
import { CropProfile, DiseaseThresholdRule, Language } from '../../types/agronomy';

interface KnowledgeBaseViewProps {
  crops: CropProfile[];
  diseases: DiseaseThresholdRule[];
  lang: Language;
}

export const KnowledgeBaseView: React.FC<KnowledgeBaseViewProps> = ({
  crops,
  diseases,
  lang
}) => {
  const [query, setQuery] = useState('');
  const [cropFilter, setCropFilter] = useState('all');

  const filtered = diseases.filter((d) => {
    if (cropFilter !== 'all' && d.cropId !== cropFilter) return false;
    const crop = crops.find((c) => c.id === d.cropId);
    const hay = `${crop ? crop.en + ' ' + crop.mr : ''} ${d.en} ${d.mr} ${d.sci} ${d.uni}`.toLowerCase();
    return hay.includes(query.toLowerCase());
  });

  return (
    <div className="p-6 max-w-[1280px]">
      <div className="bg-white border border-borderline rounded-lg p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <input
            type="text"
            placeholder={
              lang === 'mr'
                ? 'पीक, रोग किंवा विद्यापीठानुसार शोधा'
                : 'Search by crop, disease or university'
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="md:col-span-2 px-3 py-2 border border-[#CBD2C5] rounded-md text-xs focus:outline-none focus:border-forest"
          />
          <select
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            className="px-3 py-2 border border-[#CBD2C5] rounded-md text-xs bg-white focus:outline-none focus:border-forest"
          >
            <option value="all">{lang === 'mr' ? 'सर्व पिके' : 'All crops'}</option>
            {crops.map((c) => (
              <option key={c.id} value={c.id}>
                {lang === 'mr' ? c.mr : c.en}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11px] uppercase text-[#526058]">
                <th className="py-2.5 px-3">{lang === 'mr' ? 'पीक' : 'Crop'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'रोग / कीड' : 'Disease / Pest'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'प्रकार' : 'Type'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'तापमान मर्यादा' : 'Temp Window'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'किमान आर्द्रता / दव' : 'Min RH / Dew'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'आगाऊ वेळ' : 'Lead Time'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'विद्यापीठ स्रोत' : 'University Source'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderline">
              {filtered.map((d) => {
                const crop = crops.find((c) => c.id === d.cropId);
                return (
                  <tr key={d.id}>
                    <td className="py-3 px-3 font-semibold">
                      {crop ? (lang === 'mr' ? crop.mr : crop.en) : d.cropId}
                    </td>
                    <td className="py-3 px-3">
                      <strong>{lang === 'mr' ? d.mr : d.en}</strong>
                      <div className="text-xs text-[#526058]">
                        {lang === 'mr' ? d.en : d.mr} (<em>{d.sci}</em>)
                      </div>
                    </td>
                    <td className="py-3 px-3">{d.type}</td>
                    <td className="py-3 px-3 tabular-mono">
                      {d.tMin}–{d.tMax}°C
                    </td>
                    <td className="py-3 px-3 tabular-mono">
                      &ge;{d.rhMin}% / &ge;{d.wetMin}h
                    </td>
                    <td className="py-3 px-3 tabular-mono">{d.lead}</td>
                    <td className="py-3 px-3">{d.uni}</td>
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
