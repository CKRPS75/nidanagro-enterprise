import React from 'react';
import { Language } from '../../types/agronomy';

interface IotHardwareLabProps {
  lang: Language;
}

export const IotHardwareLab: React.FC<IotHardwareLabProps> = ({ lang }) => {
  const bom =
    lang === 'mr'
      ? [
          { item: 'ESP32 NodeMCU', role: 'मुख्य चिप + Wi-Fi/BLE डेटा पाठवणे', cost: '₹४५०' },
          { item: 'DHT22 / AM2302', role: 'पिकातील तापमान व आर्द्रता (±२%)', cost: '₹२५०' },
          { item: 'पानांवरील ओलावा पट्टी', role: 'दव किती वेळ राहिला ते मोजणे', cost: '₹१२०' },
          { item: '18650 बॅटरी + TP4056', role: 'बॅटरी आणि चार्जिंग सर्किट', cost: '₹१८०' },
          { item: '5V / 1W सौर पॅनेल', role: 'दिवसा आपोआप चार्जिंग', cost: '₹९०' },
          { item: 'IP65 बॉक्स', role: 'पावसापासून सुरक्षित कव्हर', cost: '₹११०' }
        ]
      : [
          { item: 'ESP32 NodeMCU', role: 'MCU + Wi-Fi/BLE Telemetry', cost: '₹450' },
          { item: 'DHT22 / AM2302', role: 'Canopy Temp & RH (±2%)', cost: '₹250' },
          { item: 'Resistive Leaf Plate', role: 'Surface Dew Duration', cost: '₹120' },
          { item: '18650 Cell + TP4056', role: 'Battery & Charge IC', cost: '₹180' },
          { item: '5V / 1W Solar Panel', role: 'Autonomous Daytime Charge', cost: '₹90' },
          { item: 'IP65 Enclosure', role: 'Weatherproof Field Housing', cost: '₹110' }
        ];

  return (
    <div className="p-6 max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="bg-white border border-borderline rounded-lg p-5">
        <h3 className="text-base font-bold">
          {lang === 'mr' ? 'सेन्सर नोड' : 'The sensor node'}
        </h3>
        <p className="text-xs text-[#526058] mt-0.5">
          {lang === 'mr'
            ? 'हा कसा बनवला आहे, वायरिंग कशी आहे आणि खर्च किती येतो. येथे दाखवलेले आकडे नमुन्यादाखल आहेत.'
            : 'What it is made of, how it is wired, and what it costs. The readings shown are samples.'}
        </p>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="p-3 bg-stonebg border border-borderline rounded-md">
            <span className="text-[11px] text-[#526058] block">
              {lang === 'mr' ? 'बॅटरी' : 'Li-Ion Battery'}
            </span>
            <strong className="tabular-mono text-sm">
              {lang === 'mr' ? '4.12 V (९४%)' : '4.12 V (94%)'}
            </strong>
          </div>
          <div className="p-3 bg-stonebg border border-borderline rounded-md">
            <span className="text-[11px] text-[#526058] block">
              {lang === 'mr' ? 'सौर ऊर्जा' : 'Solar Input'}
            </span>
            <strong className="tabular-mono text-sm">
              {lang === 'mr' ? '5.35 V चार्जिंग सुरू' : '5.35 V Charging'}
            </strong>
          </div>
          <div className="p-3 bg-stonebg border border-borderline rounded-md">
            <span className="text-[11px] text-[#526058] block">
              {lang === 'mr' ? 'नेटवर्क संपर्क' : 'Telemetry Uplink'}
            </span>
            <strong className="tabular-mono text-sm">Wi-Fi / GSM (-64 dBm)</strong>
          </div>
          <div className="p-3 bg-stonebg border border-borderline rounded-md">
            <span className="text-[11px] text-[#526058] block">
              {lang === 'mr' ? 'ऑफलाइन साठा' : 'SPIFFS Offline Cache'}
            </span>
            <strong className="tabular-mono text-sm">
              {lang === 'mr' ? '० प्रलंबित नोंदी' : '0 Pending Packets'}
            </strong>
          </div>
        </div>

        <h4 className="text-sm font-bold mt-5 mb-2">
          {lang === 'mr' ? 'वायरिंग जोडणी' : 'Hardware Pinout Wiring'}
        </h4>
        <div className="bg-[#141A17] text-slate-200 p-3.5 rounded-md tabular-mono text-xs leading-relaxed">
          <div>ESP32 GPIO 4 &rarr; DHT22 Data (3.3V Pull-up 10k&Omega;)</div>
          <div>ESP32 GPIO 34 &rarr; Resistive Leaf Wetness Plate (ADC1)</div>
          <div>ESP32 GPIO 35 &rarr; Battery Voltage Divider (100k/100k)</div>
          <div>TP4056 OUT+ &rarr; 3.3V LDO Regulator &rarr; ESP32 VIN</div>
        </div>
      </div>

      <div className="bg-white border border-borderline rounded-lg p-5">
        <h3 className="text-base font-bold">
          {lang === 'mr' ? 'सुटे भाग आणि खर्चाची यादी (BOM)' : 'Itemized Node Bill of Materials (BOM)'}
        </h3>
        <p className="text-xs text-[#526058] mt-0.5">
          {lang === 'mr'
            ? '२–३ एकर शेतासाठी ₹१,२०० मध्ये तयार होणारा सेन्सर नोड'
            : 'Sub-₹1,200 open hardware specification covering 2–3 contiguous acres'}
        </p>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11px] uppercase text-[#526058]">
                <th className="py-2.5 px-3">{lang === 'mr' ? 'भाग' : 'Component'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'काम' : 'Function'}</th>
                <th className="py-2.5 px-3">{lang === 'mr' ? 'किंमत' : 'Unit Cost'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderline">
              {bom.map((row) => (
                <tr key={row.item}>
                  <td className="py-2.5 px-3">{row.item}</td>
                  <td className="py-2.5 px-3 text-[#526058]">{row.role}</td>
                  <td className="py-2.5 px-3 tabular-mono">{row.cost}</td>
                </tr>
              ))}
              <tr className="bg-forest-soft font-bold">
                <td className="py-2.5 px-3">
                  {lang === 'mr' ? 'एकूण खर्च' : 'Total Edge Node Cost'}
                </td>
                <td className="py-2.5 px-3">
                  {lang === 'mr' ? '२–३ एकरांसाठी' : 'Per 2–3 Acre Cluster'}
                </td>
                <td className="py-2.5 px-3 tabular-mono text-forest">
                  {lang === 'mr' ? '₹१,२००' : '₹1,200'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
