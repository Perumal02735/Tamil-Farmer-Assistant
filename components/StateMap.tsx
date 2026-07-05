'use client';

import React, { useState } from 'react';
import { indianStates, State, District } from '@/lib/data';
import { Map, MapPin, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StateMapProps {
  selectedState: State | null;
  selectedDistrict: District | null;
  onStateSelect: (state: State) => void;
  onDistrictSelect: (district: District) => void;
  language: string;
}

export default function StateMap({
  selectedState,
  selectedDistrict,
  onStateSelect,
  onDistrictSelect,
  language,
}: StateMapProps) {
  const [isStateDropdownOpen, setIsStateDropdownOpen] = useState(false);
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);

  // ✅ FIXED: handle null safely
  const getStateDisplayName = (state: State | null) => {
    if (!state) return '';
    return language === 'ta' ? state.nameTamil : state.name;
  };

  // ✅ FIXED: handle null safely
  const getDistrictDisplayName = (district: District | null) => {
    if (!district) return '';
    return language === 'ta' ? district.nameTamil : district.name;
  };

  return (
    <div className="space-y-6">
      {/* State Selection */}
      <div className="relative">
        <label className="block text-sm font-medium mb-2 text-foreground">
          {language === 'ta' ? 'மாநிலம்' : language === 'hi' ? 'राज्य' : 'State'}
        </label>

        <button
          onClick={() => setIsStateDropdownOpen(!isStateDropdownOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-card border border-input rounded-lg hover:bg-accent transition-colors"
        >
          <div className="flex items-center gap-3">
            <Map className="w-5 h-5 text-primary" />
            <span className="font-medium">
              {selectedState
                ? getStateDisplayName(selectedState)
                : (language === 'ta'
                    ? 'மாநிலம் தேர்வு செய்யவும்'
                    : 'Select State')}
            </span>
          </div>
          <ChevronDown
            className={cn(
              'w-4 h-4 transition-transform',
              isStateDropdownOpen && 'rotate-180'
            )}
          />
        </button>

        {isStateDropdownOpen && (
          <div className="absolute z-50 w-full mt-2 bg-card border border-input rounded-lg shadow-lg max-h-60 overflow-y-auto">
            {indianStates.map((state) => (
              <button
                key={state.id}
                onClick={() => {
                  onStateSelect(state);
                  setIsStateDropdownOpen(false);
                }}
                className={cn(
                  'w-full px-4 py-3 text-left hover:bg-accent transition-colors border-b last:border-b-0',
                  selectedState?.id === state.id && 'bg-accent'
                )}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{getStateDisplayName(state)}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* District Selection */}
      {selectedState && (
        <div className="relative">
          <label className="block text-sm font-medium mb-2 text-foreground">
            {language === 'ta' ? 'மாவட்டம்' : language === 'hi' ? 'जिला' : 'District'}
          </label>

          <button
            onClick={() =>
              setIsDistrictDropdownOpen(!isDistrictDropdownOpen)
            }
            className="w-full flex items-center justify-between px-4 py-3 bg-card border border-input rounded-lg hover:bg-accent transition-colors"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-medium">
                {selectedDistrict
                  ? getDistrictDisplayName(selectedDistrict)
                  : (language === 'ta'
                      ? 'மாவட்டம் தேர்வு செய்யவும்'
                      : 'Select District')}
              </span>
            </div>
            <ChevronDown
              className={cn(
                'w-4 h-4 transition-transform',
                isDistrictDropdownOpen && 'rotate-180'
              )}
            />
          </button>

          {isDistrictDropdownOpen && (
            <div className="absolute z-50 w-full mt-2 bg-card border border-input rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {selectedState.districts.map((district) => (
                <button
                  key={district.id}
                  onClick={() => {
                    onDistrictSelect(district);
                    setIsDistrictDropdownOpen(false);
                  }}
                  className={cn(
                    'w-full px-4 py-3 text-left hover:bg-accent transition-colors border-b last:border-b-0',
                    selectedDistrict?.id === district.id && 'bg-accent'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{getDistrictDisplayName(district)}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Selected Location Info */}
      {selectedDistrict && selectedState && (
        <div className="bg-card border border-input rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <MapPin className="w-5 h-5" />
            <span className="font-semibold">
              {getDistrictDisplayName(selectedDistrict)}, {getStateDisplayName(selectedState)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">
                {language === 'ta'
                  ? 'மண் வகை'
                  : language === 'hi'
                  ? 'मिट्टी का प्रकार'
                  : 'Soil Type'}:
              </span>
              <p className="font-medium mt-1">
                {selectedDistrict.soilType.join(', ')}
              </p>
            </div>

            <div>
              <span className="text-muted-foreground">
                {language === 'ta'
                  ? 'ஆண்டு மழை'
                  : language === 'hi'
                  ? 'वार्षिक वर्षा'
                  : 'Annual Rainfall'}:
              </span>
              <p className="font-medium mt-1">
                {selectedDistrict.rainfall} mm
              </p>
            </div>
          </div>

          <div>
            <span className="text-muted-foreground text-sm">
              {language === 'ta'
                ? 'முக்கிய பயிர்கள்'
                : language === 'hi'
                ? 'प्रमुख फसलें'
                : 'Major Crops'}:
            </span>

            <div className="flex flex-wrap gap-2 mt-2">
              {selectedDistrict.majorCrops.map((crop) => (
                <span
                  key={crop}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                >
                  {crop}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
