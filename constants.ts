import { CargoType, TripStatus } from './types';

export const LOCATIONS = [
  { name: 'Mombasa Port', country: 'Kenya' },
  { name: 'Nairobi ICD', country: 'Kenya' },
  { name: 'Kisumu', country: 'Kenya' },
  { name: 'Eldoret', country: 'Kenya' },
  { name: 'Malaba Border', country: 'Kenya/Uganda' },
  { name: 'Kampala', country: 'Uganda' },
  { name: 'Kigali', country: 'Rwanda' },
  { name: 'Juba', country: 'South Sudan' },
  { name: 'Dar es Salaam', country: 'Tanzania' },
  { name: 'Goma', country: 'DRC' }
];

export const CARGO_OPTIONS = Object.values(CargoType);

export const MOCK_SHIPMENTS = [
  {
    id: 'DK-89231',
    origin: 'Mombasa Port',
    destination: 'Kampala',
    status: TripStatus.IN_TRANSIT,
    driverName: 'John Kamau',
    driverPlate: 'KCD 123Z',
    progress: 65,
    lastUpdate: 'Passed Eldoret, traffic normal.'
  },
  {
    id: 'DK-99120',
    origin: 'Nairobi ICD',
    destination: 'Kigali',
    status: TripStatus.AT_BORDER,
    driverName: 'Samuel Ochieng',
    driverPlate: 'KDA 456X',
    progress: 45,
    lastUpdate: 'Clearing customs at Malaba.'
  },
  {
    id: 'DK-11204',
    origin: 'Mombasa Port',
    destination: 'Nairobi Ind. Area',
    status: TripStatus.DELIVERED,
    driverName: 'Peter Njoroge',
    driverPlate: 'KBA 789Y',
    progress: 100,
    lastUpdate: 'Offloaded successfully.'
  }
];