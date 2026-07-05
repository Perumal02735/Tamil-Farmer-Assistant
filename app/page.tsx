'use client';

import React, { useState } from 'react';
import { indianStates, State, District, CropInfo, WeatherData, Advisory } from '@/lib/data';
import { getWeatherByCoordinates } from '@/lib/weather-service';
import { getAdvisory } from '@/lib/crop-rules';
import StateMap from '@/components/StateMap';
import CropSelector from '@/components/CropSelector';
import LanguageSelector from '@/components/LanguageSelector';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Cloud, Thermometer, Droplets, Wind, AlertTriangle, CheckCircle, Loader2, Sprout, MapPin } from 'lucide-react';

export default function Home() {
  const [language, setLanguage] = useState('en');
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<CropInfo | null>(null);
  const [selectedStage, setSelectedStage] = useState('Sowing');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [advisories, setAdvisories] = useState<Advisory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetAdvisory = async () => {
    if (!selectedDistrict || !selectedCrop) {
      setError('Please select district and crop');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const weatherData = await getWeatherByCoordinates(
        selectedDistrict.coordinates.lat,
        selectedDistrict.coordinates.lng,
        process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY || ''
      );
      setWeather(weatherData);

      const cropAdvisories = getAdvisory(selectedCrop.name, selectedStage, weatherData);
      setAdvisories(cropAdvisories);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'High':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'Medium':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'Low':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'High':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'Medium':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'Low':
        return 'bg-green-50 border-green-200 text-green-800';
      default:
        return 'bg-green-50 border-green-200 text-green-800';
    }
  };

  const translations: Record<string, Record<string, string>> = {
    title: {
      en: 'Tamil Farmer Assistant',
      ta: 'தமிழ் விவசாய உதவியாளர்',
      hi: 'तमिल किसान सहायक',
      te: 'తమిళ రైతు సహాయకుడు',
      ml: 'തമിഴ് കർഷക സഹായി',
      kn: 'ತಮಿಳು ಕೃಷಿಕ ಸಹಾಯಕ',
    },
    subtitle: {
      en: 'Intelligent agricultural assistance for farmers with weather forecasts, crop recommendations, and multi-language support',
      ta: 'வானிலை முன்னறிவிப்பு, பயிர் பரிந்துரைகள் மற்றும் பல மொழி ஆதரவுடன் விவசாயிகளுக்கான புத்திசாலி வேளாண் உதவி',
      hi: 'मौसम पूर्वानुमान, फसल सिफारिशों और बहु-भाषा समर्थन के साथ किसानों के लिए बुद्धिमान कृषि सहायता',
      te: 'వాతావరణ సూచనలు, పంట సిఫార్సులు మరియు బహుభాషా మద్దతుతో రైతులకు తెలివైన వ్యవసాయ సహాయం',
      ml: 'കാലാവസ്ഥാ പ്രവചനങ്ങൾ, വിള നിർദ്ദേശങ്ങൾ, ബഹുഭാഷാ പിന്തുണയോടെ കർഷകർക്കുള്ള ബുദ്ധിപരമായ കാർഷിക സഹായം',
      kn: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಗಳು, ಬೆಳೆ ಶಿಫಾರಸುಗಳು ಮತ್ತು ಬಹುಭಾಷಾ ಬೆಂಬಲದೊಂದಿಗೆ ಕೃಷಿಕರಿಗೆ ಬುದ್ಧಿವಂತ ಕೃಷಿ ಸಹಾಯ',
    },
    getAdvisory: {
      en: 'Get Advisory',
      ta: 'ஆலோசனை பெறுங்கள்',
      hi: 'सलाह प्राप्त करें',
      te: 'సలహా పొందండి',
      ml: 'ഉപദേശം നേടുക',
      kn: 'ಸಲಹೆ ಪಡೆಯಿರಿ',
    },
    weatherSnapshot: {
      en: 'Weather Snapshot',
      ta: 'வானிலை சுருக்கம்',
      hi: 'मौसम मुख्वारा',
      te: 'వాతావరణ స్నాప్‌షాట్',
      ml: 'കാലാവസ്ഥാ സ്നാപ്ഷോട്ട്',
      kn: 'ಹವಾಮಾನ ಸ್ನ್ಯಾಪ್‌ಶಾಟ್',
    },
    advisory: {
      en: 'Advisory',
      ta: 'ஆலோசனை',
      hi: 'सलाह',
      te: 'సలహా',
      ml: 'ഉപദേശം',
      kn: 'ಸಲಹೆ',
    },
    loading: {
      en: 'Fetching weather data...',
      ta: 'வானிலை தரவைப் பெறுகிறது...',
      hi: 'मौसम डेटा प्राप्त हो रहा है...',
      te: 'వాతావరణ డేటాను పొందుతోంది...',
      ml: 'കാലാവസ്ഥാ ഡാറ്റ ലഭ്യമാക്കുന്നു...',
      kn: 'ಹವಾಮಾನ ಡೇಟಾವನ್ನು ಪಡೆಯುತ್ತಿದೆ...',
    },
  };

  const t = (key: string) => translations[key]?.[language] || translations[key]?.['en'] || key;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
                <p className="text-sm text-gray-600 hidden md:block">{t('subtitle')}</p>
              </div>
            </div>
            <LanguageSelector selectedLanguage={language} onLanguageChange={setLanguage} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Selection */}
          <div className="space-y-6">
            {/* Location Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {language === 'ta' ? 'இடம் தேர்வு' : language === 'hi' ? 'स्थान चयन' : 'Location Selection'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <StateMap
                  selectedState={selectedState}
                  selectedDistrict={selectedDistrict}
                  onStateSelect={setSelectedState}
                  onDistrictSelect={setSelectedDistrict}
                  language={language}
                />
              </CardContent>
            </Card>

            {/* Crop Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-primary" />
                  {language === 'ta' ? 'பயிர் தேர்வு' : language === 'hi' ? 'फसल चयन' : 'Crop Selection'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CropSelector
                  selectedCrop={selectedCrop}
                  selectedStage={selectedStage}
                  onCropChange={setSelectedCrop}
                  onStageChange={setSelectedStage}
                  language={language}
                />
              </CardContent>
            </Card>

            {/* Get Advisory Button */}
            <Button
              onClick={handleGetAdvisory}
              disabled={loading || !selectedDistrict || !selectedCrop}
              className="w-full h-14 text-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  {t('loading')}
                </>
              ) : (
                <>
                  <Cloud className="w-5 h-5 mr-2" />
                  {t('getAdvisory')}
                </>
              )}
            </Button>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
                <p className="font-medium">{error}</p>
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {/* Weather Display */}
            {weather && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-primary" />
                    {t('weatherSnapshot')} - {weather.city}
                  </CardTitle>
                  <CardDescription>{weather.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Thermometer className="w-5 h-5 text-orange-600" />
                        <span className="text-sm font-medium text-orange-800">
                          {language === 'ta' ? 'வெப்பநிலை' : language === 'hi' ? 'तापमान' : 'Temperature'}
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-orange-900">{weather.temp}°C</p>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Droplets className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">
                          {language === 'ta' ? 'ஈரப்பதம்' : language === 'hi' ? 'नमी' : 'Humidity'}
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-blue-900">{weather.humidity}%</p>
                    </div>

                    <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg p-4 border border-cyan-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Droplets className="w-5 h-5 text-cyan-600" />
                        <span className="text-sm font-medium text-cyan-800">
                          {language === 'ta' ? 'மழை (48மணி)' : language === 'hi' ? 'वर्षा (48घंटे)' : 'Rain (48h)'}
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-cyan-900">{weather.rain_next_48h} mm</p>
                    </div>

                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Wind className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium text-gray-800">
                          {language === 'ta' ? 'காற்று வேகம்' : language === 'hi' ? 'हवा की गति' : 'Wind Speed'}
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">{weather.windSpeed} m/s</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Advisory Display */}
            {advisories.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                    {t('advisory')}
                  </CardTitle>
                  <CardDescription>
                    {selectedCrop?.name} - {selectedStage}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {advisories.map((advisory, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${getUrgencyColor(advisory.urgency)}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">{getUrgencyIcon(advisory.urgency)}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold">
                              {language === 'ta' ? 'அவசரம்' : language === 'hi' ? 'आपातकालीन' : 'Urgency'}: {advisory.urgency}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed">{advisory.advisory}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Empty State */}
            {!weather && advisories.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Cloud className="w-16 h-16 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    {language === 'ta' 
                      ? 'ஆலோசனையைப் பெற இடம், பயிர் மற்றும் API விசையைத் தேர்வு செய்யவும்' 
                      : language === 'hi' 
                      ? 'सलाह प्राप्त करने के लिए स्थान, फसल और API कुंजी चुनें' 
                      : 'Select location, crop, and API key to get advisory'}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-green-100 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              {language === 'ta' 
                ? 'தமிழ் விவசாயிகளுக்காக வடிவமைக்கப்பட்டது' 
                : language === 'hi' 
                ? 'तमिल किसानों के लिए डिज़ाइन किया गया' 
                : 'Designed for Tamil farmers'}
            </p>
            <p className="mt-1">
              {language === 'ta' 
                ? 'வானிலை API: OpenWeatherMap' 
                : language === 'hi' 
                ? 'मौसम API: OpenWeatherMap' 
                : 'Weather API: OpenWeatherMap'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
