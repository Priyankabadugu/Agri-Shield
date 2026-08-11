import { GisFieldPlot, OutbreakAlert, CropCalendarTask, SustainabilityMetric } from '../types';

export const INITIAL_GIS_FIELDS: GisFieldPlot[] = [
  {
    id: 'field-north-1',
    name: 'North Sector - Tomato Plot A',
    crop: 'Tomato (Heirloom)',
    sowingDate: '2026-05-15',
    areaHectares: 4.2,
    ndviScore: 0.62,
    soilMoisturePercent: 38,
    healthStatus: 'High Disease Risk',
    color: '#ef4444', // Red / Warning
    coordinates: [
      { x: 15, y: 20 },
      { x: 45, y: 15 },
      { x: 48, y: 45 },
      { x: 18, y: 50 },
    ],
  },
  {
    id: 'field-central-2',
    name: 'Central Basin - Maize Field 3',
    crop: 'Hybrid Corn / Maize',
    sowingDate: '2026-06-01',
    areaHectares: 8.5,
    ndviScore: 0.84,
    soilMoisturePercent: 52,
    healthStatus: 'Excellent',
    color: '#22c55e', // Green
    coordinates: [
      { x: 52, y: 20 },
      { x: 88, y: 25 },
      { x: 85, y: 58 },
      { x: 50, y: 55 },
    ],
  },
  {
    id: 'field-south-3',
    name: 'South Valley - Rice Paddy 2',
    crop: 'Basmati Paddy Rice',
    sowingDate: '2026-06-10',
    areaHectares: 6.1,
    ndviScore: 0.76,
    soilMoisturePercent: 68,
    healthStatus: 'Needs Water',
    color: '#3b82f6', // Blue / Moisture
    coordinates: [
      { x: 20, y: 58 },
      { x: 55, y: 62 },
      { x: 52, y: 92 },
      { x: 15, y: 88 },
    ],
  },
  {
    id: 'field-east-4',
    name: 'East Orchard - Grape Vineyard',
    crop: 'Grape (Red Globe)',
    sowingDate: '2025-03-20',
    areaHectares: 3.8,
    ndviScore: 0.71,
    soilMoisturePercent: 44,
    healthStatus: 'Moderate Stress',
    color: '#eab308', // Yellow
    coordinates: [
      { x: 60, y: 64 },
      { x: 92, y: 62 },
      { x: 90, y: 90 },
      { x: 58, y: 92 },
    ],
  },
];

export const INITIAL_OUTBREAK_ALERTS: OutbreakAlert[] = [
  {
    id: 'outbreak-1',
    disease: 'Potato Late Blight',
    crop: 'Potato',
    location: 'District 4, Sector North (8.2 km away)',
    severity: 'Severe',
    distanceKm: 8.2,
    reportedDate: '2026-08-10',
    verifiedCount: 14,
    lat: 30.901,
    lng: 75.857,
    recommendation: 'Apply protective copper fungicide immediately. High humidity is accelerating fungal spore movement southward.',
  },
  {
    id: 'outbreak-2',
    disease: 'Fall Armyworm Attack',
    crop: 'Maize / Corn',
    location: 'East Agro Zone (14.5 km away)',
    severity: 'High',
    distanceKm: 14.5,
    reportedDate: '2026-08-09',
    verifiedCount: 22,
    lat: 30.852,
    lng: 75.92,
    recommendation: 'Check maize whorls for frass and larval feeding holes. Install pheromone traps and use Emamectin benzoate if needed.',
  },
  {
    id: 'outbreak-3',
    disease: 'Wheat Yellow Rust',
    crop: 'Wheat',
    location: 'Riverine Belt (21.0 km away)',
    severity: 'Moderate',
    distanceKm: 21.0,
    reportedDate: '2026-08-07',
    verifiedCount: 9,
    lat: 30.98,
    lng: 75.79,
    recommendation: 'Monitor lower leaves for yellow stripe pustules. Spray Tebuconazole if dew points remain above 18°C.',
  },
];

export const INITIAL_CROP_CALENDAR: CropCalendarTask[] = [
  {
    id: 'task-1',
    stage: 'Flowering',
    title: 'Potassium & Micronutrient Foliar Spray',
    recommendedDate: '2026-08-11',
    weatherAdjustedNote: 'OPTIMAL WINDOW: Tomorrow 5:00 PM - Wind speed < 8 km/h.',
    status: 'Pending',
    priority: 'High',
    category: 'Fertilizer',
  },
  {
    id: 'task-2',
    stage: 'Vegetative Growth',
    title: 'Drip Irrigation Cycle (18mm)',
    recommendedDate: '2026-08-12',
    weatherAdjustedNote: 'POSTPONED 24 HOURS: Rain shower expected tomorrow afternoon (45% probability).',
    status: 'Postponed Due to Weather',
    priority: 'Medium',
    category: 'Irrigation',
  },
  {
    id: 'task-3',
    stage: 'Yield Formation',
    title: 'Preventive Bio-Fungicide (Neem Oil 5ml/L)',
    recommendedDate: '2026-08-14',
    weatherAdjustedNote: 'Scheduled for late evening to protect beneficial bees.',
    status: 'Pending',
    priority: 'High',
    category: 'Pesticide',
  },
  {
    id: 'task-4',
    stage: 'Germination',
    title: 'Soil Aeration & Weed Pruning in Plot A',
    recommendedDate: '2026-08-08',
    weatherAdjustedNote: 'Completed under optimal dry soil moisture conditions.',
    status: 'Completed',
    priority: 'Medium',
    category: 'Pruning',
  },
];

export const INITIAL_SUSTAINABILITY_METRICS: SustainabilityMetric = {
  waterSavedLiters: 124500, // Water conserved via smart microclimate schedule
  pesticideReducedKg: 84.5, // Kg chemical reduced by target precision spraying
  yieldProtectedTon: 18.2, // Tons of crop yield saved from disease
  co2OffsetKg: 320, // Carbon footprint reduced
  estimatedRoiUsd: 4850, // Dollar value saved for farmer
};

export const QUICK_CHAT_SUGGESTIONS = [
  'How do I treat Early Blight on tomatoes without harsh chemicals?',
  'What is the ideal wind speed limit for spraying pesticides safely?',
  'How can I conserve water for my maize crop during dry spells?',
  'What fertilizer ratio is best during the flowering stage?',
  'How do I setup pheromone traps for Fall Armyworm control?',
];
