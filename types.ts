export enum CargoType {
  CONTAINER_20FT = '20ft Container',
  CONTAINER_40FT = '40ft Container',
  LOOSE_CARGO = 'Loose Cargo',
  HEAVY_MACHINERY = 'Heavy Machinery',
  PERISHABLE = 'Perishable Goods'
}

export enum TripStatus {
  PENDING = 'Pending',
  ACCEPTED = 'Accepted',
  IN_TRANSIT = 'In Transit',
  AT_BORDER = 'At Border',
  DELIVERED = 'Delivered'
}

export interface Location {
  name: string;
  country: string;
}

export interface QuoteRequest {
  origin: string;
  destination: string;
  cargoType: CargoType;
  weight: number; // in tonnes
}

export interface TransportOption {
  id: string;
  provider: string;
  vehicleType: string;
  price: number;
  currency: string;
  estimatedDays: number;
  rating: number;
}

export interface AIQuoteResponse {
  options: TransportOption[];
  distanceKm: number;
  routeAdvice: string;
  riskFactors: string[];
}

export interface Shipment {
  id: string;
  origin: string;
  destination: string;
  status: TripStatus;
  driverName?: string;
  driverPlate?: string;
  progress: number; // 0-100
  lastUpdate: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}