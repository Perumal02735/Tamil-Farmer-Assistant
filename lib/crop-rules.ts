import { WeatherData, Advisory } from './data';

export interface CropRule {
  crop: string;
  stage: string;
  condition: (weather: WeatherData) => boolean;
  advisory: string;
  urgency: 'High' | 'Medium' | 'Low';
}

export function getRules(): CropRule[] {
  return [
    // RICE
    {
      crop: 'Rice',
      stage: 'Sowing',
      condition: (w) => w.rain_next_48h < 5,
      advisory: 'Low rainfall expected. Ensure adequate irrigation water is available before sowing/transplanting. Consider staggered planting if water is limited.',
      urgency: 'Medium'
    },
    {
      crop: 'Rice',
      stage: 'Sowing',
      condition: (w) => w.rain_next_48h >= 5 && w.rain_next_48h <= 20,
      advisory: 'Favorable rainfall conditions for sowing. Proceed with nursery raising and main field preparation. Maintain proper water levels.',
      urgency: 'Low'
    },
    {
      crop: 'Rice',
      stage: 'Vegetative',
      condition: (w) => w.temp > 35,
      advisory: 'High temperature stress detected. Increase irrigation frequency to maintain standing water (2-5 cm) and reduce heat stress. Apply organic mulch if possible.',
      urgency: 'High'
    },
    {
      crop: 'Rice',
      stage: 'Vegetative',
      condition: (w) => w.humidity > 85 && w.rain_next_48h > 15,
      advisory: 'Very high humidity with rain increases disease risk. Monitor for blast disease and sheath blight. Avoid excess nitrogen application.',
      urgency: 'Medium'
    },
    {
      crop: 'Rice',
      stage: 'Flowering',
      condition: (w) => w.humidity > 85,
      advisory: 'Very high humidity during flowering increases risk of blast disease. Ensure proper drainage and monitor for leaf spots. Consider fungicide application.',
      urgency: 'Medium'
    },
    {
      crop: 'Rice',
      stage: 'Flowering',
      condition: (w) => w.rain_next_48h > 20,
      advisory: 'Heavy rain expected during flowering. This may cause pollination issues. Ensure proper drainage to prevent waterlogging.',
      urgency: 'High'
    },
    {
      crop: 'Rice',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 10,
      advisory: 'Rain expected. Plan harvest before rainfall to prevent grain sprouting and quality loss. Harvest at proper moisture content (18-20%).',
      urgency: 'High'
    },
    
    // COTTON
    {
      crop: 'Cotton',
      stage: 'Sowing',
      condition: (w) => w.temp < 18,
      advisory: 'Temperature too low for good germination. Delay sowing until temperatures rise above 18°C for optimal seedling emergence.',
      urgency: 'Medium'
    },
    {
      crop: 'Cotton',
      stage: 'Sowing',
      condition: (w) => w.rain_next_48h > 15,
      advisory: 'Heavy rain expected at sowing time. Delay sowing to avoid seed rot and poor germination. Ensure proper seed treatment.',
      urgency: 'High'
    },
    {
      crop: 'Cotton',
      stage: 'Vegetative',
      condition: (w) => w.rain_next_48h > 20,
      advisory: 'Heavy rain expected. Ensure field drainage is clear to prevent waterlogging and root damage. Monitor for water stress symptoms.',
      urgency: 'High'
    },
    {
      crop: 'Cotton',
      stage: 'Flowering',
      condition: (w) => w.humidity > 75 && w.rain_next_48h > 10,
      advisory: 'High humidity with rain increases fungal disease risk. Delay pesticide/fungicide spraying until weather clears, then apply preventive spray.',
      urgency: 'High'
    },
    {
      crop: 'Cotton',
      stage: 'Flowering',
      condition: (w) => w.temp > 35,
      advisory: 'High temperature during flowering can cause square and boll shedding. Ensure adequate irrigation and consider light irrigation during peak heat.',
      urgency: 'Medium'
    },
    {
      crop: 'Cotton',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 5,
      advisory: 'Rain expected before harvest. Cover harvested cotton immediately to prevent quality degradation from moisture. Plan timely picking.',
      urgency: 'Medium'
    },
    
    // SUGARCANE
    {
      crop: 'Sugarcane',
      stage: 'Sowing',
      condition: (w) => w.rain_next_48h < 5,
      advisory: 'Low rainfall expected. Ensure adequate irrigation for proper sett germination. Maintain soil moisture during initial growth phase.',
      urgency: 'Medium'
    },
    {
      crop: 'Sugarcane',
      stage: 'Vegetative',
      condition: (w) => w.temp > 38,
      advisory: 'Extreme heat stress detected. Provide adequate irrigation to prevent cane drying. Apply trash mulching to conserve soil moisture.',
      urgency: 'High'
    },
    {
      crop: 'Sugarcane',
      stage: 'Flowering',
      condition: (w) => w.rain_next_48h > 25,
      advisory: 'Very heavy rain expected. Ensure proper drainage to prevent waterlogging, which can affect cane quality and sugar recovery.',
      urgency: 'High'
    },
    {
      crop: 'Sugarcane',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 15,
      advisory: 'Heavy rain expected. Plan harvest operations carefully as wet conditions affect harvesting and transport. Consider delaying if possible.',
      urgency: 'Medium'
    },
    
    // TURMERIC
    {
      crop: 'Turmeric',
      stage: 'Sowing',
      condition: (w) => w.rain_next_48h > 20,
      advisory: 'Heavy rain expected at sowing. Delay planting to avoid rhizome rot. Ensure well-drained soil and proper seed treatment.',
      urgency: 'High'
    },
    {
      crop: 'Turmeric',
      stage: 'Vegetative',
      condition: (w) => w.humidity > 85 && w.rain_next_48h > 15,
      advisory: 'High humidity and rain increase disease risk. Monitor for leaf spot and rhizome rot. Ensure proper field drainage.',
      urgency: 'Medium'
    },
    {
      crop: 'Turmeric',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 10,
      advisory: 'Rain expected during harvest. Ensure proper curing and drying facilities. Harvested rhizomes need protection from moisture.',
      urgency: 'Medium'
    },
    
    // BANANA
    {
      crop: 'Banana',
      stage: 'Sowing',
      condition: (w) => w.temp < 15,
      advisory: 'Temperature too low for planting. Delay until temperatures are consistently above 15°C for better sucker establishment.',
      urgency: 'Medium'
    },
    {
      crop: 'Banana',
      stage: 'Vegetative',
      condition: (w) => w.windSpeed > 15,
      advisory: 'High wind speed detected. Provide support to plants and ensure proper anchoring. Monitor for wind damage.',
      urgency: 'Medium'
    },
    {
      crop: 'Banana',
      stage: 'Flowering',
      condition: (w) => w.rain_next_48h > 20,
      advisory: 'Heavy rain during flowering can affect fruit set. Ensure proper drainage and protect bunches from water damage.',
      urgency: 'Medium'
    },
    {
      crop: 'Banana',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 15,
      advisory: 'Heavy rain expected. Plan harvest carefully as wet conditions affect fruit quality and transport. Ensure proper storage.',
      urgency: 'Medium'
    },
    
    // GROUNDNUT
    {
      crop: 'Groundnut',
      stage: 'Sowing',
      condition: (w) => w.rain_next_48h > 15,
      advisory: 'Heavy rain expected at sowing. Delay planting to avoid seed rot and poor germination. Ensure proper seed treatment.',
      urgency: 'High'
    },
    {
      crop: 'Groundnut',
      stage: 'Vegetative',
      condition: (w) => w.rain_next_48h < 5 && w.temp > 35,
      advisory: 'Hot and dry conditions. Provide light irrigation to support peg penetration and pod development. Monitor for drought stress.',
      urgency: 'Medium'
    },
    {
      crop: 'Groundnut',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 10,
      advisory: 'Rain expected at harvest. This can cause pod rot and affect quality. Harvest early if mature or delay until conditions improve.',
      urgency: 'High'
    },
    
    // CHILLI
    {
      crop: 'Chilli',
      stage: 'Sowing',
      condition: (w) => w.temp < 18,
      advisory: 'Temperature too low for good germination. Use protective measures like polyhouse or delay sowing until temperatures improve.',
      urgency: 'Medium'
    },
    {
      crop: 'Chilli',
      stage: 'Flowering',
      condition: (w) => w.humidity > 85 && w.rain_next_48h > 10,
      advisory: 'High humidity and rain increase fungal disease risk. Monitor for dieback and fruit rot. Ensure proper spacing and ventilation.',
      urgency: 'High'
    },
    {
      crop: 'Chilli',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 10,
      advisory: 'Rain expected at harvest. This can affect fruit quality and cause rotting. Plan harvest before rain or ensure proper drying.',
      urgency: 'Medium'
    },
    
    // MANGO
    {
      crop: 'Mango',
      stage: 'Flowering',
      condition: (w) => w.humidity > 85 && w.rain_next_48h > 15,
      advisory: 'High humidity and rain during flowering can cause poor fruit set and increase anthracnose risk. Monitor for flower infection.',
      urgency: 'High'
    },
    {
      crop: 'Mango',
      stage: 'Flowering',
      condition: (w) => w.windSpeed > 20,
      advisory: 'High wind speed during flowering can cause flower drop. Provide windbreaks if possible and monitor orchard closely.',
      urgency: 'Medium'
    },
    {
      crop: 'Mango',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 15,
      advisory: 'Heavy rain expected at harvest. This can cause fruit drop and affect quality. Plan harvest carefully and ensure proper storage.',
      urgency: 'High'
    },
    
    // TOMATO
    {
      crop: 'Tomato',
      stage: 'Sowing',
      condition: (w) => w.temp < 15,
      advisory: 'Temperature too low for good germination. Use nursery protection or delay sowing until temperatures are consistently above 15°C.',
      urgency: 'Medium'
    },
    {
      crop: 'Tomato',
      stage: 'Flowering',
      condition: (w) => w.humidity > 85 && w.rain_next_48h > 10,
      advisory: 'High humidity and rain increase disease risk. Monitor for early blight and blossom end rot. Ensure proper staking and ventilation.',
      urgency: 'High'
    },
    {
      crop: 'Tomato',
      stage: 'Harvest',
      condition: (w) => w.rain_next_48h > 10,
      advisory: 'Rain expected at harvest. This can cause fruit cracking and rotting. Harvest mature fruits and ensure proper storage.',
      urgency: 'Medium'
    },
    
    // COCONUT
    {
      crop: 'Coconut',
      stage: 'Vegetative',
      condition: (w) => w.windSpeed > 25,
      advisory: 'Very high wind speed detected. Monitor trees for damage and provide support if needed. Check for nut fall.',
      urgency: 'High'
    },
    {
      crop: 'Coconut',
      stage: 'Flowering',
      condition: (w) => w.rain_next_48h > 25,
      advisory: 'Very heavy rain expected. Ensure proper drainage around trees to prevent waterlogging and root diseases.',
      urgency: 'Medium'
    },
    {
      crop: 'Coconut',
      stage: 'Harvest',
      condition: (w) => w.windSpeed > 20,
      advisory: 'High wind speed expected. Avoid harvesting during windy conditions for safety. Wait for calmer weather.',
      urgency: 'High'
    },
  ];
}

export function getAdvisory(crop: string, stage: string, weather: WeatherData): Advisory[] {
  const rules = getRules();
  const matches: Advisory[] = [];
  
  for (const rule of rules) {
    if (rule.crop === crop && rule.stage === stage) {
      try {
        if (rule.condition(weather)) {
          matches.push({
            crop: rule.crop,
            stage: rule.stage,
            advisory: rule.advisory,
            urgency: rule.urgency,
          });
        }
      } catch (error) {
        continue;
      }
    }
  }

  if (matches.length === 0) {
    return [{
      crop,
      stage,
      advisory: 'No specific risk detected for current weather conditions. Continue normal farming practices and monitor crop regularly.',
      urgency: 'Low'
    }];
  }
  
  return matches;
}
