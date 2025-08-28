import React, { createContext, useState, useContext, useMemo } from 'react';

type Language = 'en' | 'de' | 'hi';
type Translations = Record<string, string>;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Translations> = {
  en: {
    'nav.features': 'Features',
    'nav.benefits': 'Benefits',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',
    'nav.demo': 'Request a Demo',
    'hero.title': 'Turn Food Waste into Profit',
    'hero.subtitle': 'Halfplate is the all-in-one platform for restaurants to streamline procurement, manage inventory, and make data-driven decisions that boost your bottom line.',
    'hero.cta.primary': 'Get Started for Free',
    'hero.cta.secondary': 'Explore Features',
    'features.title': 'The Complete Restaurant Operating System',
    'features.subtitle': 'From procurement to plate, Halfplate provides the tools you need to run a more efficient and profitable restaurant.',
    'features.card1.title': 'Supplier Marketplace',
    'features.card1.description': 'Connect with vendors, browse real-time catalogs, and get the best prices for your ingredients.',
    'features.card2.title': 'Smart Inventory',
    'features.card2.description': 'Automate ordering, track stock levels in real-time, and get alerts before you run out.',
    'features.card3.title': 'Recipe Costing',
    'features.card3.description': 'Know the exact cost of every dish on your menu. Maximize profitability with ingredient-level cost tracking.',
    'features.card4.title': 'Financial Dashboard',
    'features.card4.description': 'Automate invoice reconciliation, manage payables, and view your financial health at a glance.',
    'features.card5.title': 'Logistics & Delivery',
    'features.card5.description': 'Manage your delivery fleet or integrate with 3PL services to track every order from supplier to kitchen.',
    'features.card6.title': 'AI-Powered Analytics',
    'features.card6.description': 'Get actionable insights on food costs, waste, and vendor performance to make data-driven decisions.',
    'features.card7.title': 'Real-time Inventory Management',
    'features.card7.description': 'Track stock levels from delivery to depletion with live updates. Prevent spoilage and stockouts with precision.',
    'benefits.title': 'Stop Guessing, Start Growing',
    'benefits.subtitle': 'Halfplate translates operational chaos into clear, actionable insights.',
    'benefits.item1.title': 'Reduce Waste & Control Costs',
    'benefits.item1.description': 'Industry leaders save up to 15% in monthly costs by digitizing ordering and inventory. Our platform helps you track every ounce, minimize waste, and improve profitability.',
    'benefits.item2.title': 'Save Time & Reduce Manual Effort',
    'benefits.item2.description': 'Restaurant owners lose 10-20 hours a week on manual purchasing and price comparisons. Automate your procurement process and free up your team to focus on creating amazing guest experiences.',
    'benefits.item3.title': 'Streamline Multi-Location Operations',
    'benefits.item3.description': 'Centralize procurement for all your branches. Manage shared inventory, standardize recipes, and maintain consistency across your entire brand from a single, powerful platform.',
    'benefits.item4.title': 'Advanced Waste Tracking',
    'benefits.item4.description': 'Pinpoint sources of waste with our advanced tracking tools. Turn your trash into cash by identifying inefficiencies and optimizing your ingredient usage.',
    'cta.title': 'Ready to Transform Your Restaurant?',
    'cta.subtitle': 'Join thousands of restaurants that are building more profitable and sustainable businesses with Halfplate.',
    'cta.button': 'Book Your Free Demo',
    'footer.tagline': 'The future of restaurant management.',
    'footer.platform': 'Platform',
    'footer.features': 'Features',
    'footer.benefits': 'Benefits',
    'footer.pricing': 'Pricing',
    'footer.company': 'Company',
    'footer.about': 'About Us',
    'footer.careers': 'Careers',
    'footer.contact': 'Contact',
    'footer.resources': 'Resources',
    'footer.blog': 'Blog',
    'footer.help': 'Help Center',
    'footer.api': 'API Docs',
    'footer.copyright': '© {year} Halfplate, Inc. All rights reserved.',
  },
  de: {
    'nav.features': 'Funktionen',
    'nav.benefits': 'Vorteile',
    'nav.pricing': 'Preise',
    'nav.contact': 'Kontakt',
    'nav.demo': 'Demo anfordern',
    'hero.title': 'Lebensmittelverschwendung in Gewinn verwandeln',
    'hero.subtitle': 'Halfplate ist die All-in-One-Plattform für Restaurants, um den Einkauf zu optimieren, den Warenbestand zu verwalten und datengestützte Entscheidungen zu treffen, die Ihren Gewinn steigern.',
    'hero.cta.primary': 'Kostenlos starten',
    'hero.cta.secondary': 'Funktionen entdecken',
    'features.title': 'Das komplette Betriebssystem für Restaurants',
    'features.subtitle': 'Vom Einkauf bis zum Teller bietet Halfplate die Werkzeuge, die Sie für einen effizienteren und profitableren Restaurantbetrieb benötigen.',
    'features.card1.title': 'Lieferanten-Marktplatz',
    'features.card1.description': 'Verbinden Sie sich mit Händlern, durchsuchen Sie Echtzeit-Kataloge und erhalten Sie die besten Preise für Ihre Zutaten.',
    'features.card2.title': 'Intelligentes Inventar',
    'features.card2.description': 'Automatisieren Sie Bestellungen, verfolgen Sie Lagerbestände in Echtzeit und erhalten Sie Benachrichtigungen, bevor Ihnen etwas ausgeht.',
    'features.card3.title': 'Rezeptkalkulation',
    'features.card3.description': 'Kennen Sie die genauen Kosten für jedes Gericht auf Ihrer Speisekarte. Maximieren Sie die Rentabilität durch Kostenverfolgung auf Zutatenebene.',
    'features.card4.title': 'Finanz-Dashboard',
    'features.card4.description': 'Automatisieren Sie den Rechnungsabgleich, verwalten Sie Verbindlichkeiten und sehen Sie Ihre finanzielle Gesundheit auf einen Blick.',
    'features.card5.title': 'Logistik & Lieferung',
    'features.card5.description': 'Verwalten Sie Ihre Lieferflotte oder integrieren Sie 3PL-Dienste, um jede Bestellung vom Lieferanten bis zur Küche zu verfolgen.',
    'features.card6.title': 'KI-gestützte Analysen',
    'features.card6.description': 'Erhalten Sie umsetzbare Einblicke in Lebensmittelkosten, Verschwendung und Lieferantenleistung, um datengestützte Entscheidungen zu treffen.',
    'features.card7.title': 'Echtzeit-Bestandsverwaltung',
    'features.card7.description': 'Verfolgen Sie Lagerbestände von der Lieferung bis zum Verbrauch mit Live-Updates. Verhindern Sie Verderb und Fehlbestände mit Präzision.',
    'benefits.title': 'Aufhören zu raten, anfangen zu wachsen',
    'benefits.subtitle': 'Halfplate verwandelt operatives Chaos in klare, umsetzbare Erkenntnisse.',
    'benefits.item1.title': 'Abfall reduzieren & Kosten kontrollieren',
    'benefits.item1.description': 'Branchenführer sparen bis zu 15 % der monatlichen Kosten durch die Digitalisierung von Bestellung und Inventar. Unsere Plattform hilft Ihnen, jedes Gramm zu verfolgen, Abfall zu minimieren und die Rentabilität zu verbessern.',
    'benefits.item2.title': 'Zeit sparen & manuellen Aufwand reduzieren',
    'benefits.item2.description': 'Restaurantbesitzer verlieren 10-20 Stunden pro Woche mit manuellem Einkauf und Preisvergleichen. Automatisieren Sie Ihren Beschaffungsprozess und geben Sie Ihrem Team die Freiheit, sich auf fantastische Gästeerlebnisse zu konzentrieren.',
    'benefits.item3.title': 'Betrieb mehrerer Standorte optimieren',
    'benefits.item3.description': 'Zentralisieren Sie den Einkauf für alle Ihre Filialen. Verwalten Sie gemeinsames Inventar, standardisieren Sie Rezepte und sorgen Sie für Konsistenz in Ihrer gesamten Marke von einer einzigen, leistungsstarken Plattform aus.',
    'benefits.item4.title': 'Erweiterte Abfallverfolgung',
    'benefits.item4.description': 'Identifizieren Sie Abfallquellen mit unseren fortschrittlichen Tracking-Tools. Verwandeln Sie Ihren Müll in Geld, indem Sie Ineffizienzen aufdecken und Ihre Zutatennutzung optimieren.',
    'cta.title': 'Bereit, Ihr Restaurant zu transformieren?',
    'cta.subtitle': 'Schließen Sie sich Tausenden von Restaurants an, die mit Halfplate profitablere und nachhaltigere Unternehmen aufbauen.',
    'cta.button': 'Buchen Sie Ihre kostenlose Demo',
    'footer.tagline': 'Die Zukunft des Restaurantmanagements.',
    'footer.platform': 'Plattform',
    'footer.features': 'Funktionen',
    'footer.benefits': 'Vorteile',
    'footer.pricing': 'Preise',
    'footer.company': 'Unternehmen',
    'footer.about': 'Über uns',
    'footer.careers': 'Karriere',
    'footer.contact': 'Kontakt',
    'footer.resources': 'Ressourcen',
    'footer.blog': 'Blog',
    'footer.help': 'Hilfe-Center',
    'footer.api': 'API-Doks',
    'footer.copyright': '© {year} Halfplate, Inc. Alle Rechte vorbehalten.',
  },
  hi: {
    'nav.features': 'विशेषताएं',
    'nav.benefits': 'लाभ',
    'nav.pricing': 'कीमतें',
    'nav.contact': 'संपर्क',
    'nav.demo': 'डेमो का अनुरोध करें',
    'hero.title': 'भोजन की बर्बादी को लाभ में बदलें',
    'hero.subtitle': 'हाफप्लेट रेस्टोरेंट के लिए खरीद को सुव्यवस्थित करने, इन्वेंट्री का प्रबंधन करने और डेटा-संचालित निर्णय लेने के लिए ऑल-इन-वन प्लेटफॉर्म है जो आपके मुनाफे को बढ़ाता है।',
    'hero.cta.primary': 'मुफ़्त में शुरू करें',
    'hero.cta.secondary': 'विशेषताएं देखें',
    'features.title': 'संपूर्ण रेस्टोरेंट ऑपरेटिंग सिस्टम',
    'features.subtitle': 'खरीद से लेकर प्लेट तक, हाफप्लेट आपको एक अधिक कुशल और लाभदायक रेस्टोरेंट चलाने के लिए आवश्यक उपकरण प्रदान करता है।',
    'features.card1.title': 'आपूर्तिकर्ता बाज़ार',
    'features.card1.description': 'विक्रेताओं से जुड़ें, रीयल-टाइम कैटलॉग ब्राउज़ करें, और अपनी सामग्री के लिए सर्वोत्तम मूल्य प्राप्त करें।',
    'features.card2.title': 'स्मार्ट इन्वेंटरी',
    'features.card2.description': 'ऑर्डरिंग को स्वचालित करें, रीयल-टाइम में स्टॉक स्तरों को ट्रैक करें, और आपके खत्म होने से पहले अलर्ट प्राप्त करें।',
    'features.card3.title': 'रेसिपी की लागत',
    'features.card3.description': 'अपने मेनू पर हर व्यंजन की सटीक लागत जानें। संघटक-स्तरीय लागत ट्रैकिंग के साथ लाभप्रदता को अधिकतम करें।',
    'features.card4.title': 'वित्तीय डैशबोर्ड',
    'features.card4.description': 'चालान मिलान को स्वचालित करें, देय राशियों का प्रबंधन करें, और एक नज़र में अपने वित्तीय स्वास्थ्य को देखें।',
    'features.card5.title': 'लॉजिस्टिक्स और डिलीवरी',
    'features.card5.description': 'अपने डिलीवरी बेड़े का प्रबंधन करें या आपूर्तिकर्ता से रसोई तक हर ऑर्डर को ट्रैक करने के लिए 3PL सेवाओं के साथ एकीकृत करें।',
    'features.card6.title': 'एआई-संचालित एनालिटिक्स',
    'features.card6.description': 'डेटा-संचालित निर्णय लेने के लिए भोजन की लागत, बर्बादी और विक्रेता के प्रदर्शन पर कार्रवाई योग्य अंतर्दृष्टि प्राप्त करें।',
    'features.card7.title': 'रीयल-टाइम इन्वेंटरी प्रबंधन',
    'features.card7.description': 'डिलीवरी से लेकर खपत तक स्टॉक स्तरों को लाइव अपडेट के साथ ट्रैक करें। सटीकता के साथ खराब होने और स्टॉक खत्म होने से रोकें।',
    'benefits.title': 'अनुमान लगाना बंद करें, बढ़ना शुरू करें',
    'benefits.subtitle': 'हाफप्लेट परिचालन अराजकता को स्पष्ट, कार्रवाई योग्य अंतर्दृष्टि में बदल देता है।',
    'benefits.item1.title': 'बर्बादी कम करें और लागत नियंत्रित करें',
    'benefits.item1.description': 'उद्योग के नेता ऑर्डरिंग और इन्वेंट्री को डिजिटल बनाकर मासिक लागत में 15% तक की बचत करते हैं। हमारा प्लेटफॉर्म आपको हर औंस को ट्रैक करने, बर्बादी को कम करने और लाभप्रदता में सुधार करने में मदद करता है।',
    'benefits.item2.title': 'समय बचाएं और मैन्युअल प्रयास कम करें',
    'benefits.item2.description': 'रेस्टोरेंट के मालिक मैनुअल खरीद और मूल्य तुलना पर प्रति सप्ताह 10-20 घंटे खो देते हैं। अपनी खरीद प्रक्रिया को स्वचालित करें और अपनी टीम को अद्भुत अतिथि अनुभव बनाने पर ध्यान केंद्रित करने के लिए मुक्त करें।',
    'benefits.item3.title': 'बहु-स्थान संचालन को सुव्यवस्थित करें',
    'benefits.item3.description': 'अपनी सभी शाखाओं के लिए खरीद को केंद्रीकृत करें। साझा इन्वेंट्री प्रबंधित करें, व्यंजनों को मानकीकृत करें, और एक ही, शक्तिशाली प्लेटफॉर्म से अपने पूरे ब्रांड में स्थिरता बनाए रखें।',
    'benefits.item4.title': 'उन्नत अपशिष्ट ट्रैकिंग',
    'benefits.item4.description': 'हमारे उन्नत ट्रैकिंग टूल से कचरे के स्रोतों का पता लगाएं। अक्षमताओं की पहचान करके और अपनी सामग्री के उपयोग को अनुकूलित करके अपने कचरे को नकदी में बदलें।',
    'cta.title': 'क्या आप अपने रेस्टोरेंट को बदलने के लिए तैयार हैं?',
    'cta.subtitle': 'उन हजारों रेस्टोरेंट में शामिल हों जो हाफप्लेट के साथ अधिक लाभदायक और टिकाऊ व्यवसाय बना रहे हैं।',
    'cta.button': 'अपना मुफ़्त डेमो बुक करें',
    'footer.tagline': 'रेस्टोरेंट प्रबंधन का भविष्य।',
    'footer.platform': 'प्लैटफ़ॉर्म',
    'footer.features': 'विशेषताएं',
    'footer.benefits': 'लाभ',
    'footer.pricing': 'कीमतें',
    'footer.company': 'कंपनी',
    'footer.about': 'हमारे बारे में',
    'footer.careers': 'करियर',
    'footer.contact': 'संपर्क',
    'footer.resources': 'संसाधन',
    'footer.blog': 'ब्लॉग',
    'footer.help': 'सहायता केंद्र',
    'footer.api': 'एपीआई डॉक्स',
    'footer.copyright': '© {year} हाफप्लेट, इंक. सर्वाधिकार सुरक्षित।',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = useMemo(() => (key: string): string => {
    return translations[language][key] || key;
  }, [language]);

  // FIX: Replaced JSX with React.createElement because .ts files do not support JSX syntax.
  // Using React.createElement is the standard way to create elements without JSX.
  return React.createElement(
    LanguageContext.Provider,
    { value: { language, setLanguage, t } },
    children
  );
};

export const useTranslation = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};