import { SampleLeaf } from '../types';

// Helper to generate realistic Leaf SVG data URLs with distinct disease symptoms
function createSampleLeafSvg(bgGradient: [string, string], spots: Array<{ cx: number; cy: number; r: number; fill: string; stroke?: string }>, label: string): string {
  const spotsSvg = spots
    .map(
      (s) => `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="${s.fill}" ${s.stroke ? `stroke="${s.stroke}" stroke-width="2"` : ''} opacity="0.85" />`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
    <defs>
      <linearGradient id="leafBg-${label.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgGradient[0]}"/>
        <stop offset="100%" stop-color="${bgGradient[1]}"/>
      </linearGradient>
      <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="2" dy="4" stdDeviation="4" flood-opacity="0.3"/>
      </filter>
    </defs>
    <!-- Dark Studio Canvas Background -->
    <rect width="400" height="400" fill="#0f172a" rx="16"/>
    <g transform="translate(20, 20)">
      <!-- Main Leaf Shape -->
      <path d="M 180 30 C 290 60 330 220 230 330 C 130 330 50 250 80 140 C 100 80 140 40 180 30 Z" 
            fill="url(#leafBg-${label.replace(/\s+/g, '')})" filter="url(#shadow)" stroke="#1e293b" stroke-width="2"/>
      
      <!-- Leaf Stem -->
      <path d="M 180 30 Q 180 190 230 330" fill="none" stroke="#a3e635" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
      <!-- Veins -->
      <path d="M 175 100 Q 230 110 260 120 M 175 160 Q 240 170 270 190 M 178 220 Q 230 240 250 260" fill="none" stroke="#bef264" stroke-width="2" opacity="0.4"/>
      <path d="M 165 110 Q 110 120 90 140 M 170 170 Q 120 190 95 220 M 175 230 Q 140 260 120 290" fill="none" stroke="#bef264" stroke-width="2" opacity="0.4"/>
      
      <!-- Disease Infection Spots -->
      ${spotsSvg}
      
      <!-- Grid & Scanning lines -->
      <line x1="20" y1="20" x2="340" y2="20" stroke="#38bdf8" stroke-width="1" opacity="0.2" stroke-dasharray="4,4"/>
      <line x1="20" y1="340" x2="340" y2="340" stroke="#38bdf8" stroke-width="1" opacity="0.2" stroke-dasharray="4,4"/>
    </g>
    <!-- Label Banner -->
    <rect x="16" y="350" width="368" height="34" rx="8" fill="#1e293b" opacity="0.9"/>
    <text x="200" y="372" font-family="sans-serif" font-size="14" font-weight="bold" fill="#38bdf8" text-anchor="middle">${label}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_LEAVES: SampleLeaf[] = [
  {
    id: 'sample-1',
    title: 'Tomato Early Blight',
    crop: 'Tomato (Solanum lycopersicum)',
    disease: 'Early Blight (Alternaria solani)',
    severity: '38% Leaf Area Impacted',
    image: createSampleLeafSvg(
      ['#15803d', '#166534'],
      [
        { cx: 160, cy: 120, r: 24, fill: '#78350f', stroke: '#f59e0b' },
        { cx: 220, cy: 190, r: 32, fill: '#451a03', stroke: '#eab308' },
        { cx: 120, cy: 220, r: 18, fill: '#78350f', stroke: '#f59e0b' },
        { cx: 200, cy: 260, r: 28, fill: '#451a03', stroke: '#fbbf24' },
      ],
      'Tomato Leaf - Early Blight Lesions'
    ),
    description: 'Concentric ring dark brown spots with chlorotic yellow halos. Common in warm, moist weather.',
    sampleDiagnosis: {
      cropName: 'Tomato',
      diseaseName: 'Early Blight',
      scientificName: 'Alternaria solani',
      pathogenType: 'Fungal',
      confidence: 0.96,
      severityPercentage: 38,
      stage: 'Moderate Stage Infection',
      symptoms: [
        'Dark brown spots with concentric target-board rings',
        'Yellow chlorotic halos surrounding lesions',
        'Premature senescence of lower canopy leaves',
      ],
      infectionZones: [
        { label: 'Primary Target Lesion', ymin: 25, xmin: 35, ymax: 48, xmax: 60 },
        { label: 'Secondary Spore Hotspot', ymin: 52, xmin: 22, ymax: 72, xmax: 55 },
      ],
      organicTreatment: 'Spray bio-fungicide containing Bacillus subtilis or Trichoderma viride. Apply neem oil 5ml/L weekly.',
      chemicalTreatment: 'Apply Mancozeb 75% WP @ 2.5g/L or Chlorothalonil 75% WP @ 2.0g/L.',
      dosageGuide: '2.5 grams per liter of water. Ensure uniform coverage on underside of leaves.',
      optimalSprayWindow: 'OPTIMAL: Today 4:30 PM - 7:00 PM. Humidity is dropping and wind speed is under 8 km/h.',
      soilNutrientAdvice: 'Slight Nitrogen deficiency detected. Top-dress with Potassium Nitrate to enhance fungal resistance.',
      regionalRiskLevel: 'High',
      explainableReasoning: 'AI computer vision detected distinct target-like concentric rings with surrounding yellow halos on the lamina, characteristic of Alternaria solani fungal spores.',
      preventionTips: [
        'Prune lower leaves touching soil to stop spore splash',
        'Ensure drip irrigation rather than overhead sprinklers',
        'Rotate crops with non-solanaceous species next season',
      ],
      summaryAudioScript: 'Your tomato leaf shows Moderate Early Blight caused by Alternaria fungal spores. We recommend spraying bio-fungicide today between 4:30 PM and 7:00 PM before humidity rises tomorrow morning.',
    },
  },
  {
    id: 'sample-2',
    title: 'Corn Common Rust',
    crop: 'Maize / Corn (Zea mays)',
    disease: 'Common Rust (Puccinia sorghi)',
    severity: '22% Leaf Surface Affected',
    image: createSampleLeafSvg(
      ['#65a30d', '#3f6212'],
      [
        { cx: 140, cy: 110, r: 12, fill: '#b45309', stroke: '#f97316' },
        { cx: 180, cy: 150, r: 14, fill: '#9a3412', stroke: '#f97316' },
        { cx: 210, cy: 200, r: 16, fill: '#7c2d12', stroke: '#fb923c' },
        { cx: 150, cy: 240, r: 10, fill: '#9a3412', stroke: '#f97316' },
        { cx: 240, cy: 270, r: 12, fill: '#b45309', stroke: '#fb923c' },
      ],
      'Maize Leaf - Rust Pustules'
    ),
    description: 'Elongated reddish-brown powdery pustules scattered across both leaf surfaces.',
    sampleDiagnosis: {
      cropName: 'Corn / Maize',
      diseaseName: 'Common Rust',
      scientificName: 'Puccinia sorghi',
      pathogenType: 'Fungal',
      confidence: 0.94,
      severityPercentage: 22,
      stage: 'Early Active Stage',
      symptoms: [
        'Cinnamon-brown oval pustules bursting through leaf epidermis',
        'Powdery rust spore dust rubs off on fingers',
        'Yellowish streaks along parallel veins',
      ],
      infectionZones: [
        { label: 'Rust Pustule Band A', ymin: 20, xmin: 30, ymax: 42, xmax: 55 },
        { label: 'Rust Pustule Band B', ymin: 48, xmin: 40, ymax: 70, xmax: 68 },
      ],
      organicTreatment: 'Dust with fine sulfur formulation or spray compost tea rich in beneficial microbes.',
      chemicalTreatment: 'Apply Azoxystrobin + Difenoconazole @ 1 ml/L or Propiconazole 25% EC @ 1 ml/L.',
      dosageGuide: '1.0 ml per liter of water. Spray at first sign of tasseling.',
      optimalSprayWindow: 'OPTIMAL: Early morning tomorrow (6:00 AM - 8:30 AM) before surface dew evaporates.',
      soilNutrientAdvice: 'Maintain optimal Potassium levels (K2O) to strengthen cell walls against fungal hyphae penetration.',
      regionalRiskLevel: 'Medium',
      explainableReasoning: 'CNN pattern matching identified high-density golden-brown erumpent pustules aligned parallel to leaf midrib.',
      preventionTips: [
        'Plant resistant maize hybrids certified for rust tolerance',
        'Avoid excessive nitrogen fertilization late in vegetative stage',
      ],
      summaryAudioScript: 'Corn common rust detected at 22% severity. Apply propiconazole early tomorrow morning to preserve ear fill stage yield.',
    },
  },
  {
    id: 'sample-3',
    title: 'Potato Late Blight',
    crop: 'Potato (Solanum tuberosum)',
    disease: 'Late Blight (Phytophthora infestans)',
    severity: '62% Critical Damage',
    image: createSampleLeafSvg(
      ['#047857', '#064e3b'],
      [
        { cx: 170, cy: 130, r: 35, fill: '#18181b', stroke: '#22c55e' },
        { cx: 230, cy: 220, r: 42, fill: '#09090b', stroke: '#10b981' },
        { cx: 130, cy: 240, r: 25, fill: '#18181b', stroke: '#a855f7' },
      ],
      'Potato Leaf - Late Blight Necrosis'
    ),
    description: 'Water-soaked dark lesion with pale green borders and white downy mildew growth on underside.',
    sampleDiagnosis: {
      cropName: 'Potato',
      diseaseName: 'Late Blight',
      scientificName: 'Phytophthora infestans',
      pathogenType: 'Fungal',
      confidence: 0.98,
      severityPercentage: 62,
      stage: 'Severe Outbreak Stage',
      symptoms: [
        'Large water-soaked dark brown to black necrotic blotches',
        'White cottony sporangia fuzz visible on damp leaf underside',
        'Rapid rotting and foul odor under humid field conditions',
      ],
      infectionZones: [
        { label: 'Severe Necrosis Zone', ymin: 22, xmin: 30, ymax: 65, xmax: 75 },
        { label: 'Active Mildew Border', ymin: 60, xmin: 20, ymax: 80, xmax: 55 },
      ],
      organicTreatment: 'Bordeaux mixture (Copper sulfate + hydrated lime) 1% spray. Remove infected haulms immediately.',
      chemicalTreatment: 'Apply Cymoxanil + Mancozeb @ 3g/L or Metalaxyl-M @ 2.5g/L.',
      dosageGuide: '3.0 g/L spray. Repeat spray after 5-7 days if rain continues.',
      optimalSprayWindow: 'CRITICAL ACTION NEEDED: Spray within 12 hours. Do not delay due to high humidity forecast.',
      soilNutrientAdvice: 'Ensure field drainage channels are clear to prevent waterlogging around tuber hillings.',
      regionalRiskLevel: 'Critical',
      explainableReasoning: 'Deep learning model detected irregular water-soaked dark blights expanding from leaf tip with characteristic pale halo, indicative of Phytophthora infestans.',
      preventionTips: [
        'Burn or deeply bury infected plant debris',
        'Destroy volunteer potato plants nearby',
        'Alert neighboring potato growers immediately via AgriShield outbreak radar',
      ],
      summaryAudioScript: 'CRITICAL WARNING: Potato Late Blight detected at 62% severity. Immediate systemic fungicide application required to prevent tuber infection and field loss.',
    },
  },
  {
    id: 'sample-4',
    title: 'Healthy Paddy Rice Leaf',
    crop: 'Rice (Oryza sativa)',
    disease: 'Healthy Crop (No Disease)',
    severity: '0% (Fully Healthy)',
    image: createSampleLeafSvg(
      ['#16a34a', '#15803d'],
      [],
      'Paddy Rice - Healthy Deep Green Blade'
    ),
    description: 'Vibrant green blade with smooth margins and clean veins. No pathogen spots or pest bites.',
    sampleDiagnosis: {
      cropName: 'Paddy Rice',
      diseaseName: 'Healthy Leaf (No Pathogen Detected)',
      scientificName: 'Oryza sativa (Optimal Vigor)',
      pathogenType: 'Healthy Crop',
      confidence: 0.99,
      severityPercentage: 0,
      stage: 'Healthy Vegetative Phase',
      symptoms: [
        'Uniform emerald green chlorophyll saturation',
        'Intact leaf margin and tip with zero necrotic spots',
        'Optimal stomatal turgor pressure',
      ],
      infectionZones: [],
      organicTreatment: 'Maintain standard bio-fertilizer regimen (Azospirillum & PSB bio-inoculants).',
      chemicalTreatment: 'No chemical pesticide needed. Protect beneficial predatory spiders and beetles.',
      dosageGuide: 'Zero pesticide required.',
      optimalSprayWindow: 'NOT APPLICABLE: Crop is healthy. Proceed with scheduled irrigation.',
      soilNutrientAdvice: 'Apply recommended split dose of Urea (40 kg/ha) at panicle initiation stage.',
      regionalRiskLevel: 'Low',
      explainableReasoning: 'Vision model confirms 100% healthy tissue texture, high greenness index (NDVI proxy = 0.88), and complete absence of fungal lesions or insect chewing.',
      preventionTips: [
        'Maintain 2-5 cm standing water during tillering stage',
        'Monitor weekly for stem borer moths using pheromone traps',
      ],
      summaryAudioScript: 'Your paddy rice leaf is 100% healthy! Continue standard water management and nitrogen top-dressing as scheduled in your crop calendar.',
    },
  },
];
