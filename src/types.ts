export type PathogenType = 'Fungal' | 'Bacterial' | 'Viral' | 'Pest / Insect' | 'Nutrient Deficiency' | 'Healthy Crop';

export interface InfectionZone {
  label: string;
  ymin: number; // 0 to 100 percentage
  xmin: number;
  ymax: number;
  xmax: number;
}

export interface DiagnosisResult {
  cropName: string;
  diseaseName: string;
  scientificName: string;
  pathogenType: PathogenType;
  confidence: number; // 0.0 to 1.0
  severityPercentage: number;
  stage?: string;
  symptoms: string[];
  infectionZones: InfectionZone[];
  organicTreatment: string;
  chemicalTreatment: string;
  dosageGuide: string;
  optimalSprayWindow: string;
  soilNutrientAdvice: string;
  regionalRiskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  explainableReasoning: string;
  preventionTips: string[];
  summaryAudioScript?: string;
  timestamp?: string;
  imageUrl?: string;
}

export interface SampleLeaf {
  id: string;
  title: string;
  crop: string;
  disease: string;
  severity: string;
  image: string;
  description: string;
  sampleDiagnosis: DiagnosisResult;
}

export interface WeatherActionWindow {
  status: 'OPTIMAL' | 'RISKY' | 'RECOMMENDED' | 'POSTPONE';
  recommendation: string;
  windSpeedLimit?: string;
  waterSavingsEstimateLiters?: number;
}

export interface WeatherData {
  location: string;
  temperatureC: number;
  humidity: number;
  windSpeedKmH: number;
  rainProbabilityPercent: number;
  uvIndex: number;
  soilMoisturePercent: number;
  dewPointC: number;
  actionWindows: {
    sprayWindow: WeatherActionWindow;
    irrigationWindow: WeatherActionWindow;
    frostPestRisk: {
      fungalRisk: 'LOW' | 'MEDIUM' | 'HIGH';
      pestMigrationRisk: 'LOW' | 'MODERATE' | 'HIGH';
      frostRisk: 'LOW' | 'MEDIUM' | 'HIGH';
    };
  };
  forecast: Array<{
    day: string;
    tempMax: number;
    tempMin: number;
    condition: string;
    rainProb: number;
    icon: string;
  }>;
}

export interface GisFieldPlot {
  id: string;
  name: string;
  crop: string;
  sowingDate: string;
  areaHectares: number;
  ndviScore: number; // 0.1 to 0.9
  soilMoisturePercent: number;
  healthStatus: 'Excellent' | 'Moderate Stress' | 'High Disease Risk' | 'Needs Water';
  color: string;
  coordinates: { x: number; y: number }[];
}

export interface OutbreakAlert {
  id: string;
  disease: string;
  crop: string;
  location: string;
  severity: 'Low' | 'Moderate' | 'High' | 'Severe';
  distanceKm: number;
  reportedDate: string;
  verifiedCount: number;
  lat: number;
  lng: number;
  recommendation: string;
}

export interface CropCalendarTask {
  id: string;
  stage: 'Sowing' | 'Germination' | 'Vegetative Growth' | 'Flowering' | 'Yield Formation' | 'Harvest';
  title: string;
  recommendedDate: string;
  weatherAdjustedNote?: string;
  status: 'Completed' | 'Pending' | 'Postponed Due to Weather';
  priority: 'High' | 'Medium' | 'Low';
  category: 'Fertilizer' | 'Pesticide' | 'Irrigation' | 'Pruning' | 'Harvesting';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language?: string;
  audioScript?: string;
}

export interface SustainabilityMetric {
  waterSavedLiters: number;
  pesticideReducedKg: number;
  yieldProtectedTon: number;
  co2OffsetKg: number;
  estimatedRoiUsd: number;
}
