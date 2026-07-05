export interface District {
  id: string
  name: string
  nameTamil: string
  state: string
  coordinates: { lat: number; lng: number }
  soilType: string[]
  majorCrops: string[]
  rainfall: number
}

export interface State {
  id: string
  name: string
  nameTamil: string
  districts: District[]
}

export const indianStates: State[] = [
  {
    id: "tn",
    name: "Tamil Nadu",
    nameTamil: "தமிழ்நாடு",
    districts: [
      { id: "chen", name: "Chennai", nameTamil: "சென்னை", state: "Tamil Nadu", coordinates: { lat: 13.0827, lng: 80.2707 }, soilType: ["Coastal Alluvium", "Sandy Loam"], majorCrops: ["Rice", "Vegetables", "Flowers"], rainfall: 1200 },
      { id: "coim", name: "Coimbatore", nameTamil: "கோயம்புத்தூர்", state: "Tamil Nadu", coordinates: { lat: 11.0168, lng: 76.9558 }, soilType: ["Red Loamy", "Black Cotton"], majorCrops: ["Cotton", "Turmeric", "Vegetables"], rainfall: 800 },
      { id: "madu", name: "Madurai", nameTamil: "மதுரை", state: "Tamil Nadu", coordinates: { lat: 9.9252, lng: 78.1198 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Rice", "Sugarcane", "Cotton"], rainfall: 850 },
      { id: "trichy", name: "Tiruchirappalli", nameTamil: "திருச்சிராப்பள்ளி", state: "Tamil Nadu", coordinates: { lat: 10.7905, lng: 78.7047 }, soilType: ["Red Loamy", "Alluvial"], majorCrops: ["Rice", "Sugarcane", "Banana"], rainfall: 900 },
      { id: "salem", name: "Salem", nameTamil: "சேலம்", state: "Tamil Nadu", coordinates: { lat: 11.6643, lng: 78.1460 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Mango", "Cotton", "Turmeric"], rainfall: 950 },
      { id: "erode", name: "Erode", nameTamil: "ஈரோடு", state: "Tamil Nadu", coordinates: { lat: 11.3410, lng: 77.7172 }, soilType: ["Red Loamy", "Black Cotton"], majorCrops: ["Turmeric", "Banana", "Sugarcane"], rainfall: 750 },
      { id: "tiru", name: "Tirunelveli", nameTamil: "திருநெல்வேலி", state: "Tamil Nadu", coordinates: { lat: 8.7139, lng: 77.5110 }, soilType: ["Red Loamy", "Laterite"], majorCrops: ["Rice", "Banana", "Vegetables"], rainfall: 1000 },
      { id: "vellore", name: "Vellore", nameTamil: "வேலூர்", state: "Tamil Nadu", coordinates: { lat: 12.9165, lng: 79.1325 }, soilType: ["Red Loamy", "Sandy Loam"], majorCrops: ["Rice", "Groundnut", "Sugarcane"], rainfall: 950 },
      { id: "kanchi", name: "Kanchipuram", nameTamil: "காஞ்சிபுரம்", state: "Tamil Nadu", coordinates: { lat: 12.8374, lng: 79.7005 }, soilType: ["Coastal Alluvium", "Sandy Loam"], majorCrops: ["Rice", "Vegetables", "Flowers"], rainfall: 1100 },
      { id: "cudd", name: "Cuddalore", nameTamil: "கடலூர்", state: "Tamil Nadu", coordinates: { lat: 11.7462, lng: 79.7676 }, soilType: ["Coastal Alluvium", "Sandy Loam"], majorCrops: ["Rice", "Cashew", "Groundnut"], rainfall: 1250 },
      { id: "villu", name: "Villupuram", nameTamil: "விழுப்புரம்", state: "Tamil Nadu", coordinates: { lat: 11.9383, lng: 79.4945 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Rice", "Sugarcane", "Groundnut"], rainfall: 1050 },
      { id: "naga", name: "Nagapattinam", nameTamil: "நாகப்பட்டினம்", state: "Tamil Nadu", coordinates: { lat: 10.7650, lng: 79.8427 }, soilType: ["Coastal Alluvium", "Clay Loam"], majorCrops: ["Rice", "Coconut", "Groundnut"], rainfall: 1300 },
      { id: "than", name: "Thanjavur", nameTamil: "தஞ்சாவூர்", state: "Tamil Nadu", coordinates: { lat: 10.7867, lng: 79.1376 }, soilType: ["Alluvial", "Clay Loam"], majorCrops: ["Rice", "Sugarcane", "Banana"], rainfall: 950 },
      { id: "ram", name: "Ramanathapuram", nameTamil: "இராமநாதபுரம்", state: "Tamil Nadu", coordinates: { lat: 9.3667, lng: 78.8333 }, soilType: ["Red Loamy", "Sandy Loam"], majorCrops: ["Rice", "Groundnut", "Vegetables"], rainfall: 900 },
      { id: "siva", name: "Sivagangai", nameTamil: "சிவகங்கை", state: "Tamil Nadu", coordinates: { lat: 9.8433, lng: 78.4767 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Rice", "Cotton", "Chilli"], rainfall: 850 },
      { id: "dind", name: "Dindigul", nameTamil: "திண்டுக்கல்", state: "Tamil Nadu", coordinates: { lat: 10.3648, lng: 77.9770 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Vegetables", "Flowers", "Fruits"], rainfall: 800 },
      { id: "karu", name: "Karur", nameTamil: "கரூர்", state: "Tamil Nadu", coordinates: { lat: 10.9604, lng: 78.0766 }, soilType: ["Red Loamy", "Alluvial"], majorCrops: ["Banana", "Turmeric", "Sugarcane"], rainfall: 750 },
      { id: "pudu", name: "Pudukkottai", nameTamil: "புதுக்கோட்டை", state: "Tamil Nadu", coordinates: { lat: 10.3833, lng: 78.8167 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Rice", "Groundnut", "Cotton"], rainfall: 850 },
      { id: "thiru", name: "Thiruvarur", nameTamil: "திருவாரூர்", state: "Tamil Nadu", coordinates: { lat: 10.7667, lng: 79.6333 }, soilType: ["Alluvial", "Clay Loam"], majorCrops: ["Rice", "Coconut", "Vegetables"], rainfall: 1200 },
      { id: "namm", name: "Namakkal", nameTamil: "நாமக்கல்", state: "Tamil Nadu", coordinates: { lat: 11.2209, lng: 78.1653 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Turmeric", "Sugarcane", "Cotton"], rainfall: 800 },
      { id: "dharm", name: "Dharmapuri", nameTamil: "தர்மபுரி", state: "Tamil Nadu", coordinates: { lat: 12.1289, lng: 78.1573 }, soilType: ["Red Loamy", "Laterite"], majorCrops: ["Mango", "Tomato", "Vegetables"], rainfall: 900 },
      { id: "krish", name: "Krishnagiri", nameTamil: "கிருஷ்ணகிரி", state: "Tamil Nadu", coordinates: { lat: 12.5187, lng: 78.2137 }, soilType: ["Red Loamy", "Sandy Loam"], majorCrops: ["Mango", "Tomato", "Groundnut"], rainfall: 850 },
      { id: "ari", name: "Ariyalur", nameTamil: "அரியலூர்", state: "Tamil Nadu", coordinates: { lat: 11.1333, lng: 79.0833 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Sugarcane", "Rice", "Groundnut"], rainfall: 900 },
      { id: "peram", name: "Perambalur", nameTamil: "பெரம்பலூர்", state: "Tamil Nadu", coordinates: { lat: 11.2333, lng: 78.8833 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Maize", "Cotton", "Groundnut"], rainfall: 850 },
      { id: "cumb", name: "Cuddalore", nameTamil: "கடலூர்", state: "Tamil Nadu", coordinates: { lat: 11.7462, lng: 79.7676 }, soilType: ["Coastal Alluvium", "Sandy Loam"], majorCrops: ["Rice", "Cashew", "Groundnut"], rainfall: 1250 },
      { id: "viru", name: "Virudhunagar", nameTamil: "விருதுநகர்", state: "Tamil Nadu", coordinates: { lat: 9.5667, lng: 77.9667 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Cotton", "Chilli", "Vegetables"], rainfall: 800 },
      { id: "then", name: "Theni", nameTamil: "தேனி", state: "Tamil Nadu", coordinates: { lat: 10.0133, lng: 77.5333 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Vegetables", "Fruits", "Spices"], rainfall: 750 },
      { id: "kann", name: "Kanyakumari", nameTamil: "கன்னியாகுமரி", state: "Tamil Nadu", coordinates: { lat: 8.0883, lng: 77.5385 }, soilType: ["Red Loamy", "Laterite"], majorCrops: ["Rice", "Banana", "Coconut"], rainfall: 1100 },
      { id: "tho", name: "Thoothukudi", nameTamil: "தூத்துக்குடி", state: "Tamil Nadu", coordinates: { lat: 8.7642, lng: 78.1346 }, soilType: ["Coastal Alluvium", "Sandy Loam"], majorCrops: ["Rice", "Vegetables", "Coconut"], rainfall: 900 },
      { id: "ten", name: "Tenkasi", nameTamil: "தென்காசி", state: "Tamil Nadu", coordinates: { lat: 8.9667, lng: 77.3167 }, soilType: ["Red Loamy", "Laterite"], majorCrops: ["Rice", "Banana", "Vegetables"], rainfall: 950 },
      { id: "tiru", name: "Tirupathur", nameTamil: "திருப்பத்தூர்", state: "Tamil Nadu", coordinates: { lat: 11.9167, lng: 78.5833 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Mango", "Groundnut", "Vegetables"], rainfall: 850 },
      { id: "ran", name: "Ranipet", nameTamil: "ராணிப்பேட்டை", state: "Tamil Nadu", coordinates: { lat: 12.9333, lng: 79.3333 }, soilType: ["Red Loamy", "Sandy Loam"], majorCrops: ["Rice", "Sugarcane", "Groundnut"], rainfall: 950 },
      { id: "tiru", name: "Tirupattur", nameTamil: "திருப்பத்தூர்", state: "Tamil Nadu", coordinates: { lat: 11.9167, lng: 78.5833 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Mango", "Groundnut", "Vegetables"], rainfall: 850 },
      { id: "cheng", name: "Chengalpattu", nameTamil: "செங்கல்பட்டு", state: "Tamil Nadu", coordinates: { lat: 12.6833, lng: 79.9667 }, soilType: ["Coastal Alluvium", "Sandy Loam"], majorCrops: ["Rice", "Vegetables", "Flowers"], rainfall: 1150 },
      { id: "kall", name: "Kallakurichi", nameTamil: "கள்ளக்குறிச்சி", state: "Tamil Nadu", coordinates: { lat: 11.7333, lng: 78.7167 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Rice", "Cotton", "Groundnut"], rainfall: 1000 },
      { id: "mayi", name: "Mayiladuthurai", nameTamil: "மயிலாடுதுறை", state: "Tamil Nadu", coordinates: { lat: 11.1000, lng: 79.6500 }, soilType: ["Alluvial", "Clay Loam"], majorCrops: ["Rice", "Coconut", "Vegetables"], rainfall: 1150 },
    ]
  },
  {
    id: "ka",
    name: "Karnataka",
    nameTamil: "கர்நாடகா",
    districts: [
      { id: "bang", name: "Bengaluru", nameTamil: "பெங்களூரு", state: "Karnataka", coordinates: { lat: 12.9716, lng: 77.5946 }, soilType: ["Red Loamy", "Sandy Loam"], majorCrops: ["Vegetables", "Flowers", "Fruits"], rainfall: 900 },
      { id: "mys", name: "Mysuru", nameTamil: "மைசூர்", state: "Karnataka", coordinates: { lat: 12.2958, lng: 76.6394 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Rice", "Sugarcane", "Vegetables"], rainfall: 800 },
      { id: "hub", name: "Hubballi", nameTamil: "ஹுப்பள்ளி", state: "Karnataka", coordinates: { lat: 15.3647, lng: 75.1240 }, soilType: ["Black Soil", "Red Loamy"], majorCrops: ["Cotton", "Groundnut", "Sorghum"], rainfall: 850 },
    ]
  },
  {
    id: "kl",
    name: "Kerala",
    nameTamil: "கேரளா",
    districts: [
      { id: "tvm", name: "Thiruvananthapuram", nameTamil: "திருவனந்தபுரம்", state: "Kerala", coordinates: { lat: 8.5241, lng: 76.9366 }, soilType: ["Laterite", "Coastal Alluvium"], majorCrops: ["Coconut", "Rice", "Vegetables"], rainfall: 1800 },
      { id: "koc", name: "Kochi", nameTamil: "கொச்சி", state: "Kerala", coordinates: { lat: 9.9312, lng: 76.2673 }, soilType: ["Coastal Alluvium", "Laterite"], majorCrops: ["Rice", "Coconut", "Spices"], rainfall: 3000 },
      { id: "koz", name: "Kozhikode", nameTamil: "கோழிக்கோடு", state: "Kerala", coordinates: { lat: 11.2588, lng: 75.7804 }, soilType: ["Laterite", "Coastal Alluvium"], majorCrops: ["Coconut", "Rice", "Pepper"], rainfall: 2500 },
    ]
  },
  {
    id: "ap",
    name: "Andhra Pradesh",
    nameTamil: "ஆந்திரப் பிரதேசம்",
    districts: [
      { id: "ama", name: "Amaravati", nameTamil: "அமராவதி", state: "Andhra Pradesh", coordinates: { lat: 16.5101, lng: 80.5156 }, soilType: ["Black Soil", "Red Loamy"], majorCrops: ["Rice", "Cotton", "Chilli"], rainfall: 900 },
      { id: "vis", name: "Visakhapatnam", nameTamil: "விசாகப்பட்டினம்", state: "Andhra Pradesh", coordinates: { lat: 17.6868, lng: 83.2185 }, soilType: ["Coastal Alluvium", "Red Loamy"], majorCrops: ["Rice", "Coconut", "Cashew"], rainfall: 1200 },
      { id: "tiru", name: "Tirupati", nameTamil: "திருப்பதி", state: "Andhra Pradesh", coordinates: { lat: 13.6288, lng: 79.4192 }, soilType: ["Red Loamy", "Black Soil"], majorCrops: ["Groundnut", "Tomato", "Vegetables"], rainfall: 850 },
    ]
  },
  {
    id: "mh",
    name: "Maharashtra",
    nameTamil: "மகாராஷ்டிரா",
    districts: [
      { id: "mum", name: "Mumbai", nameTamil: "மும்பை", state: "Maharashtra", coordinates: { lat: 19.0760, lng: 72.8777 }, soilType: ["Coastal Alluvium", "Sandy Loam"], majorCrops: ["Rice", "Vegetables", "Fruits"], rainfall: 2400 },
      { id: "pun", name: "Pune", nameTamil: "புனே", state: "Maharashtra", coordinates: { lat: 18.5204, lng: 73.8567 }, soilType: ["Black Soil", "Red Loamy"], majorCrops: ["Sugarcane", "Grapes", "Vegetables"], rainfall: 700 },
      { id: "nag", name: "Nagpur", nameTamil: "நாக்பூர்", state: "Maharashtra", coordinates: { lat: 21.1458, lng: 79.0882 }, soilType: ["Black Soil", "Red Loamy"], majorCrops: ["Cotton", "Soybean", "Orange"], rainfall: 1200 },
    ]
  },
]

export interface Language {
  code: string
  name: string
  nativeName: string
}

export const languages: Language[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "hi", name: "Hindi", nativeName: "हिंदी" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
]

export interface CropInfo {
  name: string
  nameTamil: string
  nameHindi: string
  nameTelugu: string
  nameMalayalam: string
  nameKannada: string
  seasons: string[]
  waterRequirement: string
  soilPreference: string[]
  growthDuration: string
  varieties: string[]
}

export const crops: CropInfo[] = [
  {
    name: "Rice",
    nameTamil: "நெல்",
    nameHindi: "चावल",
    nameTelugu: "వరి",
    nameMalayalam: "നെല്ല്",
    nameKannada: "ಅಕ್ಕಿ",
    seasons: ["Kharif", "Rabi"],
    waterRequirement: "High",
    soilPreference: ["Clay Loam", "Alluvial", "Coastal Alluvium"],
    growthDuration: "120-150 days",
    varieties: ["Ponni", "Samba", "Basmati", "IR20", "ADT43"]
  },
  {
    name: "Cotton",
    nameTamil: "பருத்தி",
    nameHindi: "कपास",
    nameTelugu: "పత్తి",
    nameMalayalam: "പരുത്തി",
    nameKannada: "ಹತ್ತಿ",
    seasons: ["Kharif"],
    waterRequirement: "Medium",
    soilPreference: ["Black Soil", "Red Loamy"],
    growthDuration: "150-180 days",
    varieties: ["MCU5", "SVPR2", "TCHB213", "RCH2"]
  },
  {
    name: "Sugarcane",
    nameTamil: "கரும்பு",
    nameHindi: "गन्ना",
    nameTelugu: "చెఱుకు",
    nameMalayalam: "കരുമ്പ്",
    nameKannada: "ಇಸುಬು",
    seasons: ["Kharif", "Rabi"],
    waterRequirement: "Very High",
    soilPreference: ["Alluvial", "Clay Loam", "Red Loamy"],
    growthDuration: "10-18 months",
    varieties: ["CO86032", "CO99004", "COV92105"]
  },
  {
    name: "Turmeric",
    nameTamil: "மஞ்சள்",
    nameHindi: "हल्दी",
    nameTelugu: "పసుపు",
    nameMalayalam: "മഞ്ഞൾ",
    nameKannada: "ಅರಿಷಿನ",
    seasons: ["Kharif"],
    waterRequirement: "Medium",
    soilPreference: ["Red Loamy", "Black Soil"],
    growthDuration: "7-9 months",
    varieties: ["Suguna", "Prabha", "Suvarna"]
  },
  {
    name: "Banana",
    nameTamil: "வாழை",
    nameHindi: "केला",
    nameTelugu: "అరటి",
    nameMalayalam: "വാഴ",
    nameKannada: "ಬಾಳೆ",
    seasons: ["Kharif", "Rabi"],
    waterRequirement: "High",
    soilPreference: ["Alluvial", "Red Loamy", "Clay Loam"],
    growthDuration: "10-12 months",
    varieties: ["Grand Naine", "Rasthali", "Poovan", "Robusta"]
  },
  {
    name: "Groundnut",
    nameTamil: "நிலக்கடலை",
    nameHindi: "मूंगफली",
    nameTelugu: "పొడికాయ",
    nameMalayalam: "നിലക്കടല",
    nameKannada: "ಕಡಲೆ",
    seasons: ["Kharif", "Rabi"],
    waterRequirement: "Low",
    soilPreference: ["Sandy Loam", "Red Loamy"],
    growthDuration: "90-110 days",
    varieties: ["TMV2", "VRI2", "GG2", "TG37A"]
  },
  {
    name: "Chilli",
    nameTamil: "மிளகாய்",
    nameHindi: "मिर्च",
    nameTelugu: "మిరప",
    nameMalayalam: "മുളക്",
    nameKannada: "ಮೆಣಸಿನಕಾಯಿ",
    seasons: ["Kharif", "Rabi"],
    waterRequirement: "Medium",
    soilPreference: ["Red Loamy", "Black Soil", "Sandy Loam"],
    growthDuration: "150-180 days",
    varieties: ["K1", "CO1", "Puneri", "G4"]
  },
  {
    name: "Mango",
    nameTamil: "மாம்பழம்",
    nameHindi: "आम",
    nameTelugu: "మామిడి",
    nameMalayalam: "മാങ്ങ",
    nameKannada: "ಮಾವಿನ ಹಣ್ಣು",
    seasons: ["Summer"],
    waterRequirement: "Medium",
    soilPreference: ["Red Loamy", "Sandy Loam", "Laterite"],
    growthDuration: "Perennial (5-6 years to fruit)",
    varieties: ["Alphonso", "Banganapalli", "Neelam", "Totapuri"]
  },
  {
    name: "Tomato",
    nameTamil: "தக்காளி",
    nameHindi: "टमाटर",
    nameTelugu: "టమాటో",
    nameMalayalam: "തക്കാളി",
    nameKannada: "ಟೊಮಾಟೊ",
    seasons: ["Kharif", "Rabi"],
    waterRequirement: "Medium",
    soilPreference: ["Red Loamy", "Black Soil", "Sandy Loam"],
    growthDuration: "90-120 days",
    varieties: ["PKM1", "CO3", "Arka Vikas", "Roma"]
  },
  {
    name: "Coconut",
    nameTamil: "தேங்காய்",
    nameHindi: "नारियल",
    nameTelugu: "కొబ్బరికాయ",
    nameMalayalam: "തേങ്ങ",
    nameKannada: "ತೆಂಗಿನಕಾಯಿ",
    seasons: ["Kharif", "Rabi"],
    waterRequirement: "High",
    soilPreference: ["Coastal Alluvium", "Sandy Loam", "Laterite"],
    growthDuration: "Perennial (5-6 years to fruit)",
    varieties: ["West Coast Tall", "Dwarf Green", "Chowghat Orange Dwarf"]
  },
]

export interface WeatherData {
  temp: number
  humidity: number
  rain_next_48h: number
  city: string
  description: string
  windSpeed: number
}

export interface Advisory {
  crop: string
  stage: string
  advisory: string
  urgency: "High" | "Medium" | "Low"
}

export interface SeasonInfo {
  name: string
  nameTamil: string
  months: string[]
  description: string
}

export const seasons: SeasonInfo[] = [
  {
    name: "Kharif",
    nameTamil: "கார்ஹிஃப்",
    months: ["June", "July", "August", "September", "October"],
    description: "Monsoon season crops, sown at beginning of monsoon"
  },
  {
    name: "Rabi",
    nameTamil: "ரபி",
    months: ["October", "November", "December", "January", "February", "March"],
    description: "Winter season crops, sown after monsoon retreats"
  },
  {
    name: "Summer",
    nameTamil: "கோடை",
    months: ["March", "April", "May", "June"],
    description: "Summer season crops, require irrigation"
  },
]
