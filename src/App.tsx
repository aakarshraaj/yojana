import { useState, useEffect, FormEvent, useRef } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Zap,
  ShieldCheck,
  Star,
  Baby,
  Home,
  Briefcase,
  Stethoscope,
  Scale,
  Globe2,
  Sparkles,
  RefreshCw,
  HandHeart,
  MapPin,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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

const scenarioMeta = [
  { key: 'newLife', icon: Baby, color: 'bg-pink-50 text-pink-600' },
  { key: 'startingUp', icon: Briefcase, color: 'bg-indigo-50 text-indigo-600' },
  { key: 'buildingHome', icon: Home, color: 'bg-orange-50 text-orange-600' },
  { key: 'healthCrisis', icon: Stethoscope, color: 'bg-red-50 text-red-600' },
] as const;

type ScenarioKey = (typeof scenarioMeta)[number]['key'];

const assistMeta = [
  { key: 'ai', icon: Sparkles, color: 'bg-orange-50 text-brand-blue' },
  { key: 'updates', icon: RefreshCw, color: 'bg-emerald-50 text-emerald-600' },
  { key: 'support', icon: HandHeart, color: 'bg-rose-50 text-rose-600' },
  { key: 'maharashtra', icon: MapPin, color: 'bg-amber-50 text-amber-700' },
] as const;

type AssistKey = (typeof assistMeta)[number]['key'];

type Translations = {
  header: {
    waitlistOpen: string;
    navHome: string;
    navAbout: string;
  };
  hero: {
    tagline: string;
    titleLine1: string;
    titleHighlight: string;
    description: string;
  };
  bullets: {
    line1Title: string;
    line1Body: string;
    line2Title: string;
    line2Body: string;
  };
  surpriseSection: {
    eyebrow: string;
    stat: string;
    statLabel: string;
    body: string;
    footnote: string;
  };
  assistSection: {
    title: string;
    subtitle: string;
    items: Record<
      AssistKey,
      {
        title: string;
        body: string;
      }
    >;
  };
  form: {
    joinTitle: string;
    joinSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    stateLabel: string;
    statePlaceholder: string;
    submitIdle: string;
    submitLoading: string;
  };
  scenariosSection: {
    title: string;
    subtitle: string;
  };
  scenarios: Record<
    ScenarioKey,
    {
      title: string;
      story: string;
      mitra: string;
    }
  >;
  rights: {
    titleMain: string;
    bullet1Title: string;
    bullet1Body: string;
    bullet2Title: string;
    bullet2Body: string;
    bullet3Title: string;
    bullet3Body: string;
  };
  chat: {
    cardTitle: string;
    cardSubtitle: string;
    msg1: string;
    msg2: string;
    msg3: string;
  };
  success: {
    title: (name: string) => string;
    description: () => string;
    badge: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    privacy: string;
    terms: string;
    contact: string;
    about: string;
    builtForBharat: string;
  };
};

const translations: Record<Language, Translations> = {
  en: {
    header: {
      waitlistOpen: 'Priority Waitlist Live',
      navHome: 'Home',
      navAbout: 'About',
    },
    hero: {
      tagline: 'Claim Every Rupee You Deserve',
      titleLine1: "Don't Miss Benefits.",
      titleHighlight: 'Join the Priority Waitlist.',
      description:
        "Most families lose money because scheme information is confusing or delayed. Join now to get first access to an AI Mitra that tells you what to claim, when to apply, and how to avoid mistakes.",
    },
    bullets: {
      line1Title: 'No agent dependency:',
      line1Body:
        'Know the official process and documents up front, so nobody can mislead you.',
      line2Title: 'No deadline surprises:',
      line2Body:
        'Get timely updates from current government announcements, rule changes, and cut-off dates.',
    },
    surpriseSection: {
      eyebrow: 'Did you know?',
      stat: '4,600+',
      statLabel: 'official central & state schemes for citizens of India.',
      body: "Most families only ever hear about 3–4 of them. YojanaMitra's job is to quietly scan this maze and surface the few that actually fit your life, income, and district.",
      footnote:
        'We track central, state, and flagship local programs—and keep refining this list as governments add, merge, or close schemes.',
    },
    assistSection: {
      title: 'AI-first. Human-backed.',
      subtitle:
        'From eligibility to submission, everything is designed for one outcome: successful claim filing.',
      items: {
        ai: {
          title: 'AI that understands your concerns',
          body: 'Ask in your language. Get simple answers, required documents, and the next steps—without the confusion.',
        },
        updates: {
          title: 'Always-updating knowledge base',
          body: 'We continuously update our knowledge base based on the most recent government announcements, rule changes, and deadlines.',
        },
        support: {
          title: 'Manual support when needed',
          body: 'If a form or office visit gets difficult, our partners, programs, and volunteers can guide you end-to-end.',
        },
        maharashtra: {
          title: 'Maharashtra-focused professionals',
          body: 'A professional team reviews benefits daily for citizens of Maharashtra—so you discover what you need most, faster.',
        },
      },
    },
    form: {
      joinTitle: 'Get Priority Access',
      joinSubtitle:
        'We are activating districts in batches. Join now to receive early invite and faster onboarding.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Rahul Patil',
      mobileLabel: 'WhatsApp Number',
      mobilePlaceholder: '+91 98765 43210',
      ageLabel: 'Age',
      agePlaceholder: 'e.g. 32',
      stateLabel: 'State',
      statePlaceholder: 'e.g. Maharashtra',
      submitIdle: 'Reserve My Spot',
      submitLoading: 'Reserving...',
    },
    scenariosSection: {
      title: 'How your Mitra helps you every day',
      subtitle: "Life happens fast. Your Mitra ensures you're always prepared.",
    },
    scenarios: {
      newLife: {
        title: 'A New Life',
        story:
          "You just had a daughter. You're happy but worried about her future education and marriage expenses.",
        mitra:
          'Namaskar! Based on your income, your daughter is eligible for ₹1.01 Lakh under Lek Ladki Yojana. I will help you apply before you leave the hospital.',
      },
      startingUp: {
        title: 'Starting Up',
        story:
          'You are opening a small tailoring shop or a mobile repair center in your village. You need a small loan.',
        mitra:
          "Don't go to local moneylenders. Under Mudra Yojana, you can get a collateral-free loan of ₹50,000. Here are the 3 documents you need to show the bank manager.",
      },
      buildingHome: {
        title: 'Building a Home',
        story:
          "You've saved for years to buy a small plot. Now you want to build a safe house for your parents.",
        mitra:
          "Since you're building in a rural area, you can get ₹1.2 Lakh subsidy under PMAY-G. I've checked the latest list; your name can be added in the next gram sabha.",
      },
      healthCrisis: {
        title: 'Health Crisis',
        story:
          'Your father needs an urgent operation, but the hospital bill is more than your yearly savings.',
        mitra:
          'Wait! Your Ration Card makes you eligible for free treatment under Mahatma Phule Jan Arogya Yojana. Show this digital card at the hospital desk right now.',
      },
    },
    rights: {
      titleMain: 'Stop waiting. Start claiming your rights on time.',
      bullet1Title: 'Only Relevant Schemes',
      bullet1Body:
        'Not 1000 options. Just the few schemes most likely to create real financial impact for your family.',
      bullet2Title: 'Zero Commission Path',
      bullet2Body:
        'Follow official guidance without paying agents, middlemen, or referral cuts.',
      bullet3Title: 'Local Language, Clear Action',
      bullet3Body:
        'Ask in Marathi, Hindi, or English and get checklist-style next steps you can act on immediately.',
    },
    chat: {
      cardTitle: 'Your Personal Mitra',
      cardSubtitle: 'Always Active',
      msg1:
        'Namaskar! I noticed you just registered a new business. Did you know you can get a 25% subsidy on machinery?',
      msg2: 'Really? How do I apply?',
      msg3:
        "Just send me a photo of your Udyam certificate. I'll handle the rest.",
    },
    success: {
      title: (name) => `You're in, ${name}!`,
      description: () =>
        'Your profile is locked in. You will get early WhatsApp access when the next invite batch opens.',
      badge: 'Spot Reserved',
    },
    finalCta: {
      title: 'Ready to stop missing eligible benefits?',
      subtitle:
        'Join now and secure your place before the next district onboarding closes.',
      button: 'Join Priority Waitlist',
    },
    footer: {
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      about: 'About',
      builtForBharat: '© 2024 YojanaMitra AI. Built for Bharat.',
    },
  },
  hi: {
    header: {
      waitlistOpen: 'प्राथमिक वेटलिस्ट लाइव',
      navHome: 'होम',
      navAbout: 'हमारे बारे में',
    },
    hero: {
      tagline: 'यह आपका अधिकार है, एहसान नहीं',
      titleLine1: 'लाभ छूटना बंद करें.',
      titleHighlight: 'प्राथमिक वेटलिस्ट में जुड़ें.',
      description:
        'ज़्यादातर परिवार जानकारी, प्रक्रिया और समयसीमा की कमी के कारण लाभ खो देते हैं। अभी जुड़ें और ऐसा AI मित्र पाएं जो बताए: कौन‑सी योजना आपके लिए सही है, कब आवेदन करना है, और कैसे बिना गलती जमा करना है।',
    },
    bullets: {
      line1Title: 'एजेंट पर निर्भरता खत्म:',
      line1Body:
        'आधिकारिक प्रक्रिया और दस्तावेज़ पहले से जानिए, ताकि कोई आपको गुमराह न कर सके।',
      line2Title: 'डेडलाइन मिस नहीं होगी:',
      line2Body:
        'सरकारी घोषणाओं, नियम बदलाव और अंतिम तिथियों के आधार पर समय पर अपडेट पाएं।',
    },
    surpriseSection: {
      eyebrow: 'क्या आपको पता है?',
      stat: '4,600+',
      statLabel: 'भारत के नागरिकों के लिए आधिकारिक केंद्र और राज्य योजनाएँ।',
      body: 'ज़्यादातर परिवारों को इनमें से सिर्फ़ 3–4 योजनाओं के बारे में ही कभी पता चलता है। YojanaMitra चुपचाप इस पूरे जाल को स्कैन करता है और आपके जीवन, आय और ज़िले के हिसाब से सिर्फ़ ज़रूरी योजनाएँ आगे लाता है।',
      footnote:
        'हम केंद्र, राज्य और प्रमुख स्थानीय कार्यक्रमों को लगातार ट्रैक करते हैं—और जैसे‑जैसे सरकारें योजनाएँ जोड़ती, मिलाती या बंद करती हैं, हम इस सूची को अपडेट करते रहते हैं।',
    },
    assistSection: {
      title: 'AI पहले. इंसानों का साथ.',
      subtitle:
        'पात्रता से लेकर आवेदन जमा होने तक पूरा सिस्टम एक ही लक्ष्य पर बना है: आपका सफल दावा।',
      items: {
        ai: {
          title: 'AI जो आपकी चिंता समझे',
          body: 'अपनी भाषा में पूछिए। सरल जवाब, ज़रूरी दस्तावेज़ और अगले कदम पाइए—बिना उलझन के।',
        },
        updates: {
          title: 'हमेशा अपडेटेड नॉलेज बेस',
          body: 'हम सबसे ताज़ा सरकारी घोषणाओं, नियमों में बदलाव और अंतिम तिथियों के आधार पर अपने नॉलेज बेस को लगातार अपडेट करते रहते हैं।',
        },
        support: {
          title: 'ज़रूरत पड़े तो मैनुअल सपोर्ट',
          body: 'अगर फ़ॉर्म भरना या दफ़्तर की प्रक्रिया मुश्किल हो जाए, तो हमारे पार्टनर्स, प्रोग्राम्स और वॉलंटियर्स आपको अंत तक मदद करेंगे।',
        },
        maharashtra: {
          title: 'महाराष्ट्र पर केंद्रित प्रोफेशनल टीम',
          body: 'महाराष्ट्र के नागरिकों के लिए हमारी प्रोफेशनल टीम रोज़ अपडेट्स रिव्यू करती है और लाभ ढूँढती है—ताकि सबसे ज़रूरी जानकारी सबसे पहले मिले।',
        },
      },
    },
    form: {
      joinTitle: 'प्राथमिक प्रवेश पाएं',
      joinSubtitle:
        'हम ज़िले के हिसाब से बैच में शुरू कर रहे हैं। अभी जुड़ें, ताकि अगली इनवाइट सूची में आपका नाम रहे।',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'जैसे: राहुल पाटिल',
      mobileLabel: 'व्हॉट्सअॅप नंबर',
      mobilePlaceholder: '+91 98765 43210',
      ageLabel: 'उम्र',
      agePlaceholder: 'जैसे: 32',
      stateLabel: 'राज्य',
      statePlaceholder: 'जैसे: महाराष्ट्र',
      submitIdle: 'मेरी जगह सुरक्षित करें',
      submitLoading: 'सुरक्षित किया जा रहा है...',
    },
    scenariosSection: {
      title: 'आपका मित्र हर दिन आपकी कैसे मदद करता है',
      subtitle:
        'ज़िंदगी तेज़ी से बदलती है। आपका मित्र सुनिश्चित करता है कि आप हमेशा तैयार रहें।',
    },
    scenarios: {
      newLife: {
        title: 'नया जीवन',
        story:
          'आपकी बेटी का जन्म हुआ है। आप खुश हैं, लेकिन उसकी पढ़ाई और शादी के खर्च की चिंता भी है।',
        mitra:
          "नमस्कार! आपकी आय के आधार पर आपकी बेटी 'लेक लड़की योजना' के तहत ₹1.01 लाख की हकदार है। आप अस्पताल से निकलने से पहले ही मैं आपका आवेदन भरवा दूंगा।",
      },
      startingUp: {
        title: 'नया काम शुरू करना',
        story:
          'आप अपने गाँव में छोटी सिलाई की दुकान या मोबाइल रिपेयर सेंटर खोल रहे हैं। आपको एक छोटा कर्ज चाहिए।',
        mitra:
          "स्थानीय साहूकारों के पास मत जाइए। 'मुद्रा योजना' के तहत आप बिना ज़मानत ₹50,000 का कर्ज ले सकते हैं। बैंक मैनेजर को दिखाने के लिए ये 3 दस्तावेज़ तैयार रखिए।",
      },
      buildingHome: {
        title: 'घर बनाना',
        story:
          'आपने कई सालों तक बचत करके छोटा सा प्लॉट खरीदा है। अब आप अपने माता‑पिता के लिए सुरक्षित घर बनाना चाहते हैं।',
        mitra:
          "क्योंकि आप ग्रामीण क्षेत्र में घर बना रहे हैं, 'प्रधानमंत्री आवास योजना (ग्रामीण)' के अंतर्गत आपको ₹1.2 लाख की सब्सिडी मिल सकती है। मैंने ताज़ा सूची देखी है; आपका नाम अगली ग्रामसभा में जोड़ा जा सकता है।",
      },
      healthCrisis: {
        title: 'स्वास्थ्य संकट',
        story:
          'आपके पिता की तुरंत ऑपरेशन की ज़रूरत है, लेकिन अस्पताल का बिल आपकी साल भर की बचत से भी ज़्यादा है।',
        mitra:
          "रुकिए! आपके राशन कार्ड से आप 'महात्मा फुले जन आरोग्य योजना' के तहत मुफ्त इलाज के पात्र हैं। यह डिजिटल कार्ड अभी अस्पताल के काउंटर पर दिखाइए।",
      },
    },
    rights: {
      titleMain: 'इंतज़ार नहीं, समय पर दावा करें।',
      bullet1Title: 'सिर्फ़ ज़रूरी योजनाएँ',
      bullet1Body:
        '1000 विकल्प नहीं। सिर्फ़ वे योजनाएँ जो आपके परिवार को असली फायदा दे सकती हैं।',
      bullet2Title: 'बिना कमीशन का रास्ता',
      bullet2Body:
        'एजेंट, दलाल या कमीशन के बिना आधिकारिक तरीके से आवेदन करें।',
      bullet3Title: 'स्थानीय भाषा, साफ़ कदम',
      bullet3Body:
        'मराठी, हिंदी या अंग्रेज़ी में पूछिए और तुरंत काम आने वाली चेकलिस्ट पाएं।',
    },
    chat: {
      cardTitle: 'आपका निजी मित्र',
      cardSubtitle: 'हमेशा सक्रिय',
      msg1:
        'नमस्कार! मैंने देखा कि आपने अभी‑अभी नया व्यवसाय रजिस्टर किया है। क्या आपको पता है कि मशीनरी पर आपको 25% सब्सिडी मिल सकती है?',
      msg2: 'सच में? मैं आवेदन कैसे करूँ?',
      msg3:
        'बस अपना उद्यम प्रमाणपत्र की फोटो भेज दीजिए। बाकी मैं संभाल लूँगा।',
    },
    success: {
      title: (name) => `${name}, आप शामिल हो चुके हैं!`,
      description: () =>
        'आपकी प्रोफ़ाइल सुरक्षित हो गई है। अगला इनवाइट बैच खुलते ही आपको WhatsApp पर प्राथमिक पहुंच मिलेगी।',
      badge: 'जगह सुरक्षित',
    },
    finalCta: {
      title: 'योग्य लाभ छूटना बंद करना चाहते हैं?',
      subtitle:
        'अभी वेटलिस्ट में जुड़ें और अगली जिला ऑनबोर्डिंग बंद होने से पहले अपनी जगह पक्की करें।',
      button: 'प्राथमिक वेटलिस्ट में जुड़ें',
    },
    footer: {
      privacy: 'गोपनीयता',
      terms: 'नियम व शर्तें',
      contact: 'संपर्क',
      about: 'हमारे बारे में',
      builtForBharat: '© 2024 YojanaMitra AI. भारत के लिए बनाई गई।',
    },
  },
  mr: {
    header: {
      waitlistOpen: 'प्राधान्य वेटलिस्ट सुरू',
      navHome: 'होम',
      navAbout: 'आमच्याबद्दल',
    },
    hero: {
      tagline: 'हा तुमचा हक्क आहे, उपकार नाही',
      titleLine1: 'लाभ चुकवणे थांबवा.',
      titleHighlight: 'प्राधान्य वेटलिस्टमध्ये सामील व्हा.',
      description:
        'अनेक कुटुंबे माहिती, प्रक्रिया आणि अंतिम तारीख न समजल्यामुळे लाभ गमावतात. आत्ताच सामील व्हा आणि असा AI मित्र मिळवा जो सांगेल: कोणती योजना लागू आहे, कधी अर्ज करायचा, आणि चूक न करता कसे सबमिट करायचे.',
    },
    bullets: {
      line1Title: 'एजंटवर अवलंबित्व संपवा:',
      line1Body:
        'अधिकृत प्रक्रिया आणि कागदपत्रे आधीच जाणून घ्या, म्हणजे कोणीही दिशाभूल करू शकणार नाही.',
      line2Title: 'डेडलाइन चुकणार नाही:',
      line2Body:
        'शासकीय घोषणा, नियम बदल आणि अंतिम तारखांनुसार वेळेवर अपडेट मिळवा.',
    },
    surpriseSection: {
      eyebrow: 'तुम्हाला माहिती आहे का?',
      stat: '4,600+',
      statLabel: 'भारताच्या नागरिकांसाठी अधिकृत केंद्र आणि राज्य योजना.',
      body: 'बहुतेक कुटुंबांना यातल्या फक्त 3–4 योजनांचीच कधी माहिती मिळते. YojanaMitra शांतपणे या सगळ्या जंजाळातून शोध घेतो आणि तुमच्या आयुष्य, उत्पन्न आणि जिल्ह्याला खरंच लागू होणाऱ्या काहीच योजनांना पुढे आणतो.',
      footnote:
        'आम्ही केंद्र, राज्य आणि महत्त्वाच्या स्थानिक कार्यक्रमांचे सतत निरीक्षण करतो—सरकार योजना जोडते, एकत्र करते किंवा बंद करते तसतसं ही यादी आम्ही अपडेट करत राहतो.',
    },
    assistSection: {
      title: 'AI आधी. माणसांचा आधार.',
      subtitle:
        'पात्रतेपासून अर्ज सबमिट होईपर्यंत संपूर्ण प्रणाली एका उद्दिष्टासाठी आहे: तुमचा यशस्वी दावा.',
      items: {
        ai: {
          title: 'तुमच्या चिंता समजून घेणारी AI',
          body: 'तुमच्या भाषेत विचारा. सोपी उत्तरे, आवश्यक कागदपत्रे आणि पुढची पावले मिळवा—गोंधळ नको.',
        },
        updates: {
          title: 'नेहमी अपडेट होणारा नॉलेज बेस',
          body: 'सर्वात ताज्या शासकीय घोषणा, नियम बदल आणि अंतिम तारखांनुसार आम्ही आमचा नॉलेज बेस सतत अपडेट करतो.',
        },
        support: {
          title: 'गरज पडल्यास मॅन्युअल मदत',
          body: 'फॉर्म भरताना किंवा कार्यालयीन कामात अडचण आली, तर आमचे पार्टनर्स, प्रोग्राम्स आणि स्वयंसेवक शेवटपर्यंत मार्गदर्शन करतील.',
        },
        maharashtra: {
          title: 'महाराष्ट्र-केंद्रित प्रोफेशनल टीम',
          body: 'महाराष्ट्रातील नागरिकांसाठी आमची प्रोफेशनल टीम रोज अपडेट्स तपासते आणि लाभ शोधते—म्हणून सर्वात आवश्यक माहिती सर्वात आधी मिळते.',
        },
      },
    },
    form: {
      joinTitle: 'प्राधान्य प्रवेश मिळवा',
      joinSubtitle:
        'आम्ही जिल्हानुसार बॅचमध्ये सुरू करतो. आत्ताच सामील व्हा म्हणजे पुढच्या इनवाइट यादीत तुमचे नाव राहील.',
      nameLabel: 'तुमचे नाव',
      namePlaceholder: 'उदा.: राहुल पाटिल',
      mobileLabel: 'व्हॉट्सअॅप क्रमांक',
      mobilePlaceholder: '+91 98765 43210',
      ageLabel: 'वय',
      agePlaceholder: 'उदा.: 32',
      stateLabel: 'राज्य',
      statePlaceholder: 'उदा.: महाराष्ट्र',
      submitIdle: 'माझी जागा राखीव करा',
      submitLoading: 'राखीव करत आहे...',
    },
    scenariosSection: {
      title: 'तुमचा मित्र रोजच्या आयुष्यात कसा मदत करतो',
      subtitle:
        'जीवन फार झपाट्याने बदलते. तुमचा मित्र याची काळजी घेतो की तुम्ही नेहमी तयार असता.',
    },
    scenarios: {
      newLife: {
        title: 'नवीन जीवन',
        story:
          'तुमच्या घरी मुलगी जन्माला आली आहे. तुम्ही आनंदी आहात, पण तिच्या शिक्षण आणि लग्नाच्या खर्चाची काळजीही वाटते.',
        mitra:
          "नमस्कार! तुमच्या उत्पन्नाच्या आधारे तुमची मुलगी 'लेक लाडकी योजना' अंतर्गत ₹1.01 लाखांच्या लाभासाठी पात्र आहे. तुम्ही रुग्णालयातून सुटण्यापूर्वी अर्ज भरण्यात मी तुमची मदत करेन.",
      },
      startingUp: {
        title: 'नवीन व्यवसाय सुरू करताना',
        story:
          'तुम्ही गावात छोटी शिवणकामाची दुकान किंवा मोबाईल रिपेअर सेंटर सुरू करत आहात. तुम्हाला थोडे कर्ज हवे आहे.',
        mitra:
          "स्थानिक सावकारांकडे जाऊ नका. 'मुद्रा योजना' अंतर्गत तुम्हाला हमीशिवाय ₹50,000 चे कर्ज मिळू शकते. बँक व्यवस्थापकाला दाखवण्यासाठी ही 3 कागदपत्रे तयार ठेवा.",
      },
      buildingHome: {
        title: 'घर बांधणे',
        story:
          'तुम्ही अनेक वर्षे बचत करून एक छोटा प्लॉट घेतला आहे. आता तुम्हाला आई‑वडिलांसाठी सुरक्षित घर बांधायचे आहे.',
        mitra:
          "तुम्ही ग्रामीण भागात घर बांधत असल्यामुळे 'प्रधानमंत्री आवास योजना (ग्रामीण)' अंतर्गत तुम्हाला ₹1.2 लाखांची अनुदान मिळू शकते. मी नवीन यादी पाहिली आहे; तुमचे नाव पुढील ग्रामसभेत समाविष्ट होऊ शकते.",
      },
      healthCrisis: {
        title: 'आरोग्याचा आकस्मिक प्रसंग',
        story:
          'तुमच्या वडिलांना तातडीने शस्त्रक्रियेची गरज आहे, पण हॉस्पिटलचा खर्च तुमच्या वर्षभराच्या बचतीपेक्षा जास्त आहे.',
        mitra:
          "थांबा! तुमच्या रेशनकार्डमुळे तुम्ही 'महात्मा फुले जन आरोग्य योजना' अंतर्गत मोफत उपचारासाठी पात्र आहात. हा डिजिटल कार्ड आत्ता हॉस्पिटलच्या काउंटरवर दाखवा.",
      },
    },
    rights: {
      titleMain: 'वाट पाहू नका. वेळेवर दावा करा.',
      bullet1Title: 'फक्त लागू योजना',
      bullet1Body:
        '1000 पर्याय नाहीत. तुमच्या कुटुंबाला प्रत्यक्ष फायदा देणाऱ्या काहीच योजनांवर लक्ष.',
      bullet2Title: 'शून्य कमिशन मार्ग',
      bullet2Body:
        'एजंट, मध्यस्थ किंवा कमिशन शिवाय अधिकृत पद्धतीने अर्ज करा.',
      bullet3Title: 'स्थानिक भाषा, स्पष्ट पावले',
      bullet3Body:
        'मराठीत, हिंदीत किंवा इंग्रजीत विचारा आणि लगेच वापरता येणारी चेकलिस्ट मिळवा.',
    },
    chat: {
      cardTitle: 'तुमचा वैयक्तिक मित्र',
      cardSubtitle: 'नेहमी सक्रिय',
      msg1:
        'नमस्कार! मी पाहिलं की तुम्ही नुकताच नवीन व्यवसाय नोंदवला आहे. तुम्हाला माहिती आहे का की मशिनरीवर तुम्हाला 25% सबसिडी मिळू शकते?',
      msg2: 'खरंच? अर्ज कसा करायचा?',
      msg3:
        'फक्त तुमचा उद्यम प्रमाणपत्राचा फोटो पाठवा. उरलेलं मी बघतो.',
    },
    success: {
      title: (name) => `${name}, तुम्ही वेटलिस्टमध्ये सामील झाला आहात!`,
      description: () =>
        'तुमची प्रोफाइल राखीव झाली आहे. पुढचा इनवाइट बॅच उघडताच WhatsApp वर तुम्हाला प्राधान्य प्रवेश मिळेल.',
      badge: 'जागा राखीव',
    },
    finalCta: {
      title: 'तुमचे पात्र लाभ चुकणे थांबवायचे आहे?',
      subtitle:
        'आत्ताच वेटलिस्टमध्ये सामील व्हा आणि पुढचा जिल्हा ऑनबोर्डिंग बंद होण्यापूर्वी आपली जागा निश्चित करा.',
      button: 'प्राधान्य वेटलिस्टमध्ये सामील व्हा',
    },
    footer: {
      privacy: 'गोपनीयता',
      terms: 'अटी व शर्ती',
      contact: 'संपर्क',
      about: 'आमच्याबद्दल',
      builtForBharat: '© 2024 YojanaMitra AI. भारतासाठी बनवलेले.',
    },
  },
};

function getStoredLanguage(): Language {
  const v = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (v === 'hi' || v === 'mr' || v === 'en') return v;
  return 'en';
}

export default function App() {
  const [mobileNumber, setMobileNumber] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [state, setState] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [language, setLanguage] = useState<Language>(() => getStoredLanguage());
  const nameInputRef = useRef<HTMLInputElement>(null);

  const t = translations[language];

  useEffect(() => {
    if (sessionStorage.getItem(WAITLIST_FOCUS_FLAG) !== '1') return;
    sessionStorage.removeItem(WAITLIST_FOCUS_FLAG);
    scrollToWaitlist(true);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!mobileNumber) return;

    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile: mobileNumber, age, state, interest: 'General' }),
      });

      const data = await res.json();
      if (res.ok) {
        setIsSuccess(true);
      } else {
        setError(data.error || 'Something went wrong');
      }
    } catch {
      setError('Failed to connect to server');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToWaitlist = (focusName = true) => {
    document.getElementById('waitlist-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (focusName) {
      window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 260);
    }
  };

  return (
    <div className="ym-shell min-h-screen flex flex-col selection:bg-brand-blue/10">
      {/* Header */}
      <header className="ym-header py-4">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tight">YojanaMitra AI</span>
          </div>
          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-1">
              <button onClick={() => navigate('/')} className="ym-nav-btn ym-nav-btn-active">
                {t.header.navHome}
              </button>
              <button onClick={() => navigate('/about')} className="ym-nav-btn">
                {t.header.navAbout}
              </button>
            </nav>
            <div className="ym-pill hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-100/80 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              <Zap className="w-3 h-3 text-brand-blue" />
              {t.header.waitlistOpen}
            </div>
            <div className="ym-pill flex items-center gap-2 px-3 py-1 bg-slate-100/80 text-xs text-slate-600">
              <Globe2 className="w-4 h-4 text-brand-blue" />
              <select
                value={language}
                onChange={(e) => {
                  const next = e.target.value as Language;
                  setLanguage(next);
                  localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
                }}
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
              onClick={scrollToWaitlist}
              className="hidden sm:inline-flex ym-cta-muted items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
            >
              {t.finalCta.button}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-grow">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <MandalaMotif className="ym-mandala-spin ym-float absolute -left-24 top-24 h-64 w-64 text-orange-300/60" />
          <MandalaMotif className="ym-mandala-spin absolute -right-20 top-[28rem] h-56 w-56 text-emerald-300/50 [animation-direction:reverse]" />
        </div>
        {/* Hero Section */}
        <section className="relative pt-12 pb-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-brand-blue rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  <Scale className="w-3 h-3" />
                  {t.hero.tagline}
                </div>
                <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-8">
                  {t.hero.titleLine1} <br />
                  <span className="text-brand-blue">{t.hero.titleHighlight}</span>
                </h1>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                  {t.hero.description}
                </p>

                <div className="space-y-4 mb-12">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-brand-green/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" />
                    </div>
                    <p className="text-slate-600 text-sm">
                      <span className="font-bold text-slate-900">{t.bullets.line1Title}</span>{' '}
                      {t.bullets.line1Body}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-brand-green/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" />
                    </div>
                    <p className="text-slate-600 text-sm">
                      <span className="font-bold text-slate-900">{t.bullets.line2Title}</span>{' '}
                      {t.bullets.line2Body}
                    </p>
                  </div>
                </div>

                <div className="text-sm text-slate-500 font-medium mb-10">
                  One quick form. Early access. No spam.
                </div>

                <div className="h-2" />
              </motion.div>

              {/* Waitlist Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
                id="waitlist-form"
              >
                <div className="absolute -inset-4 bg-brand-blue/5 rounded-[2.5rem] blur-3xl -z-10" />
                <div className="ym-card p-8 sm:p-10 rounded-[2rem] relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    {!isSuccess ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <h2 className="text-2xl font-bold mb-2">{t.form.joinTitle}</h2>
                        <p className="text-slate-500 mb-8">{t.form.joinSubtitle}</p>
                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                              {t.form.nameLabel}
                            </label>
                            <input
                              ref={nameInputRef}
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder={t.form.namePlaceholder}
                              className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition-all"
                            />
                          </div>

                          <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                              {t.form.mobileLabel}
                            </label>
                            <input
                              type="tel"
                              required
                              value={mobileNumber}
                              onChange={(e) => setMobileNumber(e.target.value)}
                              placeholder={t.form.mobilePlaceholder}
                              className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition-all"
                            />
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                                {t.form.ageLabel}
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                placeholder={t.form.agePlaceholder}
                                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition-all"
                              />
                            </div>
                            <div>
                              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                                {t.form.stateLabel}
                              </label>
                              <input
                                type="text"
                                value={state}
                                onChange={(e) => setState(e.target.value)}
                                placeholder={t.form.statePlaceholder}
                                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition-all"
                              />
                            </div>
                          </div>

                          {error && (
                            <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-lg flex items-center gap-2">
                              <ShieldCheck className="w-4 h-4" />
                              {error}
                            </div>
                          )}

                          <button
                            disabled={isSubmitting}
                            className="ym-cta w-full text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {isSubmitting ? t.form.submitLoading : t.form.submitIdle}
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                      >
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                          <CheckCircle2 className="w-10 h-10" />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">{t.success.title(name)}</h2>
                        <p className="text-slate-600 mb-8">
                          {t.success.description()}
                        </p>
                        <div className="p-4 bg-green-50 rounded-2xl border border-green-100 inline-flex items-center gap-2 text-green-700 font-bold text-sm">
                          <Star className="w-4 h-4 fill-current" />
                          {t.success.badge}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AI + Human Support */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900">
                {t.assistSection.title}
              </h2>
              <p className="text-lg text-slate-600">{t.assistSection.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {assistMeta.map((meta) => {
                const item = t.assistSection.items[meta.key];
                const Icon = meta.icon;
                return (
                  <div
                    key={meta.key}
                    className="ym-card-soft rounded-[1.75rem] p-6"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${meta.color} mb-5`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Surprise Schemes Stat */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#1f1711] rounded-[2.5rem] px-8 py-10 sm:px-12 sm:py-12 text-white grid lg:grid-cols-2 gap-10 items-center relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-64 h-64 bg-brand-blue/20 blur-3xl rounded-full pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-brand-blue rounded-full text-[11px] font-bold uppercase tracking-wider mb-6">
                  <Sparkles className="w-3 h-3" />
                  {t.surpriseSection.eyebrow}
                </div>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-5xl sm:text-6xl font-extrabold tracking-tight">
                    {t.surpriseSection.stat}
                  </span>
                  <span className="text-sm sm:text-base text-slate-200 max-w-xs">
                    {t.surpriseSection.statLabel}
                  </span>
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-4">
                  {t.surpriseSection.body}
                </p>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {t.surpriseSection.footnote}
                </p>
              </div>
              <div className="relative z-10">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-brand-blue/20 flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-white rotate-45" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        YojanaMitra Snapshot
                      </div>
                      <div className="text-sm text-slate-100">
                        From thousands of schemes to the 3 that matter to you.
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm text-slate-200">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-8 rounded-full bg-emerald-400" />
                      <p>Central, state, and key local programs in one smart map.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-8 rounded-full bg-orange-400" />
                      <p>Filtered by your family, income band, and district.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-8 rounded-full bg-amber-400" />
                      <p>Explained as simple checklists you can act on today.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Real World Scenarios */}
        <section className="ym-section-light py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <h2 className="text-4xl font-bold mb-4 text-slate-900">
                {t.scenariosSection.title}
              </h2>
              <p className="text-lg text-slate-600">{t.scenariosSection.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {scenarioMeta.map((meta) => {
                const s = t.scenarios[meta.key];
                const Icon = meta.icon;
                return (
                  <motion.div
                    key={meta.key}
                    whileHover={{ y: -5 }}
                    className="ym-card-soft p-8 rounded-[2.5rem] flex flex-col h-full"
                  >
                    <div className="flex items-start gap-6 mb-8">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${meta.color}`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed italic">
                          "{s.story}"
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto bg-slate-50 p-6 rounded-2xl relative">
                      <div className="absolute -top-3 left-6 w-6 h-6 bg-slate-50 rotate-45" />
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center shrink-0 mt-1">
                          <div className="w-4 h-4 border-2 border-white rotate-45" />
                        </div>
                        <p className="text-slate-700 text-sm font-medium leading-relaxed">
                          {s.mitra}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* The "Rights" Section */}
        <section className="py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#1f1711] rounded-[3rem] p-8 sm:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/10 blur-[120px] -z-0" />

              <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 leading-tight">
                    {t.rights.titleMain}
                  </h2>
                  <div className="space-y-6">
                    {[
                      {
                        title: t.rights.bullet1Title,
                        desc: t.rights.bullet1Body,
                      },
                      {
                        title: t.rights.bullet2Title,
                        desc: t.rights.bullet2Body,
                      },
                      {
                        title: t.rights.bullet3Title,
                        desc: t.rights.bullet3Body,
                      },
                    ].map((point, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="w-6 h-6 rounded-full bg-brand-blue flex items-center justify-center shrink-0 mt-1">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white mb-1">{point.title}</h4>
                          <p className="text-slate-400 text-sm">{point.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem]">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-bold">{t.chat.cardTitle}</div>
                        <div className="text-brand-blue text-xs font-bold uppercase tracking-wider">
                          {t.chat.cardSubtitle}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none text-white text-sm">
                        {t.chat.msg1}
                      </div>
                      <div className="bg-brand-blue p-4 rounded-2xl rounded-tr-none text-white text-sm ml-8">
                        {t.chat.msg2}
                      </div>
                      <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none text-white text-sm">
                        {t.chat.msg3}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 text-center">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-6">{t.finalCta.title}</h2>
            <p className="text-slate-600 mb-10 text-lg">{t.finalCta.subtitle}</p>
            <button
              onClick={scrollToWaitlist}
              className="ym-cta text-white px-10 py-5 rounded-2xl font-bold text-lg inline-flex items-center gap-2"
            >
              {t.finalCta.button}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-50">
        <button
          onClick={scrollToWaitlist}
          className="ym-cta-muted w-full py-4 rounded-2xl font-semibold text-base inline-flex items-center justify-center gap-2"
        >
          {t.finalCta.button}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Footer */}
      <footer className="relative py-12 border-t border-white/60 bg-white/50 backdrop-blur-sm overflow-hidden">
        <FloralBorder className="absolute inset-x-0 top-0 h-14 text-orange-500/80" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-blue rounded flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-white rotate-45" />
            </div>
            <span className="font-bold tracking-tight">YojanaMitra AI</span>
          </div>

          <div className="flex items-center gap-8 text-sm font-medium text-slate-500">
            <button
              onClick={() => navigate('/about')}
              className="hover:text-brand-blue transition-colors"
            >
              {t.footer.about}
            </button>
            <a href="#" className="hover:text-brand-blue transition-colors">
              {t.footer.privacy}
            </a>
            <a href="#" className="hover:text-brand-blue transition-colors">
              {t.footer.terms}
            </a>
            <a href="#" className="hover:text-brand-blue transition-colors">
              {t.footer.contact}
            </a>
          </div>

          <p className="text-xs text-slate-400">{t.footer.builtForBharat}</p>
        </div>
      </footer>
    </div>
  );
}
