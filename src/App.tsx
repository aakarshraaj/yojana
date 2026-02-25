import { useState, useEffect, FormEvent } from 'react';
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

type Language = 'en' | 'hi' | 'mr';
type InterestKey = 'farming' | 'education' | 'business' | 'housing';

const LANGUAGE_STORAGE_KEY = 'ym_language';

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
  { key: 'ai', icon: Sparkles, color: 'bg-blue-50 text-brand-blue' },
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
    socialProofSuffix: string;
  };
  bullets: {
    line1Title: string;
    line1Body: string;
    line2Title: string;
    line2Body: string;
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
    interestLabel: string;
    interestOptions: Record<InterestKey, string>;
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
    description: (interestLabel: string) => string;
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
      waitlistOpen: 'Waitlist Open',
      navHome: 'Home',
      navAbout: 'About',
    },
    hero: {
      tagline: "It's Your Right, Not a Favor",
      titleLine1: 'Stop Asking.',
      titleHighlight: 'Start Claiming.',
      description:
        "Every year, ₹1,000s of Crores in government benefits go unclaimed because people don't know they exist. We're building the AI that fights for you.",
      socialProofSuffix: 'citizens are taking back control',
    },
    bullets: {
      line1Title: 'No more "Chai-Paani":',
      line1Body:
        "Your Mitra tells you exactly what's free, so nobody can ask for a bribe.",
      line2Title: 'Always up-to-date:',
      line2Body:
        'We keep updating our knowledge base from the latest government announcements and deadlines—so you get what matters in your district, first.',
    },
    assistSection: {
      title: 'AI-first. Human-backed.',
      subtitle:
        "Get the latest scheme updates, clear checklists, and trusted help—so you can claim what's yours with confidence.",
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
      joinTitle: 'Join the Movement',
      joinSubtitle:
        "We're launching district by district. Secure your spot in the priority queue.",
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Rahul Patil',
      mobileLabel: 'WhatsApp Number',
      mobilePlaceholder: '+91 98765 43210',
      interestLabel: 'I want to know about...',
      interestOptions: {
        farming: 'Farming',
        education: 'Education',
        business: 'Business',
        housing: 'Housing',
      },
      submitIdle: 'Get Priority Access',
      submitLoading: 'Joining...',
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
      titleMain:
        "It's time to stop being a \"Beneficiary\" and start being a Citizen.",
      bullet1Title: 'Personalized for You',
      bullet1Body:
        "We don't show you 1000 schemes. We show you the 3 that will change your life today.",
      bullet2Title: 'No Middlemen',
      bullet2Body:
        "No more paying commissions to agents or 'helpers'. Your Mitra is free and always on your side.",
      bullet3Title: 'Language of the Heart',
      bullet3Body:
        'Talk to us in Marathi, Hindi, or your local dialect. We understand you perfectly.',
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
      description: (interestLabel) =>
        `We've added you to the ${interestLabel} priority list. You'll be among the first to get your personal AI Mitra on WhatsApp.`,
      badge: 'Priority Access Granted',
    },
    finalCta: {
      title: "Ready to claim what's yours?",
      subtitle:
        "Join the waitlist today. We're opening access to the first 50,000 citizens this month.",
      button: 'Join the Waitlist Now',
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
      waitlistOpen: 'वेटलिस्ट खुली है',
      navHome: 'होम',
      navAbout: 'हमारे बारे में',
    },
    hero: {
      tagline: 'यह आपका अधिकार है, एहसान नहीं',
      titleLine1: 'मांगना बंद करें.',
      titleHighlight: 'अपना हक लेना शुरू करें.',
      description:
        'हर साल सरकारी योजनाओं में हज़ारों करोड़ रुपये सिर्फ़ इसलिए नहीं लिए जाते क्योंकि लोगों को पता ही नहीं होता कि वे मौजूद हैं। हम आपके लिए लड़ने वाली AI बना रहे हैं।',
      socialProofSuffix: 'नागरिक अपना हक वापस ले रहे हैं',
    },
    bullets: {
      line1Title: 'अब और "चाय‑पानी" नहीं:',
      line1Body:
        'आपका मित्र आपको साफ‑साफ बताता है कि क्या मुफ्त है, ताकि कोई भी आपसे रिश्वत न मांग सके।',
      line2Title: 'हमेशा अपडेटेड:',
      line2Body:
        'हम नवीनतम सरकारी घोषणाओं, नियमों में बदलाव और अंतिम तिथियों के आधार पर अपना नॉलेज बेस लगातार अपडेट करते हैं—ताकि आपके ज़िले की सबसे ज़रूरी जानकारी आपको सबसे पहले मिले।',
    },
    assistSection: {
      title: 'AI पहले. इंसानों का साथ.',
      subtitle:
        'नवीनतम योजना अपडेट, साफ़ चेकलिस्ट, और भरोसेमंद मदद—ताकि आप आत्मविश्वास से अपना हक ले सकें।',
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
      joinTitle: 'आंदोलन से जुड़ें',
      joinSubtitle:
        'हम ज़िले‑ज़िले में शुरू कर रहे हैं। प्राथमिक सूची में अपनी जगह अभी पक्की करें।',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'जैसे: राहुल पाटिल',
      mobileLabel: 'व्हॉट्सअॅप नंबर',
      mobilePlaceholder: '+91 98765 43210',
      interestLabel: 'मुझे इन योजनाओं के बारे में जानना है...',
      interestOptions: {
        farming: 'खेती',
        education: 'शिक्षा',
        business: 'व्यवसाय',
        housing: 'घर / आवास',
      },
      submitIdle: 'प्राथमिक प्रवेश पाएं',
      submitLoading: 'जुड़ रहे हैं...',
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
      titleMain:
        "अब 'लाभार्थी' रहना छोड़कर सच में 'नागरिक' बनने का समय आ गया है।",
      bullet1Title: 'आपके लिए पर्सनल',
      bullet1Body:
        'हम आपको 1000 योजनाएँ नहीं दिखाते। हम सिर्फ़ वे 3 योजनाएँ बताते हैं जो आज ही आपकी ज़िंदगी बदल सकती हैं।',
      bullet2Title: 'कोई दलाल नहीं',
      bullet2Body:
        "अब एजेंट या 'हेल्पर' को कमीशन देने की ज़रूरत नहीं। आपका मित्र पूरी तरह मुफ्त है और हमेशा आपकी तरफ़ रहता है।",
      bullet3Title: 'दिल की भाषा',
      bullet3Body:
        'हमसे मराठी, हिंदी या अपनी बोली में बात कीजिए। हम आपको पूरी तरह समझते हैं।',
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
      description: (interestLabel) =>
        `हमने आपको ${interestLabel} की प्राथमिक सूची में जोड़ दिया है। आपको सबसे पहले अपना निजी AI मित्र व्हॉट्सअॅप पर मिलेगा।`,
      badge: 'प्राथमिक प्रवेश स्वीकृत',
    },
    finalCta: {
      title: 'अपना हक वापस लेने के लिए तैयार हैं?',
      subtitle:
        'आज ही वेटलिस्ट में शामिल हो जाइए। इस महीने हम पहले 50,000 नागरिकों के लिए प्रवेश खोल रहे हैं।',
      button: 'अभी वेटलिस्ट में शामिल हों',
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
      waitlistOpen: 'वेटलिस्ट सुरू आहे',
      navHome: 'होम',
      navAbout: 'आमच्याबद्दल',
    },
    hero: {
      tagline: 'हा तुमचा हक्क आहे, उपकार नाही',
      titleLine1: 'विनवणं थांबवा.',
      titleHighlight: 'आपला हक्क घेण्यास सुरुवात करा.',
      description:
        'दरवर्षी शासकीय योजनांमध्ये हजारो कोटी रुपये फक्त यासाठी वापरले जात नाहीत कारण लोकांना त्या योजनांची माहितीच नसते. आम्ही तुमच्यासाठी लढणारी AI तयार करत आहोत.',
      socialProofSuffix: 'नागरिक पुन्हा आपला हक्क मिळवत आहेत',
    },
    bullets: {
      line1Title: 'आता "चहा‑पाणी" नाही:',
      line1Body:
        'तुमचा मित्र नेमके काय मोफत आहे ते सांगतो, त्यामुळे कोणीही तुमच्याकडून लाच मागू शकत नाही.',
      line2Title: 'नेहमी अद्ययावत:',
      line2Body:
        'ताज्या शासकीय घोषणा, नियम बदल आणि अंतिम तारखांनुसार आम्ही आमचा नॉलेज बेस सतत अपडेट करत राहतो—म्हणून तुमच्या जिल्याची सर्वात आवश्यक माहिती सर्वात आधी मिळते.',
    },
    assistSection: {
      title: 'AI आधी. माणसांचा आधार.',
      subtitle:
        'नवीनतम योजनांचे अपडेट, स्पष्ट चेकलिस्ट आणि विश्वासार्ह मदत—म्हणून तुम्ही आत्मविश्वासाने तुमचा हक्क मिळवू शकता.',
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
      joinTitle: 'या मोहिमेत सहभागी व्हा',
      joinSubtitle:
        'आम्ही जिल्याप्रमाणे सुरू करत आहोत. प्राधान्य यादीत आपली जागा आत्ताच निश्चित करा.',
      nameLabel: 'तुमचे नाव',
      namePlaceholder: 'उदा.: राहुल पाटिल',
      mobileLabel: 'व्हॉट्सअॅप क्रमांक',
      mobilePlaceholder: '+91 98765 43210',
      interestLabel: 'मला या योजनांबद्दल माहिती हवी आहे...',
      interestOptions: {
        farming: 'शेती',
        education: 'शिक्षण',
        business: 'व्यवसाय',
        housing: 'घरकुल',
      },
      submitIdle: 'प्राधान्य प्रवेश मिळवा',
      submitLoading: 'जोडले जात आहे...',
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
      titleMain:
        "आता 'लाभार्थी' राहणं थांबवून खऱ्या अर्थाने 'नागरिक' बनायची वेळ आली आहे.",
      bullet1Title: 'फक्त तुमच्यासाठी खास',
      bullet1Body:
        'आम्ही तुम्हाला 1000 योजना दाखवत नाही. आजच तुमचे आयुष्य बदलू शकतील अशा फक्त 3 योजना आम्ही सांगतो.',
      bullet2Title: 'मध्यस्थ नाहीत',
      bullet2Body:
        "आता एजंट किंवा 'मदतनीसां'ना कमिशन देण्याची गरज नाही. तुमचा मित्र पूर्णपणे मोफत आहे आणि कायम तुमच्या बाजूने आहे.",
      bullet3Title: 'मनाची भाषा',
      bullet3Body:
        'आमच्याशी मराठीत, हिंदीत किंवा तुमच्या बोलीभाषेत बोला. आम्ही तुम्हाला पूर्णपणे समजून घेतो.',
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
      description: (interestLabel) =>
        `आम्ही तुम्हाला ${interestLabel} प्राधान्य यादीत सामील केले आहे. तुम्हाला तुमचा वैयक्तिक AI मित्र व्हॉट्सअॅपवर सर्वात आधी मिळेल.`,
      badge: 'प्राधान्य प्रवेश मंजूर',
    },
    finalCta: {
      title: 'आपला हक्क परत मिळवायला तयार आहात?',
      subtitle:
        'आजच वेटलिस्टमध्ये नाव नोंदवा. या महिन्यात आम्ही पहिल्या 50,000 नागरिकांसाठी प्रवेश उघडत आहोत.',
      button: 'आत्ताच वेटलिस्टमध्ये सामील व्हा',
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
  const [interest, setInterest] = useState<InterestKey>('farming');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [waitlistCount, setWaitlistCount] = useState(12450);
  const [language, setLanguage] = useState<Language>(() => getStoredLanguage());

  const t = translations[language];

  useEffect(() => {
    fetch('/api/waitlist/count')
      .then((res) => res.json())
      .then((data) => setWaitlistCount(data.count))
      .catch(() => {});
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
        body: JSON.stringify({ name, mobile: mobileNumber, interest }),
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

  const interestLabel = t.form.interestOptions[interest];

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-brand-blue/10">
      {/* Header */}
      <header className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight">YojanaMitra AI</span>
        </div>
        <div className="flex items-center gap-3">
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => navigate('/')}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-100"
            >
              {t.header.navHome}
            </button>
            <button
              onClick={() => navigate('/about')}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              {t.header.navAbout}
            </button>
          </nav>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            <Zap className="w-3 h-3 text-brand-blue" />
            {t.header.waitlistOpen}
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-600">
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
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-12 pb-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-brand-blue rounded-full text-xs font-bold uppercase tracking-wider mb-6">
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

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://picsum.photos/seed/${i + 20}/100/100`}
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-slate-900">
                      {waitlistCount.toLocaleString()}+
                    </span>
                    <span className="text-slate-500 ml-1">{t.hero.socialProofSuffix}</span>
                  </div>
                </div>
              </motion.div>

              {/* Waitlist Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-brand-blue/5 rounded-[2.5rem] blur-3xl -z-10" />
                <div className="bg-white p-8 sm:p-10 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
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

                          <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                              {t.form.interestLabel}
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                              {(['farming', 'education', 'business', 'housing'] as InterestKey[]).map(
                                (key) => (
                                  <button
                                    key={key}
                                    type="button"
                                    onClick={() => setInterest(key)}
                                    className={`px-4 py-3 rounded-xl text-sm font-bold border transition-all ${
                                      interest === key
                                        ? 'bg-brand-blue text-white border-brand-blue shadow-lg shadow-brand-blue/20'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-brand-blue'
                                    }`}
                                  >
                                    {t.form.interestOptions[key]}
                                  </button>
                                ),
                              )}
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
                            className="w-full bg-brand-blue text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-brand-blue/20 disabled:opacity-50"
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
                          {t.success.description(interestLabel)}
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
                    className="bg-white border border-slate-100 rounded-[1.75rem] p-6 shadow-sm"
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

        {/* Real World Scenarios */}
        <section className="py-24 bg-slate-50">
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
                    className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col h-full"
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
            <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-16 relative overflow-hidden">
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
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
            >
              {t.finalCta.button}
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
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

