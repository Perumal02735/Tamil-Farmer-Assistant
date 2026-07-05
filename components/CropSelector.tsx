'use client';

import React from 'react';
import { crops, CropInfo } from '@/lib/data';
import { Sprout } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CropSelectorProps {
  selectedCrop: CropInfo | null;
  selectedStage: string;
  onCropChange: (crop: CropInfo) => void;
  onStageChange: (stage: string) => void;
  language: string;
}

const stages = ['Sowing', 'Vegetative', 'Flowering', 'Harvest'];

const stageTranslations: Record<string, Record<string, string>> = {
  Sowing: { en: 'Sowing', ta: 'விதைத்தல்', hi: 'बुवाई', te: 'విత్తనం', ml: 'വിത്ത് പാകുക', kn: 'ಬೀಜ ಬಿತ್ತುವಿಕೆ' },
  Vegetative: { en: 'Vegetative', ta: 'இலைப்பச்சை', hi: 'वनस्पति', te: 'వృద్ధి', ml: 'സസ്യവളർച്ച', kn: 'ಸಸ್ಯ ಬೆಳವಣಿಗೆ' },
  Flowering: { en: 'Flowering', ta: 'பூத்தல்', hi: 'फूलना', te: 'పూతోటకం', ml: 'പൂക്കുക', kn: 'ಹೂವಿಡುವುದು' },
  Harvest: { en: 'Harvest', ta: 'அறுவடை', hi: 'फसल कटाई', te: 'పంట కోత', ml: 'വിളവെടുപ്പ്', kn: 'ಬೆಳೆ ಕಟಾಯಿಸುವಿಕೆ' },
};

export default function CropSelector({
  selectedCrop,
  selectedStage,
  onCropChange,
  onStageChange,
  language,
}: CropSelectorProps) {
  const getCropDisplayName = (crop: CropInfo) => {
    const nameMap: Record<string, string> = {
      en: crop.name,
      ta: crop.nameTamil,
      hi: crop.nameHindi,
      te: crop.nameTelugu,
      ml: crop.nameMalayalam,
      kn: crop.nameKannada,
    };
    return nameMap[language] || crop.name;
  };

  const getStageDisplayName = (stage: string) => {
    return stageTranslations[stage]?.[language] || stage;
  };

  return (
    <div className="space-y-6">
      {/* Crop Selection */}
      <div>
        <label className="block text-sm font-medium mb-2 text-foreground">
          {language === 'ta' ? 'பயிர் தேர்வு செய்யவும்' : language === 'hi' ? 'फसल चुनें' : 'Select Crop'}
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {crops.map((crop) => (
            <button
              key={crop.name}
              onClick={() => onCropChange(crop)}
              className={cn(
                'p-4 rounded-lg border transition-all hover:border-primary/50',
                selectedCrop?.name === crop.name
                  ? 'bg-primary/10 border-primary'
                  : 'bg-card border-input hover:bg-accent'
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <Sprout className={cn('w-5 h-5', selectedCrop?.name === crop.name ? 'text-primary' : 'text-muted-foreground')} />
                <span className="font-semibold text-sm">{getCropDisplayName(crop)}</span>
              </div>
              <p className="text-xs text-muted-foreground">{crop.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Stage Selection */}
      <div>
        <label className="block text-sm font-medium mb-2 text-foreground">
          {language === 'ta' ? 'வளர்ச்சி நிலை' : language === 'hi' ? 'विकास चरण' : 'Growth Stage'}
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stages.map((stage) => (
            <button
              key={stage}
              onClick={() => onStageChange(stage)}
              className={cn(
                'p-3 rounded-lg border transition-all hover:border-primary/50',
                selectedStage === stage
                  ? 'bg-primary/10 border-primary'
                  : 'bg-card border-input hover:bg-accent'
              )}
            >
              <span className="font-medium text-sm">{getStageDisplayName(stage)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Crop Info */}
      {selectedCrop && (
        <div className="bg-card border border-input rounded-lg p-4 space-y-3">
          <h3 className="font-semibold text-lg text-primary">
            {language === 'ta' ? 'பயிர் தகவல்' : language === 'hi' ? 'फसल जानकारी' : 'Crop Information'}
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">
                {language === 'ta' ? 'பருவங்கள்' : language === 'hi' ? 'मौसम' : 'Seasons'}:
              </span>
              <p className="font-medium mt-1">{selectedCrop.seasons.join(', ')}</p>
            </div>
            <div>
              <span className="text-muted-foreground">
                {language === 'ta' ? 'தண்ணீர் தேவை' : language === 'hi' ? 'पानी की आवश्यकता' : 'Water Requirement'}:
              </span>
              <p className="font-medium mt-1">{selectedCrop.waterRequirement}</p>
            </div>
            <div>
              <span className="text-muted-foreground">
                {language === 'ta' ? 'மண் விருப்பம்' : language === 'hi' ? 'मिट्टी की प्राथमिकता' : 'Soil Preference'}:
              </span>
              <p className="font-medium mt-1">{selectedCrop.soilPreference.join(', ')}</p>
            </div>
            <div>
              <span className="text-muted-foreground">
                {language === 'ta' ? 'வளர்ச்சி காலம்' : language === 'hi' ? 'विकास अवधि' : 'Growth Duration'}:
              </span>
              <p className="font-medium mt-1">{selectedCrop.growthDuration}</p>
            </div>
          </div>
          <div>
            <span className="text-muted-foreground text-sm">
              {language === 'ta' ? 'வகைகள்' : language === 'hi' ? 'किस्में' : 'Varieties'}:
            </span>
            <div className="flex flex-wrap gap-2 mt-2">
              {selectedCrop.varieties.map((variety) => (
                <span
                  key={variety}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                >
                  {variety}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
