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
            {lang === 'mr' ? 'थेट हवामान नोंद:' : 'LIVE TELEMETRY STREAM:'}
          </span>
          <span className="tabular-mono">
            {lang === 'mr'
              ? 'प्लॉट #०१ नाशिक (थॉम्पसन द्राक्षे): तापमान २४.२°C | आर्द्रता ८७% | पानांवरील ओलावा ७.५ तास | केवडा धोका: उच्च (५४ तास आधी)'
              : 'Plot #01 Nashik (Thompson Grapes): Temp 24.2°C | Canopy RH 87% | Leaf Wetness 7.5h | Downy Mildew Risk: HIGH (54h Lead)'}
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-borderline">
              <div>
                <span className="tabular-mono text-xl font-bold text-forest block">
                  {lang === 'mr' ? '४८–७२ तास' : '48–72 hours'}
                </span>
                <span className="text-xs text-[#526058]">{t.m_lead}</span>
              </div>
              <div>
                <span className="tabular-mono text-xl font-bold text-forest block">
                  {lang === 'mr' ? '₹१,२००' : '₹1,200'}
                </span>
                <span className="text-xs text-[#526058]">{t.m_node}</span>
              </div>
              <div>
                <span className="tabular-mono text-xl font-bold text-forest block">
                  {lang === 'mr'
                    ? `${crops.length} पिके, ${diseases.length} रोग व किडी`
                    : `${crops.length} crops, ${diseases.length} diseases and pests`}
                </span>
                <span className="text-xs text-[#526058]">{t.m_crops}</span>
              </div>
            </div>
          </div>

          {/* Active Incubation Monitor Card */}
          <div className="lg:col-span-5 bg-white border border-[#CBD2C5] rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-stonesubtle border-b border-borderline flex items-center justify-between">
              <span className="tabular-mono text-[11px] font-semibold text-[#526058]">
                {lang === 'mr' ? 'थेट रोग धोका तपासणी' : 'ACTIVE INCUBATION MONITOR'}
              </span>
              <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 tabular-mono text-[10.5px] font-bold">
                {lang === 'mr' ? 'धोका सुरू आहे' : 'ALERT WINDOW ACTIVE'}
              </span>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start gap-3 mb-4">
                <div>
                  <h3 className="text-[15px] font-bold">
                    {lang === 'mr' ? 'केवडा (डाऊनी मिल्ड्यू)' : 'Downy Mildew (Plasmopara viticola)'}
                  </h3>
                  <p className="text-xs text-[#526058] mt-0.5">
                    {lang === 'mr'
                      ? 'पीक: द्राक्षे (थॉम्पसन सीडलेस) • नियम: MPKV राहुरी'
                      : 'Crop: Grapes (Thompson Seedless) • Source: MPKV Rahuri'}
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded bg-red-100 border border-red-300 text-red-800 text-center">
                  <span className="tabular-mono text-lg font-bold block leading-none">
                    {lang === 'mr' ? '८८%' : '88%'}
                  </span>
                  <small className="text-[10px] font-bold">{lang === 'mr' ? 'धोका' : 'RISK'}</small>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 mb-4">
                <div className="p-2.5 bg-stonebg border border-borderline rounded-md">
                  <span className="text-[11px] text-[#526058] block">
                    {lang === 'mr' ? 'तापमान' : 'Canopy Temp'}
                  </span>
                  <strong className="tabular-mono text-base block my-0.5">24.2°C</strong>
                  <span className="tabular-mono text-[10.5px] text-forest">
                    {lang === 'mr' ? 'नियम: २०–२८°C' : 'Rule: 20–28°C'}
                  </span>
                </div>
                <div className="p-2.5 bg-stonebg border border-borderline rounded-md">
                  <span className="text-[11px] text-[#526058] block">
                    {lang === 'mr' ? 'आर्द्रता' : 'Canopy RH'}
                  </span>
                  <strong className="tabular-mono text-base block my-0.5">87.0%</strong>
                  <span className="tabular-mono text-[10.5px] text-forest">
                    {lang === 'mr' ? 'नियम: >८५%' : 'Rule: >85%'}
                  </span>
                </div>
                <div className="p-2.5 bg-stonebg border border-borderline rounded-md">
                  <span className="text-[11px] text-[#526058] block">
                    {lang === 'mr' ? 'पानांवरील ओलावा' : 'Leaf Wetness'}
                  </span>
                  <strong className="tabular-mono text-base block my-0.5">
                    {lang === 'mr' ? '७.५ तास' : '7.5 hrs'}
                  </strong>
                  <span className="tabular-mono text-[10.5px] text-forest">
                    {lang === 'mr' ? 'नियम: ≥६.० तास' : 'Rule: ≥6.0h'}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-300 rounded-md text-xs text-amber-950">
                {lang === 'mr' ? (
                  <>
                    <strong>प्रतिबंधात्मक सल्ला (लक्षणे दिसण्याआधी ५४ तास):</strong> संध्याकाळी दव पडण्यापूर्वी ट्रायकोडर्मा व्हिरिडी (५ ग्रॅम/लिटर) किंवा मॅन्कोझेब ७५% WP ची फवारणी करा.
                  </>
                ) : (
                  <>
                    <strong>Preemptive Advisory (54h before lesion onset):</strong> Apply Trichoderma viride biocontrol (5g/L) or targeted Mancozeb 75% WP contact barrier before evening dew condensation.
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-14 border-t border-borderline bg-stonesubtle">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
            {lang === 'mr' ? 'समस्या' : 'THE PROBLEM'}
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-4">
            {lang === 'mr'
              ? 'रोग डोळ्यांना दिसतो, तेव्हा त्याने पहिली लढाई आधीच जिंकलेली असते.'
              : 'By the time you can see it, it has already won the first round.'}
          </h2>
          <p className="text-sm text-[#526058] max-w-3xl mb-6 leading-relaxed">
            {lang === 'mr'
              ? 'केवडा किंवा करपा यांसारखे रोग पान पिवळे पडल्यावर सुरू होत नाहीत. ते काही दिवस आधीच, एखाद्या दमट रात्री पिकाच्या उबदार व ओलसर कोपऱ्यात सुरू होतात. तुम्ही बांधावरून फिरता तेव्हा सगळे ठीक दिसते. दोन दिवसांनी तसे राहत नाही. मग तुम्ही एकामागोमाग एक फवारण्या करत राहता.'
              : 'Diseases like downy mildew and late blight do not start when a leaf turns yellow. They start days earlier, on a damp night, in a warm and humid corner of your crop. You walk the rows and everything looks fine. Two days later it does not. Then you spray, and spray again, paying for a fight that began without you.'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            <div className="bg-white border border-borderline rounded-lg p-5">
              <h3 className="text-sm font-bold mb-1.5">
                {lang === 'mr'
                  ? 'जिल्ह्याचा अंदाज तुमच्या पिकातली हवा पाहू शकत नाही.'
                  : 'District forecasts cannot see inside your crop.'}
              </h3>
              <p className="text-[13px] text-[#526058]">
                {lang === 'mr'
                  ? 'दाट पिकाखालील आर्द्रता ही बातम्यांमधल्या आर्द्रतेपेक्षा वेगळी असते.'
                  : 'The humidity under a thick canopy is not the humidity in the news.'}
              </p>
            </div>
            <div className="bg-white border border-borderline rounded-lg p-5">
              <h3 className="text-sm font-bold mb-1.5">
                {lang === 'mr'
                  ? 'हवामान केंद्रे लहान शेतकऱ्यांना परवडणारी नाहीत.'
                  : 'Weather stations cost more than most small farms can spare.'}
              </h3>
              <p className="text-[13px] text-[#526058]">
                {lang === 'mr'
                  ? 'त्यांची किंमत हजारो ते लाखो रुपयांच्या घरात असते.'
                  : 'They run to tens of thousands of rupees.'}
              </p>
            </div>
            <div className="bg-white border border-borderline rounded-lg p-5">
              <h3 className="text-sm font-bold mb-1.5">
                {lang === 'mr'
                  ? 'सल्ला सामान्य पत्रकातून येतो, तुमच्या शेतापुरता नसतो.'
                  : 'Advice comes as a bulletin, not as a message about your plot.'}
              </h3>
              <p className="text-[13px] text-[#526058]">
                {lang === 'mr'
                  ? 'विद्यापीठाचे नियम कागदावर राहतात, ते तुमच्या शेतावर लक्ष ठेवत नाहीत.'
                  : 'University thresholds sit in papers instead of watching your field.'}
              </p>
            </div>
          </div>

          <p className="text-xs text-[#526058] max-w-3xl">
            {lang === 'mr'
              ? 'याचा सर्वाधिक फटका लहान शेतकऱ्यांना बसतो: भारतातील दर १०० पैकी ८६ शेतकरी २ हेक्टरपेक्षा कमी क्षेत्रावर शेती करतात (कृषी गणना २०१५-१६). देशातील दोन-तृतीयांशपेक्षा जास्त द्राक्षे महाराष्ट्रात होतात (आर्थिक पाहणी २०२४-२५).'
              : 'The farms that feel this most are the small ones: 86 of every 100 farm holdings in India are under 2 hectares (Agriculture Census 2015-16). Maharashtra grows over two-thirds of India’s grapes (Economic Survey 2024-25), a crop that mildew can hit hard when the weather turns.'}
          </p>
        </div>
      </section>

      {/* Architecture / How it works */}
      <section id="architecture" className="py-14 border-t border-borderline">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
            {lang === 'mr' ? 'हे कसे काम करते' : 'HOW IT WORKS'}
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-8">{t.arch_title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(lang === 'mr'
              ? [
                  {
                    num: '०१',
                    title: 'एक छोटा सेन्सर तुमच्या पिकातील हवा तपासतो.',
                    desc: 'सौरऊर्जेवर चालणारा नोड दर १५ मिनिटांनी तापमान, आर्द्रता आणि पाने किती वेळ ओली आहेत हे तपासतो. सेन्सर नसेल तर आम्ही तुमच्या शेताच्या ठिकाणाचे थेट हवामान वापरतो.'
                  },
                  {
                    num: '०२',
                    title: 'आम्ही त्याची विज्ञानाशी पडताळणी करतो.',
                    desc: 'महाराष्ट्रातील कृषी विद्यापीठांनी प्रत्येक रोगासाठी कोणते हवामान लागते हे प्रकाशित केले आहे. तुमच्या पिकातील हवामान आम्ही त्या नियमांशी जुळवून पाहतो.'
                  },
                  {
                    num: '०३',
                    title: 'तुम्हाला कृती करता येईल असा संदेश मिळतो.',
                    desc: 'धोका वाढत असल्यास मराठीत किंवा इंग्रजीत संदेश येतो: कोणता रोग येत आहे, शक्यता किती आहे आणि कोणती फवारणी करावी (सेंद्रिय उपाय आधी).'
                  }
                ]
              : [
                  {
                    num: '01',
                    title: 'A small sensor listens to your crop.',
                    desc: 'A solar-powered node checks temperature, humidity and how long the leaves stay wet, every 15 minutes. No node yet? We use live weather for your plot’s location.'
                  },
                  {
                    num: '02',
                    title: 'We check it against the science.',
                    desc: 'Maharashtra’s agricultural universities have published what weather each disease needs. We compare what is happening in your crop with those rules.'
                  },
                  {
                    num: '03',
                    title: 'You get a message you can act on.',
                    desc: 'If the risk is climbing, you get an alert in Marathi or English: what is coming, how likely, and what to spray, organic option first.'
                  }
                ]
            ).map((step) => (
              <div key={step.num} className="bg-white border border-borderline rounded-lg p-6">
                <span className="inline-block px-2 py-0.5 bg-forest-soft text-forest tabular-mono text-xs font-bold rounded mb-3">
                  {step.num}
                </span>
                <h3 className="text-base font-bold mb-2">{step.title}</h3>
                <p className="text-[13.5px] text-[#526058]">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-white border border-borderline rounded-lg p-6">
            <h3 className="text-base font-bold mb-4">
              {lang === 'mr' ? 'तुम्हाला काय मिळते' : 'What you get'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-[13px] text-[#526058]">
              <div>
                <strong className="text-[#141A17] block mb-0.5">
                  {lang === 'mr' ? 'आजचा धोका, पिकानुसार.' : 'Today’s risk, crop by crop.'}
                </strong>
                {lang === 'mr'
                  ? 'तुमच्या पिकावरील प्रत्येक रोग व कीड — कमी, मध्यम किंवा उच्च जोखमीसह.'
                  : 'Every disease and pest for your crop, marked Low, Moderate or High.'}
              </div>
              <div>
                <strong className="text-[#141A17] block mb-0.5">
                  {lang === 'mr' ? 'पुढील तीन दिवस.' : 'The next three days.'}
                </strong>
                {lang === 'mr'
                  ? 'धोका वाढत आहे का ते पहा आणि प्रत्येक टप्प्यावर काय करावे ते जाणून घ्या.'
                  : 'See whether the risk is rising, and what to do at each point.'}
              </div>
              <div>
                <strong className="text-[#141A17] block mb-0.5">
                  {lang === 'mr' ? 'लिटर आणि रुपयांत फवारणी नियोजन.' : 'A spray plan in litres and rupees.'}
                </strong>
                {lang === 'mr'
                  ? 'फक्त एकर टाका; आम्ही पाणी, मात्रा आणि खर्च मोजून देतो.'
                  : 'Tell us your acres and we work out the mix, the dose and the cost.'}
              </div>
              <div>
                <strong className="text-[#141A17] block mb-0.5">
                  {lang === 'mr' ? 'फॉरवर्ड किंवा प्रिंट करता येणारे संदेश.' : 'Alerts you can forward or print.'}
                </strong>
                {lang === 'mr'
                  ? 'व्हाट्सॲपसारखा संदेश किंवा स्मार्टफोन नसलेल्यांसाठी छापील चिठ्ठी.'
                  : 'A WhatsApp-style message, or a paper slip for someone without a smartphone.'}
              </div>
              <div>
                <strong className="text-[#141A17] block mb-0.5">
                  {lang === 'mr' ? 'तपासता येणारे नियम.' : 'Rules you can check.'}
                </strong>
                {lang === 'mr'
                  ? 'प्रत्येक निकष कोणत्या कृषी विद्यापीठाचा आहे हे स्पष्ट दिसते.'
                  : 'Every threshold shows which university it comes from.'}
              </div>
              <div>
                <strong className="text-[#141A17] block mb-0.5">
                  {lang === 'mr' ? 'नवीन पिके जोडण्याची सोय.' : 'Room to grow.'}
                </strong>
                {lang === 'mr'
                  ? 'तुमचे स्थानिक KVK तज्ज्ञ ॲप अपडेटशिवाय नवीन पीक किंवा रोग जोडू शकतात.'
                  : 'Your local KVK expert can add a new crop or disease without waiting for an app update.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benchmark Comparison */}
      <section id="comparison" className="py-14 border-t border-borderline bg-stonesubtle">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
            {lang === 'mr' ? 'आजच्या पद्धतीशी तुलना' : 'AGAINST WHAT YOU USE TODAY'}
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-3">{t.comp_title}</h2>
          <p className="text-sm text-[#526058] max-w-3xl mb-8">
            {lang === 'mr'
              ? 'फोटो ॲप्स रोग पानावर दिसल्यावर ओळखतात. हवामान अंदाज संपूर्ण जिल्ह्याचा असतो. निदान ॲग्रो पान खराब होण्यापूर्वी तुमच्या पिकाची स्थिती सांगते.'
              : 'Photo apps recognise a disease once it has shown up. A forecast tells you about the district. NidanAgro tells you about your crop, before the leaf changes.'}
          </p>

          <div className="overflow-x-auto bg-white border border-borderline rounded-lg">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-stonesubtle border-b border-[#CBD2C5] text-[11.5px] uppercase text-[#526058]">
                  <th className="py-3 px-4">{lang === 'mr' ? 'तपशील' : 'Evaluation Parameter'}</th>
                  <th className="py-3 px-4">{lang === 'mr' ? 'सध्याची पद्धत' : 'Existing approach'}</th>
                  <th className="py-3 px-4">{lang === 'mr' ? 'निदान ॲग्रो' : 'NidanAgro'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderline">
                <tr>
                  <td className="py-3 px-4 font-semibold">
                    {lang === 'mr' ? 'शेतकऱ्याला कधी कळते' : 'When the farmer learns'}
                  </td>
                  <td className="py-3 px-4 text-[#526058]">
                    {lang === 'mr' ? 'पानावर नुकसान दिसल्यानंतर' : 'After leaf damage is visible'}
                  </td>
                  <td className="py-3 px-4 font-semibold text-forest">
                    {lang === 'mr' ? 'प्रादुर्भावापूर्वी ४८–७२ तास आधी' : '48–72 hours before infection'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">
                    {lang === 'mr' ? 'काय मोजले जाते' : 'What it measures'}
                  </td>
                  <td className="py-3 px-4 text-[#526058]">
                    {lang === 'mr' ? 'जिल्हास्तरीय हवामान अंदाज' : 'District-level weather forecasts'}
                  </td>
                  <td className="py-3 px-4 font-semibold text-forest">
                    {lang === 'mr'
                      ? 'पिकाच्या पानांमधील तापमान, आर्द्रता आणि ओलावा'
                      : 'Temperature, humidity and leaf wetness inside the crop canopy'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">
                    {lang === 'mr' ? 'माहितीचा खर्च' : 'Cost of the data'}
                  </td>
                  <td className="py-3 px-4 text-[#526058]">
                    {lang === 'mr'
                      ? 'हजारो रुपये किमतीची हवामान केंद्रे'
                      : 'Weather stations costing tens of thousands of rupees'}
                  </td>
                  <td className="py-3 px-4 font-semibold text-forest">
                    {lang === 'mr'
                      ? 'सुमारे ₹१,२०० चा सेन्सर नोड किंवा थेट मोफत हवामान सेवा'
                      : 'A node built from about ₹1,200 of parts, or no hardware at all using live weather data'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">
                    {lang === 'mr' ? 'नियमांचा स्रोत' : 'Source of the rules'}
                  </td>
                  <td className="py-3 px-4 text-[#526058]">
                    {lang === 'mr' ? 'स्थिर विद्यापीठ पत्रके' : 'Static university bulletins'}
                  </td>
                  <td className="py-3 px-4 font-semibold text-forest">
                    {lang === 'mr'
                      ? 'तेच विद्यापीठ नियम तुमच्या शेतातील थेट नोंदींवर लागू'
                      : 'The same university thresholds, applied to live data from the farmer’s own plot'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">
                    {lang === 'mr' ? 'शेतकऱ्याला काय मिळते' : 'What the farmer receives'}
                  </td>
                  <td className="py-3 px-4 text-[#526058]">
                    {lang === 'mr' ? 'गुंतागुंतीचे तक्ते किंवा रोगाचे नाव' : 'Raw charts or a disease name'}
                  </td>
                  <td className="py-3 px-4 font-semibold text-forest">
                    {lang === 'mr'
                      ? 'मराठी किंवा इंग्रजीत धोका, उपाय आणि मात्रेसह सोपा संदेश'
                      : 'A one-tap crop alert with risk level, treatment and dose in Marathi or English'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">
                    {lang === 'mr' ? 'उपचार सल्ला' : 'Treatment advice'}
                  </td>
                  <td className="py-3 px-4 text-[#526058]">
                    {lang === 'mr' ? 'लक्षणे दिसल्यावर फवारणी' : 'Spray when symptoms appear'}
                  </td>
                  <td className="py-3 px-4 font-semibold text-forest">
                    {lang === 'mr'
                      ? 'आधी सेंद्रिय व जैविक उपाय, आणि रासायनिक पर्याय एकर खर्चासह'
                      : 'Organic and biocontrol options first, with a chemical contact option, costed per acre'}
                  </td>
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
            {lang === 'mr' ? 'पिके' : 'CROPS'}
          </span>
          <h2 className="text-2xl sm:text-[28px] font-bold mb-2">{t.crops_title}</h2>
          <p className="text-sm text-[#526058] mb-8">
            {lang === 'mr'
              ? 'द्राक्षे, टोमॅटो, डाळिंब, कापूस आणि सोयाबीन. तुमचे पीक निवडा आणि आम्ही कशावर लक्ष ठेवतो ते पहा.'
              : 'Grapes, tomato, pomegranate, cotton and soybean. Pick yours and see what we watch for.'}
          </p>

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
                    {lang === 'mr'
                      ? `${ruleCount} कृषी विद्यापीठ रोग नियम →`
                      : `${ruleCount} University Disease Models →`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Where we are & Closing Call to Action */}
      <section id="sdg-section" className="py-14 border-t border-borderline bg-stonesubtle">
        <div className="max-w-[1180px] mx-auto px-6 space-y-10">
          <div className="bg-white border border-borderline rounded-lg p-6">
            <span className="tabular-mono text-[11px] font-semibold text-forest uppercase block mb-1.5">
              {lang === 'mr' ? 'सद्यस्थिती' : 'WHERE WE ARE'}
            </span>
            <h2 className="text-2xl font-bold mb-2">
              {lang === 'mr' ? 'एक प्रामाणिक नोंद.' : 'An honest note.'}
            </h2>
            <p className="text-sm text-[#526058] max-w-3xl leading-relaxed">
              {lang === 'mr'
                ? 'निदान ॲग्रो हा सध्या कार्यरत प्रोटोटाइप आहे. पुढे आम्हाला २५ शेतकऱ्यांसोबत प्रत्यक्ष शेतात याचे परीक्षण करून इशाऱ्यांची अचूकता तपासायची आहे. तोपर्यंत या पानावरील बचत आणि वेळेचे आकडे हे उद्दिष्टे आहेत.'
                : 'NidanAgro is a working prototype. Next, we want to test it with 25 farmers and see how accurate the alerts are in real fields. The savings and lead times on this page are targets until then, and we will update them with real results.'}
            </p>
          </div>

          <div className="bg-forest text-white rounded-lg p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                {lang === 'mr'
                  ? 'आज तुमच्या पिकातील हवामान काय सांगते ते पहा.'
                  : 'See what your crop’s weather is up to today.'}
              </h2>
            </div>
            <button
              onClick={onNavigateLogin}
              className="px-5 py-3 bg-white text-forest rounded-md text-sm font-semibold hover:bg-stonesubtle inline-flex items-center gap-2 shrink-0"
            >
              {t.btn_launch}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="mt-auto bg-white border-t border-borderline py-6 text-xs text-[#526058]">
        <div className="max-w-[1180px] mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div>
            <strong className="text-[#141A17]">
              {lang === 'mr' ? 'निदान ॲग्रो (NidanAgro)' : 'NidanAgro (निदान ॲग्रो)'}
            </strong>{' '}
            —{' '}
            {lang === 'mr'
              ? 'रोगांचे नियम MPKV राहुरी, NRC द्राक्षे पुणे, VNMKV परभणी, NRCP सोलापूर आणि डॉ. PDKV अकोला यांच्यावर आधारित आहेत. मराठी आणि इंग्रजीत उपलब्ध.'
              : 'Disease rules are attributed to MPKV Rahuri, NRC Grapes Pune, VNMKV Parbhani, NRCP Solapur and Dr. PDKV Akola. Available in Marathi and English.'}
          </div>
          <div className="tabular-mono shrink-0">
            {lang === 'mr' ? 'मराठी आणि इंग्रजी' : 'Marathi & English'}
          </div>
        </div>
      </footer>
    </div>
  );
};
