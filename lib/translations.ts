export interface Translations {
  [key: string]: {
    [language: string]: string;
  };
}

export const translations: Translations = {
  // App Title
  appTitle: {
    en: 'Tamil Farmer Assistant',
    ta: 'தமிழ் விவசாய உதவியாளர்',
    hi: 'तमिल किसान सहायक',
    te: 'తమిళ రైతు సహాయకుడు',
    ml: 'തമിഴ് കർഷക സഹായി',
    kn: 'ತಮಿಳು ಕೃಷಿಕ ಸಹಾಯಕ',
  },
  
  // Navigation
  selectLocation: {
    en: 'Select Location',
    ta: 'இடம் தேர்வு செய்யவும்',
    hi: 'स्थान चुनें',
    te: 'స్థానాన్ని ఎంచుకోండి',
    ml: 'സ്ഥലം തിരഞ്ഞെടുക്കുക',
    kn: 'ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  },
  
  selectCrop: {
    en: 'Select Crop',
    ta: 'பயிர் தேர்வு செய்யவும்',
    hi: 'फसल चुनें',
    te: 'పంటను ఎంచుకోండి',
    ml: 'വിള തിരഞ്ഞെടുക്കുക',
    kn: 'ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  },
  
  selectStage: {
    en: 'Growth Stage',
    ta: 'வளர்ச்சி நிலை',
    hi: 'विकास चरण',
    te: 'అభివృద్ధి దశ',
    ml: 'വളർച്ച ഘട്ടം',
    kn: 'ಬೆಳವಣಿಗೆ ಹಂತ',
  },
  
  getAdvisory: {
    en: 'Get Advisory',
    ta: 'ஆலோசனை பெறுங்கள்',
    hi: 'सलाह प्राप्त करें',
    te: 'సలహా పొందండి',
    ml: 'ഉപദേശം നേടുക',
    kn: 'ಸಲಹೆ ಪಡೆಯಿರಿ',
  },
  
  // Weather Section
  weatherSnapshot: {
    en: 'Weather Snapshot',
    ta: 'வானிலை சுருக்கம்',
    hi: 'मौसम मुख्वारा',
    te: 'వాతావరణ స్నాప్‌షాట్',
    ml: 'കാലാവസ്ഥാ സ്നാപ്ഷോട്ട്',
    kn: 'ಹವಾಮಾನ ಸ್ನ್ಯಾಪ್‌ಶಾಟ್',
  },
  
  temperature: {
    en: 'Temperature',
    ta: 'வெப்பநிலை',
    hi: 'तापमान',
    te: 'ఉష్ణోగ్రత',
    ml: 'താപനില',
    kn: 'ತಾಪಮಾನ',
  },
  
  humidity: {
    en: 'Humidity',
    ta: 'ஈரப்பதம்',
    hi: 'नमी',
    te: 'తేమ',
    ml: 'ഈർപ്പം',
    kn: 'ಆರ್ದ್ರತೆ',
  },
  
  rainfall: {
    en: 'Rainfall (48h)',
    ta: 'மழை (48 மணி)',
    hi: 'वर्षा (48 घंटे)',
    te: 'వర్షం (48 గంటలు)',
    ml: 'മഴ (48 മണിക്കൂർ)',
    kn: 'ಮಳೆ (48 ಗಂಟೆಗಳು)',
  },
  
  windSpeed: {
    en: 'Wind Speed',
    ta: 'காற்று வேகம்',
    hi: 'हवा की गति',
    te: 'గాలి వేగం',
    ml: 'കാറ്റ് വേഗത',
    kn: 'ಗಾಳಿಯ ವೇಗ',
  },
  
  // Advisory Section
  advisory: {
    en: 'Advisory',
    ta: 'ஆலோசனை',
    hi: 'सलाह',
    te: 'సలహా',
    ml: 'ഉപദേശം',
    kn: 'ಸಲಹೆ',
  },
  
  urgency: {
    en: 'Urgency',
    ta: 'அவசரம்',
    hi: 'आपातकालीन',
    te: 'అత్యవసరం',
    ml: 'അടിയന്തരം',
    kn: 'ತುರ್ತು',
  },
  
  high: {
    en: 'High',
    ta: 'அதிகம்',
    hi: 'उच्च',
    te: 'అధిక',
    ml: 'ഉയർന്ന',
    kn: 'ಹೈ',
  },
  
  medium: {
    en: 'Medium',
    ta: 'மிதமான',
    hi: 'मध्यम',
    te: 'మధ్యమ',
    ml: 'മധ്യമ',
    kn: 'ಮಧ್ಯಮ',
  },
  
  low: {
    en: 'Low',
    ta: 'குறைவு',
    hi: 'कम',
    te: 'తక్కువ',
    ml: 'കുറവ്',
    kn: 'ಕಡಿಮೆ',
  },
  
  // Crop Information
  cropInfo: {
    en: 'Crop Information',
    ta: 'பயிர் தகவல்',
    hi: 'फसल जानकारी',
    te: 'పంట సమాచారం',
    ml: 'വിള വിവരം',
    kn: 'ಬೆಳೆ ಮಾಹಿತಿ',
  },
  
  seasons: {
    en: 'Seasons',
    ta: 'பருவங்கள்',
    hi: 'मौसम',
    te: 'సీజన్లు',
    ml: 'സീസണുകൾ',
    kn: 'ಋತುಗಳು',
  },
  
  waterRequirement: {
    en: 'Water Requirement',
    ta: 'தண்ணீர் தேவை',
    hi: 'पानी की आवश्यकता',
    te: 'నీటి అవసరం',
    ml: 'വെള്ളം ആവശ്യം',
    kn: 'ನೀರಿನ ಅಗತ್ಯ',
  },
  
  soilPreference: {
    en: 'Soil Preference',
    ta: 'மண் விருப்பம்',
    hi: 'मिट्टी की प्राथमिकता',
    te: 'నేల ప్రాధాన్యత',
    ml: 'മണ്ണ് മുൻഗണന',
    kn: 'ಮಣ್ಣಿನ ಆದ್ಯತೆ',
  },
  
  growthDuration: {
    en: 'Growth Duration',
    ta: 'வளர்ச்சி காலம்',
    hi: 'विकास अवधि',
    te: 'అభివృద్ధి కాలం',
    ml: 'വളർച്ചാ കാലയളവ്',
    kn: 'ಬೆಳವಣಿಗೆ ಅವಧಿ',
  },
  
  varieties: {
    en: 'Varieties',
    ta: 'வகைகள்',
    hi: 'किस्में',
    te: 'రకాలు',
    ml: 'ഇനങ്ങൾ',
    kn: 'ತಳಿಗಳು',
  },
  
  // District Information
  districtInfo: {
    en: 'District Information',
    ta: 'மாவட்ட தகவல்',
    hi: 'जिला जानकारी',
    te: 'జిల్లా సమాచారం',
    ml: 'ജില്ലാ വിവരം',
    kn: 'ಜಿಲ್ಲಾ ಮಾಹಿತಿ',
  },
  
  soilType: {
    en: 'Soil Type',
    ta: 'மண் வகை',
    hi: 'मिट्टी का प्रकार',
    te: 'నేల రకం',
    ml: 'മണ്ണ് തരം',
    kn: 'ಮಣ್ಣಿನ ಪ್ರಕಾರ',
  },
  
  majorCrops: {
    en: 'Major Crops',
    ta: 'முக்கிய பயிர்கள்',
    hi: 'प्रमुख फसलें',
    te: 'ప్రధాన పంటలు',
    ml: 'പ്രധാന വിളകൾ',
    kn: 'ಪ್ರಮುಖ ಬೆಳೆಗಳು',
  },
  
  annualRainfall: {
    en: 'Annual Rainfall',
    ta: 'ஆண்டு மழை',
    hi: 'वार्षिक वर्षा',
    te: 'వార్షిక వర్షం',
    ml: 'വാർഷിക മഴ',
    kn: 'ವಾರ್ಷಿಕ ಮಳೆ',
  },
  
  // Growth Stages
  sowing: {
    en: 'Sowing',
    ta: 'விதைத்தல்',
    hi: 'बुवाई',
    te: 'విత్తనం',
    ml: 'വിത്ത് പാകുക',
    kn: 'ಬೀಜ ಬಿತ್ತುವಿಕೆ',
  },
  
  vegetative: {
    en: 'Vegetative',
    ta: 'இலைப்பச்சை',
    hi: 'वनस्पति',
    te: 'వృద్ధి',
    ml: 'സസ്യവളർച്ച',
    kn: 'ಸಸ್ಯ ಬೆಳವಣಿಗೆ',
  },
  
  flowering: {
    en: 'Flowering',
    ta: 'பூத்தல்',
    hi: 'फूलना',
    te: 'పూతోటకం',
    ml: 'പൂക്കുക',
    kn: 'ಹೂವಿಡುವುದು',
  },
  
  harvest: {
    en: 'Harvest',
    ta: 'அறுவடை',
    hi: 'फसल कटाई',
    te: 'పంట కోత',
    ml: 'വിളവെടുപ്പ്',
    kn: 'ಬೆಳೆ ಕಟಾಯಿಸುವಿಕೆ',
  },
  
  // API Key
  apiKey: {
    en: 'API Key',
    ta: 'API விசை',
    hi: 'API कुंजी',
    te: 'API కీ',
    ml: 'API കീ',
    kn: 'API ಕೀ',
  },
  
  apiKeyPlaceholder: {
    en: 'Enter OpenWeatherMap API Key',
    ta: 'OpenWeatherMap API விசையை உள்ளிடவும்',
    hi: 'OpenWeatherMap API कुंजी दर्ज करें',
    te: 'OpenWeatherMap API కీ నమోదు చేయండి',
    ml: 'OpenWeatherMap API കീ നൽകുക',
    kn: 'OpenWeatherMap API ಕೀ ನಮೂದಿಸಿ',
  },
  
  // Messages
  loading: {
    en: 'Loading...',
    ta: 'ஏற்றுகிறது...',
    hi: 'लोड हो रहा है...',
    te: 'లోడ్ అవుతోంది...',
    ml: 'ലോഡ് ചെയ്യുന്നു...',
    kn: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
  },
  
  error: {
    en: 'Error',
    ta: 'பிழை',
    hi: 'त्रुटि',
    te: 'లోపం',
    ml: 'പിശക്',
    kn: 'ದೋಷ',
  },
  
  noData: {
    en: 'No data available',
    ta: 'தரவு இல்லை',
    hi: 'कोई डेटा उपलब्ध नहीं',
    te: 'డేటా అందుబాటులో లేదు',
    ml: 'ഡാറ്റ ലഭ്യമല്ല',
    kn: 'ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ',
  },
};

export function getTranslation(key: string, language: string = 'en'): string {
  if (translations[key] && translations[key][language]) {
    return translations[key][language];
  }
  return translations[key]?.['en'] || key;
}
