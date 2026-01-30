
export type CrowdLevel = 'Low' | 'Moderate' | 'High';
export type AppTheme = 'heritage' | 'midnight' | 'vibrant';
export type AppLanguage = 'en' | 'hi' | 'mr' | 'bn';
export type WeatherType = 'Clear' | 'Rain' | 'Heatwave' | 'Storm' | 'Haze';

export interface IndiaLocation {
  id: string;
  name: string;
  city: string;
  category: 'Landmark' | 'Hotel' | 'Service';
  lat: number;
  lng: number;
  crowdLevel: CrowdLevel;
  occupancy?: number;
  description: string;
  waitingTime?: string;
  price?: number;
  rating?: number;
  image?: string;
  bestTimeVisited?: string;
}

export interface BroadcastAlert {
  id: string;
  type: 'Weather' | 'Security' | 'Event';
  title: string;
  message: string;
  severity: 'Info' | 'Warning' | 'Critical';
}

export interface CityWeather {
  temp: number;
  condition: WeatherType;
  humidity: number;
}

export interface ServiceLocation extends IndiaLocation {
  serviceType: 'Police' | 'Hospital' | 'Taxi';
  contact: string;
}

export interface RouteOption {
  label: string; // e.g., "Safest", "Fastest", "Scenic"
  path: string[];
  estimatedTime: string;
  safetyScore: number;
  reasoning: string;
}

export interface RouteSuggestion {
  options: RouteOption[];
}

export interface UserState {
  isLoggedIn: boolean;
  name: string | null;
  email?: string;
  location: { lat: number; lng: number } | null;
  selectedCity: string;
  theme: AppTheme;
  language: AppLanguage;
}
