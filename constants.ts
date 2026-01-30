
import { IndiaLocation, ServiceLocation, CityWeather, BroadcastAlert } from './types';

export const CITIES = ['Udaipur', 'Jaipur', 'Delhi', 'Varanasi', 'Mumbai'];

export const INDIA_LOCATIONS: IndiaLocation[] = [
  // UDAIPUR
  {
    id: 'u1', name: 'City Palace', city: 'Udaipur', category: 'Landmark',
    lat: 24.5764, lng: 73.6835, crowdLevel: 'High', waitingTime: '45 mins',
    description: 'A flamboyant palace complex with panoramic views.',
    image: 'https://images.unsplash.com/photo-1622320720494-d4217f739c3e?w=600',
    bestTimeVisited: '9:30 AM - 11:00 AM'
  },
  {
    id: 'u2', name: 'Taj Lake Palace', city: 'Udaipur', category: 'Hotel',
    lat: 24.5755, lng: 73.6805, crowdLevel: 'Low', occupancy: 92, price: 55000, rating: 4.9,
    description: 'An iconic floating palace on Lake Pichola.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600',
    bestTimeVisited: 'Sunset hours'
  },
  // JAIPUR
  {
    id: 'j1', name: 'Hawa Mahal', city: 'Jaipur', category: 'Landmark',
    lat: 26.9239, lng: 75.8267, crowdLevel: 'High', waitingTime: '20 mins',
    description: 'Palace of Winds, a high screen wall for royal ladies.',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600',
    bestTimeVisited: '8:00 AM - 9:30 AM'
  },
  {
    id: 'j2', name: 'Rambagh Palace', city: 'Jaipur', category: 'Hotel',
    lat: 26.8981, lng: 75.8105, crowdLevel: 'Moderate', occupancy: 78, price: 48000, rating: 4.8,
    description: 'Jewel of Jaipur, former residence of the Maharaja.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600',
    bestTimeVisited: 'All day'
  },
  // VARANASI
  {
    id: 'v1', name: 'Dashashwamedh Ghat', city: 'Varanasi', category: 'Landmark',
    lat: 25.3077, lng: 83.0102, crowdLevel: 'High', waitingTime: '60 mins',
    description: 'Main ghat on the Ganga, famous for evening Aarti.',
    image: 'https://images.unsplash.com/photo-1561359313-0639aad49ca6?w=600',
    bestTimeVisited: '5:00 AM - 6:30 AM'
  },
  // DELHI
  {
    id: 'd1', name: 'Qutub Minar', city: 'Delhi', category: 'Landmark',
    lat: 28.5244, lng: 77.1855, crowdLevel: 'Moderate', waitingTime: '15 mins',
    description: 'UNESCO World Heritage site, world tallest brick minaret.',
    image: 'https://images.unsplash.com/photo-1587474260584-14e014212402?w=600',
    bestTimeVisited: '4:00 PM - 6:00 PM'
  },
  // MUMBAI
  {
    id: 'm1', name: 'Gateway of India', city: 'Mumbai', category: 'Landmark',
    lat: 18.9220, lng: 72.8347, crowdLevel: 'High', waitingTime: '0 mins',
    description: 'The iconic arch built to commemorate the visit of King George V.',
    image: 'https://images.unsplash.com/photo-1570160897040-30430ef22112?w=600',
    bestTimeVisited: 'Sunrise'
  }
];

export const CITY_WEATHER: Record<string, CityWeather> = {
  'Udaipur': { temp: 28, condition: 'Clear', humidity: 45 },
  'Jaipur': { temp: 42, condition: 'Heatwave', humidity: 20 },
  'Delhi': { temp: 34, condition: 'Haze', humidity: 60 },
  'Varanasi': { temp: 30, condition: 'Clear', humidity: 55 },
  'Mumbai': { temp: 27, condition: 'Rain', humidity: 85 }
};

export const GLOBAL_ALERTS: BroadcastAlert[] = [
  {
    id: 'a1',
    type: 'Weather',
    severity: 'Warning',
    title: 'Extreme Heatwave',
    message: 'Jaipur authorities advise staying indoors between 12 PM and 4 PM.'
  },
  {
    id: 'a2',
    type: 'Event',
    severity: 'Info',
    title: 'Ganga Aarti Protocol',
    message: 'Increased security at Dashashwamedh Ghat for the evening ceremony.'
  }
];

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  {
    id: 'ps1', name: 'National Emergency Helpline', city: 'India', category: 'Service',
    serviceType: 'Police', lat: 28.6139, lng: 77.2090, crowdLevel: 'Low',
    description: 'Centralized Indian Police Support.', contact: '112'
  }
];
