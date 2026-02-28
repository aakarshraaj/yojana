import { useMemo, useState } from 'react';
import { ArrowLeft, Globe2, HandHeart, HeartHandshake, Sparkles } from 'lucide-react';
import { MandalaMotif, FloralBorder } from './IndianMotifs';

type Language = 'en' | 'hi' | 'mr';

const LANGUAGE_STORAGE_KEY = 'ym_language';
const WAITLIST_FOCUS_FLAG = 'ym_focus_waitlist';

function navigate(to: string) {
  if (window.location.pathname === to) return;
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

const languageOptions: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'mr', label: 'मराठी' },
];

type T = {
  back: string;
  navHome: string;
  navAbout: string;
  heroTag: string;
  title: string;
  subtitle: string;
  storyTitle: string;
  story: string[];
  valuesTitle: string;
  values: { title: string; body: string; icon: 'sparkles' | 'handshake' | 'heart' }[];
  foundersTitle: string;
  foundersSubtitle: string;
  founders: {
    name: string;
    role: string;
    bio: string;
    avatarUrl: string;
  }[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  footer: string;
};

const translations: Record<Language, T> = {
  en: {
    back: 'Back',
    navHome: 'Home',
    navAbout: 'About',
    heroTag: 'Why joining early matters',
    title: 'We built this so eligible families stop losing benefits.',
    subtitle:
      'If forms, deadlines, and unclear rules have ever blocked you, this platform is for you. Join the waitlist now to get priority access in your district.',
    storyTitle: 'The story',
    story: [
      'We saw the same pattern again and again: someone needed help at the exact moment life became difficult—childbirth, hospital bills, a crop loss, a new business—and the support they deserved was hidden behind complicated language, missing information, and “go tomorrow” delays.',
      'In many homes, the cost wasn’t only money. It was dignity. People were made to feel small for asking questions. They didn’t know which scheme applied, which documents were needed, or what the real process was.',
      'We started YojanaMitra to change that. Not with another PDF. Not with another helpline that keeps you waiting. But with an AI that can explain, guide, remind, and protect you from misinformation—plus a human network that can step in when the real world gets messy.',
    ],
    valuesTitle: 'What you get as an early joiner',
    values: [
      {
        title: 'AI that makes things simple',
        body: 'Clear answers, checklists, and next steps in your language—so you can move forward today.',
        icon: 'sparkles',
      },
      {
        title: 'Always updated, always local',
        body: 'We keep updating our knowledge base with the latest government announcements and changes—especially for Maharashtra.',
        icon: 'handshake',
      },
      {
        title: 'Human help when you need it',
        body: 'If a form, office visit, or document becomes a blocker, our partners and volunteers can help you finish what you started.',
        icon: 'heart',
      },
    ],
    foundersTitle: 'Founders',
    foundersSubtitle:
      'We are building YojanaMitra with one obsession: helping citizens discover, apply, and claim faster with fewer mistakes.',
    founders: [
      {
        name: 'Ashwin',
        role: 'Co-founder',
        bio: 'Focused on product, partnerships, and making sure the help reaches the last mile with trust and dignity.',
        avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=Ashwin&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
      },
      {
        name: 'Akarsh',
        role: 'Co-founder',
        bio: 'Focused on engineering and building an AI system that stays current with real announcements—not outdated internet advice.',
        avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=Akarsh&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
      },
    ],
    ctaTitle: 'If this feels urgent, that is exactly the point.',
    ctaBody:
      'Join the waitlist now and secure priority access before the next invite batch is full.',
    ctaButton: 'Join Priority Waitlist',
    footer: '© 2024 YojanaMitra AI. Built for Bharat.',
  },
  hi: {
    back: 'वापस',
    navHome: 'होम',
    navAbout: 'हमारे बारे में',
    heroTag: 'जल्दी जुड़ना क्यों ज़रूरी है',
    title: 'हमने यह इसलिए बनाया ताकि योग्य परिवारों का लाभ छूटना बंद हो.',
    subtitle:
      'अगर फ़ॉर्म, अंतिम तिथियां और उलझे नियम आपको रोकते रहे हैं, तो यह प्लेटफ़ॉर्म आपके लिए है। अभी जुड़ें ताकि आपके ज़िले में प्राथमिक पहुँच मिले।',
    storyTitle: 'हमारी कहानी',
    story: [
      'हमने बार‑बार वही देखा: ज़िंदगी के कठिन मोड़ पर किसी को मदद की सबसे ज़्यादा ज़रूरत होती है—बच्चे का जन्म, अस्पताल का खर्च, फसल का नुकसान, नया व्यवसाय—और जिस सहायता का अधिकार है, वह कठिन भाषा, अधूरी जानकारी और “कल आना” के पीछे छिप जाती है।',
      'कई घरों में कीमत सिर्फ़ पैसे की नहीं होती। कीमत होती है सम्मान की। सवाल पूछने पर लोगों को छोटा महसूस कराया जाता है। किस योजना में पात्र हैं, कौन से दस्तावेज़ चाहिए, असली प्रक्रिया क्या है—यह साफ़ नहीं होता।',
      'हमने YojanaMitra इसकी वजह से शुरू किया। एक और PDF के लिए नहीं। एक और हेल्पलाइन के लिए नहीं जो आपको इंतज़ार कराए। बल्कि ऐसी AI के लिए जो समझाए, मार्गदर्शन दे, याद दिलाए, गलत जानकारी से बचाए—और जब असली दुनिया में अड़चन आए, तो इंसानी नेटवर्क साथ खड़ा हो।',
    ],
    valuesTitle: 'जल्दी जुड़ने पर आपको क्या मिलेगा',
    values: [
      {
        title: 'AI जो चीज़ों को सरल बनाए',
        body: 'आपकी भाषा में साफ़ जवाब, चेकलिस्ट और अगले कदम—ताकि आप आज ही आगे बढ़ सकें।',
        icon: 'sparkles',
      },
      {
        title: 'हमेशा अपडेटेड, हमेशा स्थानीय',
        body: 'हम नवीनतम सरकारी घोषणाओं और बदलावों के अनुसार नॉलेज बेस लगातार अपडेट करते हैं—खासतौर पर महाराष्ट्र के लिए।',
        icon: 'handshake',
      },
      {
        title: 'ज़रूरत पर इंसानी मदद',
        body: 'अगर फ़ॉर्म, दफ़्तर या दस्तावेज़ अटक जाएँ, तो हमारे पार्टनर्स और वॉलंटियर्स आपको पूरा कराने में मदद करेंगे।',
        icon: 'heart',
      },
    ],
    foundersTitle: 'संस्थापक',
    foundersSubtitle:
      'हमारी एक ही ज़िद है: नागरिकों को सही योजना जल्दी ढूँढने, सही तरीके से आवेदन करने और लाभ समय पर पाने में मदद करना।',
    founders: [
      {
        name: 'Ashwin',
        role: 'Co-founder',
        bio: 'प्रोडक्ट और पार्टनरशिप पर फोकस—ताकि भरोसे और सम्मान के साथ मदद आख़िरी व्यक्ति तक पहुँचे।',
        avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=Ashwin&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
      },
      {
        name: 'Akarsh',
        role: 'Co-founder',
        bio: 'इंजीनियरिंग पर फोकस—और ऐसी AI बनाना जो पुराने इंटरनेट ज्ञान पर नहीं, असली नई घोषणाओं पर चले।',
        avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=Akarsh&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
      },
    ],
    ctaTitle: 'अगर यह जरूरी लग रहा है, तो यही सही समझ है.',
    ctaBody:
      'अभी वेटलिस्ट में जुड़ें और अगला इनवाइट बैच भरने से पहले प्राथमिक प्रवेश सुरक्षित करें।',
    ctaButton: 'प्राथमिक वेटलिस्ट में जुड़ें',
    footer: '© 2024 YojanaMitra AI. भारत के लिए बनाई गई।',
  },
  mr: {
    back: 'मागे',
    navHome: 'होम',
    navAbout: 'आमच्याबद्दल',
    heroTag: 'लवकर सामील होणे का महत्त्वाचे आहे',
    title: 'आम्ही हे यासाठी तयार केले की पात्र कुटुंबांचे लाभ चुकू नयेत.',
    subtitle:
      'फॉर्म, अंतिम तारखा आणि गुंतागुंतीचे नियम यामुळे तुम्ही अडकलात, तर हे प्लॅटफॉर्म तुमच्यासाठी आहे. आत्ताच सामील व्हा म्हणजे तुमच्या जिल्ह्यात प्राधान्य प्रवेश मिळेल.',
    storyTitle: 'आमची गोष्ट',
    story: [
      'आम्ही पुन्हा‑पुन्हा तोच प्रसंग पाहिला: आयुष्य जिथे कठीण होतं तिथे मदतीची खरी गरज असते—बाळंतपण, हॉस्पिटलचा खर्च, पीक नुकसान, नवीन व्यवसाय—आणि ज्याचा हक्क आहे ती मदत कठीण भाषा, अपुरी माहिती आणि “उद्या या” यात हरवते.',
      'अनेक घरांमध्ये किंमत फक्त पैशांची नसते. किंमत असते प्रतिष्ठेची. प्रश्न विचारल्यावर लोकांना लहान वाटायला लावलं जातं. कोणती योजना लागू होते, कोणती कागदपत्रं लागतात, खरी प्रक्रिया काय—हे स्पष्ट नसतं.',
      'यामुळेच आम्ही YojanaMitra सुरू केलं. अजून एक PDF म्हणून नाही. अजून एक हेल्पलाइन म्हणून नाही जी तुम्हाला प्रतीक्षेत ठेवेल. तर अशी AI जी समजावते, मार्गदर्शन करते, आठवण करून देते, चुकीच्या माहितीपासून वाचवते—आणि वास्तवात अडथळे आले तर माणसांचा नेटवर्क तुमच्यासोबत उभा राहतो.',
    ],
    valuesTitle: 'लवकर सामील झाल्यावर तुम्हाला काय मिळेल',
    values: [
      {
        title: 'सोपं करणारी AI',
        body: 'तुमच्या भाषेत स्पष्ट उत्तरे, चेकलिस्ट आणि पुढची पावले—म्हणून तुम्ही आजच पुढे जाऊ शकता.',
        icon: 'sparkles',
      },
      {
        title: 'नेहमी अपडेटेड, नेहमी स्थानिक',
        body: 'ताज्या शासकीय घोषणा आणि बदलांनुसार आम्ही नॉलेज बेस सतत अपडेट करतो—विशेषतः महाराष्ट्रासाठी.',
        icon: 'handshake',
      },
      {
        title: 'गरज पडल्यास माणसांची मदत',
        body: 'फॉर्म, कार्यालय किंवा कागदपत्रं अडली तर आमचे पार्टनर्स आणि स्वयंसेवक तुमचं काम पूर्ण करण्यात मदत करतील.',
        icon: 'heart',
      },
    ],
    foundersTitle: 'संस्थापक',
    foundersSubtitle:
      'आमचा एकच ध्यास: नागरिकांना योग्य योजना लवकर शोधणे, योग्य अर्ज करणे आणि लाभ वेळेत मिळवणे सुलभ करणे.',
    founders: [
      {
        name: 'Ashwin',
        role: 'Co-founder',
        bio: 'प्रोडक्ट आणि पार्टनरशिपवर लक्ष—मदत विश्वासाने आणि प्रतिष्ठेने शेवटच्या व्यक्तीपर्यंत पोहोचवण्यासाठी.',
        avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=Ashwin&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
      },
      {
        name: 'Akarsh',
        role: 'Co-founder',
        bio: 'इंजिनियरिंगवर लक्ष—आणि जुना इंटरनेट सल्ला नाही तर खरी नवी घोषणांवर चालणारी AI उभी करणे.',
        avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=Akarsh&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
      },
    ],
    ctaTitle: 'हे तातडीचे वाटत असेल, तर ते योग्यच आहे.',
    ctaBody:
      'आत्ताच वेटलिस्टमध्ये सामील व्हा आणि पुढचा इनवाइट बॅच भरायच्या आधी प्राधान्य प्रवेश सुरक्षित करा.',
    ctaButton: 'प्राधान्य वेटलिस्टमध्ये सामील व्हा',
    footer: '© 2024 YojanaMitra AI. भारतासाठी बनवलेले.',
  },
};

function getStoredLanguage(): Language {
  const v = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (v === 'hi' || v === 'mr' || v === 'en') return v;
  return 'en';
}

export default function About() {
  const [language, setLanguage] = useState<Language>(() => getStoredLanguage());
  const t = useMemo(() => translations[language], [language]);
  const goToWaitlist = () => {
    sessionStorage.setItem(WAITLIST_FOCUS_FLAG, '1');
    navigate('/');
  };

  const onLanguageChange = (next: Language) => {
    setLanguage(next);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  };

  return (
    <div className="ym-shell min-h-screen selection:bg-brand-blue/10">
      <header className="ym-header py-4">
        <div className="py-2 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="ym-nav-btn inline-flex items-center gap-2 bg-slate-100/80"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white rotate-45" />
              </div>
              <span className="text-xl font-bold tracking-tight">YojanaMitra AI</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <nav className="hidden sm:flex items-center gap-2">
              <button onClick={() => navigate('/')} className="ym-nav-btn">
                {t.navHome}
              </button>
              <button onClick={() => navigate('/about')} className="ym-nav-btn ym-nav-btn-active">
                {t.navAbout}
              </button>
            </nav>

            <div className="ym-pill flex items-center gap-2 px-3 py-1 bg-slate-100/80 text-xs text-slate-600">
              <Globe2 className="w-4 h-4 text-brand-blue" />
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="bg-transparent border-none text-xs font-medium focus:outline-none cursor-pointer"
              >
                {languageOptions.map((option) => (
                  <option key={option.id} value={option.id} className="text-slate-900">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={goToWaitlist}
              className="hidden sm:inline-flex ym-cta-muted px-4 py-2 rounded-xl text-sm font-semibold"
            >
              {t.ctaButton}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <MandalaMotif className="ym-mandala-spin ym-float absolute -left-24 top-36 h-64 w-64 text-orange-300/55" />
          <MandalaMotif className="ym-mandala-spin absolute -right-20 top-[24rem] h-52 w-52 text-emerald-300/45 [animation-direction:reverse]" />
        </div>
        <section className="pt-10 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-brand-blue rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <Sparkles className="w-3 h-3" />
                {t.heroTag}
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
                {t.title}
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
                {t.subtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="ym-section-light py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                  {t.storyTitle}
                </h2>
                <div className="space-y-5 text-slate-700 leading-relaxed">
                  {t.story.map((p, idx) => (
                    <p key={idx} className="text-base sm:text-lg">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="ym-card-soft rounded-[2rem] p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">{t.valuesTitle}</h3>
                  <div className="space-y-6">
                    {t.values.map((v, idx) => {
                      const Icon =
                        v.icon === 'sparkles'
                          ? Sparkles
                          : v.icon === 'heart'
                            ? HandHeart
                            : HeartHandshake;
                      return (
                        <div key={idx} className="flex gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 mb-1">{v.title}</div>
                            <div className="text-slate-600 text-sm leading-relaxed">{v.body}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
                {t.foundersTitle}
              </h2>
              <p className="text-slate-600 text-lg">{t.foundersSubtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {t.founders.map((f) => (
                <div
                  key={f.name}
                  className="ym-card-soft rounded-[2.5rem] p-8"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-20 h-20 rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                      <img
                        src={f.avatarUrl}
                        alt={`${f.name} avatar`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">{f.name}</div>
                      <div className="text-sm font-bold text-brand-blue uppercase tracking-wider mt-1">
                        {f.role}
                      </div>
                      <p className="text-slate-600 mt-4 leading-relaxed">{f.bio}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#1f1711]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 sm:p-14 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  {t.ctaTitle}
                </h3>
                <p className="text-slate-300 text-lg">{t.ctaBody}</p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  onClick={goToWaitlist}
                  className="ym-cta w-full sm:w-auto text-white px-8 py-4 rounded-2xl font-bold text-lg"
                >
                  {t.ctaButton}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative py-12 border-t border-white/60 bg-white/50 backdrop-blur-sm overflow-hidden">
        <FloralBorder className="absolute inset-x-0 top-0 h-14 text-orange-500/80" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-blue rounded flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-white rotate-45" />
            </div>
            <span className="font-bold tracking-tight">YojanaMitra AI</span>
          </div>
          <p className="text-xs text-slate-400">{t.footer}</p>
        </div>
      </footer>

      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-50">
        <button
          onClick={goToWaitlist}
          className="ym-cta-muted w-full py-4 rounded-2xl font-semibold"
        >
          {t.ctaButton}
        </button>
      </div>
    </div>
  );
}
