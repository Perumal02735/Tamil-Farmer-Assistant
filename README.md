# Tamil Farmer Assistant | தமிழ் விவசாய உதவியாளர்

An intelligent agricultural assistance platform for Tamil farmers with interactive district maps, multi-language support, weather forecasts, and crop recommendations.

## Features

- **Interactive District Map**: Select from Tamil Nadu districts and other Indian states
- **Multi-Language Support**: English, Tamil, Hindi, Telugu, Malayalam, Kannada
- **Real-Time Weather**: Live weather data from OpenWeatherMap API
- **Crop Advisory System**: Rule-based recommendations for 10+ crops across 4 growth stages
- **Agricultural Intelligence**: Soil types, rainfall data, major crops by district
- **Professional Design**: Clean, formal UI with Playfair Display font

## Supported Crops

Rice, Cotton, Sugarcane, Turmeric, Banana, Groundnut, Chilli, Mango, Tomato, Coconut

## Growth Stages

Sowing, Vegetative, Flowering, Harvest

## Setup (5 minutes)

### 1. Install Node.js (if not already installed)
Download from https://nodejs.org/ (18+)

### 2. Install dependencies
Open a terminal in this folder and run:
```bash
npm install
```

### 3. Get a free API key
- Go to https://openweathermap.org/api
- Sign up (free) → API keys tab → copy your key
- NOTE: New keys can take 10-15 minutes to activate

### 4. Run the app
```bash
npm run dev
```
This opens the app in your browser automatically (usually at http://localhost:3000)

### 5. Using the app
- Enter your OpenWeatherMap API key
- Select state and district from the interactive map
- Choose crop and growth stage
- Click "Get Advisory" for weather-based recommendations

## Project Structure
```
tamil-farmer-assistant/
├── app/
│   ├── layout.tsx          # Root layout with font configuration
│   ├── page.tsx            # Main application page
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── StateMap.tsx        # Interactive state/district selector
│   ├── CropSelector.tsx    # Crop and stage selection
│   └── LanguageSelector.tsx # Multi-language switcher
├── lib/
│   ├── data.ts             # States, districts, crops data
│   ├── weather-service.ts  # Weather API integration
│   ├── crop-rules.ts       # Crop advisory knowledge base
│   ├── translations.ts     # Multi-language translations
│   └── utils.ts            # Utility functions
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── README.md               # This file
```

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, custom design system
- **Icons**: Lucide React
- **API**: OpenWeatherMap (weather data)
- **Logic**: Rule-based inference engine for crop advisories

## How to explain this project in your viva/demo

- **Problem**: Farmers lack timely, localized advice on how weather affects their specific crop in their local language
- **Architecture**: Interactive Map → Weather API → Rule-based Reasoning Engine → Multi-language Advisory
- **Why it's an "AI Agent"**: It autonomously combines external data (weather) with domain knowledge (crop rules, soil types, regional data) to make intelligent recommendations without the user having to interpret raw weather data
- **Key Features**: 
  - Interactive district selection for precise location-based advice
  - Multi-language support for accessibility
  - Comprehensive crop database with Tamil Nadu-specific crops
  - Real-time weather integration
  - Professional, formal design suitable for agricultural extension services

## Future Enhancements (mention in report as "Future Scope")

- Add LLM layer (e.g., Claude/GPT API) to generate more natural, conversational advisories
- WhatsApp/SMS delivery for farmers without smartphones
- IoT soil moisture sensor integration
- Satellite imagery-based crop health monitoring
- Market price integration for crop selling decisions
- Pest and disease database with image recognition
- Voice input/output for illiterate farmers
