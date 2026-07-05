import axios from 'axios';

export interface WeatherData {
  temp: number;
  humidity: number;
  rain_next_48h: number;
  city: string;
  description: string;
  windSpeed: number;
  feels_like: number;
}

export async function getWeatherSummary(cityName: string, apiKey: string): Promise<WeatherData> {
  try {
    // Get coordinates first
    const geoUrl = `http://api.openweathermap.org/geo/1.0/direct`;
    const geoParams = { q: cityName, limit: 1, appid: apiKey };
    const geoResponse = await axios.get(geoUrl, { params: geoParams, timeout: 10000 });
    
    if (!geoResponse.data || geoResponse.data.length === 0) {
      throw new Error(`Could not find location: ${cityName}`);
    }
    
    const { lat, lon } = geoResponse.data[0];

    // Get weather forecast
    const weatherUrl = `https://api.openweathermap.org/data/2.5/forecast`;
    const weatherParams = { lat, lon, appid: apiKey, units: 'metric' };
    const weatherResponse = await axios.get(weatherUrl, { params: weatherParams, timeout: 10000 });
    
    const data = weatherResponse.data;
    const current = data.list[0];
    
    // Calculate rainfall for next 48 hours (16 x 3-hour slots)
    let rainTotal = 0;
    for (let i = 0; i < Math.min(16, data.list.length); i++) {
      rainTotal += data.list[i].rain?.['3h'] || 0;
    }

    return {
      temp: Math.round(current.main.temp * 10) / 10,
      humidity: current.main.humidity,
      rain_next_48h: Math.round(rainTotal * 10) / 10,
      city: data.city.name,
      description: current.weather[0].description,
      windSpeed: Math.round(current.wind.speed * 10) / 10,
      feels_like: Math.round(current.main.feels_like * 10) / 10,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Weather API error: ${error.message}`);
    }
    throw error;
  }
}

export async function getWeatherByCoordinates(lat: number, lon: number, apiKey: string): Promise<WeatherData> {
  try {
    const weatherUrl = `https://api.openweathermap.org/data/2.5/forecast`;
    const weatherParams = { lat, lon, appid: apiKey, units: 'metric' };
    const weatherResponse = await axios.get(weatherUrl, { params: weatherParams, timeout: 10000 });
    
    const data = weatherResponse.data;
    const current = data.list[0];
    
    let rainTotal = 0;
    for (let i = 0; i < Math.min(16, data.list.length); i++) {
      rainTotal += data.list[i].rain?.['3h'] || 0;
    }

    return {
      temp: Math.round(current.main.temp * 10) / 10,
      humidity: current.main.humidity,
      rain_next_48h: Math.round(rainTotal * 10) / 10,
      city: data.city.name,
      description: current.weather[0].description,
      windSpeed: Math.round(current.wind.speed * 10) / 10,
      feels_like: Math.round(current.main.feels_like * 10) / 10,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Weather API error: ${error.message}`);
    }
    throw error;
  }
}
