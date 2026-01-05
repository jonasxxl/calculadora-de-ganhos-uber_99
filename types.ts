
export interface TripAnalysis {
  pickupDistance: number;
  tripDistance: number;
  totalDistance: number;
  tripTime: number;
  fare: number;
  totalCost: number;
  netProfit: number;
  verdict: 'Boa' | 'Média' | 'Ruim';
  metricsVerdicts?: {
    km: 'Boa' | 'Média' | 'Ruim';
    hour: 'Boa' | 'Média' | 'Ruim';
    minute: 'Boa' | 'Média' | 'Ruim';
    rating: 'Boa' | 'Média' | 'Ruim';
  };
  reasoning: string;
  passengerRating: number;
  platform: 'Uber' | '99' | 'inDrive' | 'Desconhecido';
  origin?: string;
  destination?: string;
  profitZone?: {
    name: string;
    color: string;
  };
  id?: string;
}

export interface SavedTrip extends TripAnalysis {
  id: string;
  timestamp: string;
}

export interface GasStation {
  name: string;
  brand: string;
  price: number;
  distance: number;
  highlight?: string;
}

export interface MileageLogEntry {
  id: string;
  date: string;
  cost: number; // in BRL
  mileage: number; // in km
  distanceSinceLast: number; // in km
  station: {
    name: string;
    brand: 'Shell' | 'Chevron' | 'Union76' | 'Generic';
  };
  fuel: {
    amount: number; // in Liters
    pricePerLiter: number; // in BRL
  };
  efficiency?: {
    kmpl: number; // kilometers per liter
    costPerKm: number; // BRL per kilometer
  };
  notes?: string;
  weather: {
    tempC: number; // Celsius
    windKph: number; // Kilometers per hour
    durationMins: number;
    humidity: number;
  };
}

export interface ProfitZone {
  id: string;
  name: string;
  color: string;
}

export interface TrafficLightConfig {
  km: [number, number]; // [low, high]
  hour: [number, number];
  minute: [number, number];
  rating: [number, number];
  // Visual Settings
  cardPosition?: 'esquerda' | 'centro' | 'direita';
  theme?: 'claro' | 'escuro' | 'verde';
  fontSize?: number;
  opacity?: number;
  duration?: number;
  orientation?: 'horizontal' | 'vertical';
  closeOnTouch?: boolean;
  ignoreInactiveApps?: boolean;
  colorBlindMode?: boolean;
  activeApps?: string[];
}
