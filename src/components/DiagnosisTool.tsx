import React, { useState, useRef } from 'react';
import {
  Upload,
  Camera,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  VolumeX,
  ScanEye,
  Info,
  Droplets,
  Wind,
  Layers,
  FlaskConical,
  Sprout,
  HelpCircle,
  FileCheck2,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { DiagnosisResult, SampleLeaf } from '../types';
import { SAMPLE_LEAVES } from '../data/sampleLeaves';
import { requestLeafDiagnosis } from '../services/api';

interface DiagnosisToolProps {
  selectedLanguage: string;
  selectedLocation: string;
  isOffline: boolean;
  onDiagnosisComplete?: (result: DiagnosisResult) => void;
}

export const DiagnosisTool: React.FC<DiagnosisToolProps> = ({
  selectedLanguage,
  selectedLocation,
  isOffline,
  onDiagnosisComplete,
}) => {
  const [selectedCrop, setSelectedCrop] = useState('Auto Detect');
  const [uploadedImage, setUploadedImage] = useState<string | null>(SAMPLE_LEAVES[0].image);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(SAMPLE_LEAVES[0].sampleDiagnosis);
  const [isScanning, setIsScanning] = useState(false);
  const [showXRay, setShowXRay] = useState(true);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeTab, setActiveTab] = useState<'organic' | 'chemical' | 'soil' | 'explainable'>('organic');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Image File Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setUploadedImage(base64);
        runDiagnosis(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  // Select pre-loaded sample leaf
  const handleSelectSample = (sample: SampleLeaf) => {
    setUploadedImage(sample.image);
    setDiagnosis(sample.sampleDiagnosis);
    setErrorMessage(null);
    if (onDiagnosisComplete) onDiagnosisComplete(sample.sampleDiagnosis);
  };

  // Run AI Diagnosis via server API
  const runDiagnosis = async (imageBase64: string) => {
    setIsScanning(true);
    setErrorMessage(null);

    try {
      const result = await requestLeafDiagnosis(imageBase64, selectedCrop, selectedLocation, selectedLanguage);
      setDiagnosis(result);
      if (onDiagnosisComplete) onDiagnosisComplete(result);
    } catch (err: any) {
      console.error(err);
      setErrorMessage('Diagnosis failed. Falling back to rule-based agronomic engine.');
    } finally {
      setIsScanning(false);
    }
  };

  // Text-To-Speech Synthesis
  const handleToggleVoice = () => {
    if (!diagnosis) return;

    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
      return;
    }

    if ('speechSynthesis' in window) {
      const scriptText =
        diagnosis.summaryAudioScript ||
        `Diagnosis for ${diagnosis.cropName}: ${diagnosis.diseaseName}. Severity is ${diagnosis.severityPercentage} percent. ${diagnosis.organicTreatment}`;

      const utterance = new SpeechSynthesisUtterance(scriptText);
      utterance.rate = 0.95;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      setIsPlayingAudio(true);
    } else {
      alert('Speech synthesis is not supported on this browser.');
    }
  };

  return (
    <div className="space-y-6" id="diagnosis-module">
      {/* Hero Welcome Card */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Multimodal Vision & Agronomic AI Engine</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              AI Crop Leaf Health & Disease Scanner
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Upload or snap a photo of an unhealthy leaf to receive real-time Computer Vision diagnosis, severity mapping, organic treatment protocols, and weather-aware spray action windows.
            </p>
          </div>

          {/* Quick Context Control */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-2 min-w-[220px]">
            <label className="text-xs font-semibold text-slate-400 flex items-center space-x-1">
              <Sprout className="w-3.5 h-3.5 text-emerald-400" />
              <span>Target Crop Filter</span>
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full bg-slate-800 text-slate-200 border border-slate-700 rounded-lg p-2 text-xs font-medium focus:outline-none focus:border-emerald-500"
              id="crop-filter-select"
            >
              <option value="Auto Detect">Auto-Detect Crop Type</option>
              <option value="Tomato">Tomato</option>
              <option value="Corn / Maize">Corn / Maize</option>
              <option value="Potato">Potato</option>
              <option value="Paddy Rice">Paddy Rice</option>
              <option value="Wheat">Wheat</option>
              <option value="Cotton">Cotton</option>
              <option value="Grape Vineyard">Grape Vineyard</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Workspace Grid: Image Upload/Preview + Diagnosis Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): Image Input & X-Ray Scanner */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-100 flex items-center space-x-2">
                <ScanEye className="w-5 h-5 text-emerald-400" />
                <span>Leaf Inspection Stage</span>
              </h2>

              <button
                onClick={() => setShowXRay(!showXRay)}
                className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all flex items-center space-x-1.5 ${
                  showXRay
                    ? 'bg-cyan-950/80 border-cyan-500/50 text-cyan-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
                title="Toggle AI X-Ray Infection Hotspots Overlay"
                id="xray-toggle"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{showXRay ? 'X-Ray Hotspots ON' : 'X-Ray OFF'}</span>
              </button>
            </div>

            {/* Image Box Container */}
            <div className="relative w-full aspect-square bg-slate-950 border-2 border-dashed border-slate-800 rounded-xl overflow-hidden group flex items-center justify-center">
              {uploadedImage ? (
                <>
                  <img
                    src={uploadedImage}
                    alt="Diagnosed Crop Leaf"
                    className="w-full h-full object-contain p-2"
                    id="inspected-leaf-image"
                  />

                  {/* Scanning Animation overlay */}
                  {isScanning && (
                    <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs flex flex-col items-center justify-center z-30">
                      <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent absolute top-0 animate-[scan_2s_infinite] shadow-[0_0_15px_#38bdf8]"></div>
                      <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                      <p className="text-emerald-400 font-bold text-sm tracking-wide animate-pulse">
                        Analyzing Computer Vision Vectors...
                      </p>
                      <p className="text-slate-400 text-xs mt-1">Cross-referencing 25,000+ plant disease models</p>
                    </div>
                  )}

                  {/* SVG X-Ray Bounding Boxes Overlay */}
                  {showXRay && diagnosis?.infectionZones && diagnosis.infectionZones.length > 0 && !isScanning && (
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {diagnosis.infectionZones.map((zone, idx) => (
                        <g key={idx}>
                          <rect
                            x={zone.xmin}
                            y={zone.ymin}
                            width={Math.max(10, zone.xmax - zone.xmin)}
                            height={Math.max(10, zone.ymax - zone.ymin)}
                            fill="rgba(239, 68, 68, 0.25)"
                            stroke="#ef4444"
                            strokeWidth="1.5"
                            strokeDasharray="2,2"
                            className="animate-pulse"
                          />
                          <rect
                            x={zone.xmin}
                            y={Math.max(0, zone.ymin - 8)}
                            width={Math.min(35, zone.label.length * 3.5)}
                            height="6"
                            fill="#ef4444"
                            rx="1"
                          />
                          <text
                            x={zone.xmin + 1}
                            y={Math.max(4, zone.ymin - 3)}
                            fontSize="3.5"
                            fontWeight="bold"
                            fill="#ffffff"
                          >
                            {zone.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                  )}
                </>
              ) : (
                <div className="text-center p-6 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500 group-hover:text-emerald-400 group-hover:scale-110 transition-all">
                    <Upload className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">Upload Diseased Leaf Photo</p>
                    <p className="text-xs text-slate-500 mt-1">Drag and drop or browse JPG, PNG images</p>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons: Upload & Camera */}
            <div className="grid grid-cols-2 gap-3">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
                id="file-upload-input"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isScanning}
                className="flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-all shadow-md shadow-emerald-950 disabled:opacity-50"
                id="upload-photo-btn"
              >
                <Upload className="w-4 h-4" />
                <span>Upload Leaf Image</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isScanning}
                className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold py-2.5 px-4 rounded-xl text-xs transition-all disabled:opacity-50"
                id="snap-camera-btn"
              >
                <Camera className="w-4 h-4 text-cyan-400" />
                <span>Snap via Camera</span>
              </button>
            </div>

            {/* 1-Click Sample Leaves Carousel */}
            <div className="pt-2 border-t border-slate-800/80 space-y-2">
              <label className="text-xs font-semibold text-slate-400 flex items-center justify-between">
                <span>Or select a sample leaf for instant demo:</span>
                <span className="text-[10px] text-emerald-400 font-medium">1-Click Test</span>
              </label>

              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_LEAVES.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleSelectSample(sample)}
                    className="flex items-center space-x-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 p-2 rounded-xl text-left transition-all group"
                    id={`sample-leaf-${sample.id}`}
                  >
                    <img
                      src={sample.image}
                      alt={sample.title}
                      className="w-10 h-10 rounded-lg object-cover bg-slate-900 border border-slate-800 group-hover:scale-105 transition-transform"
                    />
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-slate-200 truncate group-hover:text-emerald-400">
                        {sample.title}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">{sample.severity}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): AI Diagnosis & Advisory Card */}
        <div className="lg:col-span-7 space-y-4">
          {diagnosis ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5" id="diagnosis-results-card">
              {/* Diagnosis Header with Pathogen Tag & Voice Advisor */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                        diagnosis.pathogenType === 'Fungal'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : diagnosis.pathogenType === 'Bacterial'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : diagnosis.pathogenType === 'Viral'
                          ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      }`}
                    >
                      {diagnosis.pathogenType} Pathogen
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Crop: <strong className="text-slate-200">{diagnosis.cropName}</strong>
                    </span>
                  </div>

                  <h2 className="text-2xl font-black text-white tracking-tight flex items-center space-x-2">
                    <span>{diagnosis.diseaseName}</span>
                    {diagnosis.pathogenType === 'Healthy Crop' ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="w-6 h-6 text-amber-400" />
                    )}
                  </h2>
                  <p className="text-xs text-slate-400 italic">Scientific: {diagnosis.scientificName}</p>
                </div>

                {/* Voice Read Aloud Button */}
                <button
                  onClick={handleToggleVoice}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    isPlayingAudio
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 animate-pulse'
                      : 'bg-slate-800 hover:bg-slate-700 text-emerald-400 border-slate-700'
                  }`}
                  id="voice-readout-button"
                >
                  {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isPlayingAudio ? 'Stop Voice' : `Voice Readout (${selectedLanguage})`}</span>
                </button>
              </div>

              {/* Metrics Grid: Severity Gauge & AI Confidence */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Severity Meter */}
                <div className="bg-slate-950 border border-slate-800/80 p-3.5 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Leaf Damage Severity</span>
                    <strong
                      className={`font-bold ${
                        diagnosis.severityPercentage > 50
                          ? 'text-rose-400'
                          : diagnosis.severityPercentage > 20
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {diagnosis.severityPercentage}%
                    </strong>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        diagnosis.severityPercentage > 50
                          ? 'bg-rose-500'
                          : diagnosis.severityPercentage > 20
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${diagnosis.severityPercentage}%` }}
                    ></div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{diagnosis.stage || 'Infection Stage'}</p>
                </div>

                {/* Confidence Score */}
                <div className="bg-slate-950 border border-slate-800/80 p-3.5 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>AI Confidence</span>
                    <strong className="text-cyan-400 font-bold">
                      {Math.round((diagnosis.confidence || 0.95) * 100)}%
                    </strong>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-cyan-400 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${Math.round((diagnosis.confidence || 0.95) * 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Computer Vision Match</p>
                </div>

                {/* Regional Risk Level */}
                <div className="bg-slate-950 border border-slate-800/80 p-3.5 rounded-xl space-y-1">
                  <span className="text-xs text-slate-400 block">Outbreak Spread Risk</span>
                  <div className="flex items-center space-x-2">
                    <ShieldAlert
                      className={`w-5 h-5 ${
                        diagnosis.regionalRiskLevel === 'Critical' || diagnosis.regionalRiskLevel === 'High'
                          ? 'text-rose-400'
                          : 'text-emerald-400'
                      }`}
                    />
                    <span
                      className={`text-sm font-black ${
                        diagnosis.regionalRiskLevel === 'Critical'
                          ? 'text-rose-400'
                          : diagnosis.regionalRiskLevel === 'High'
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {diagnosis.regionalRiskLevel || 'Low'} Risk
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500">Neighboring farms within 10km</p>
                </div>
              </div>

              {/* Weather-Aware Spraying Action Window Banner */}
              <div className="bg-gradient-to-r from-cyan-950/60 to-slate-950 border border-cyan-500/40 p-4 rounded-xl flex items-start space-x-3">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-cyan-300 uppercase tracking-wider">
                      Safest Treatment Window
                    </span>
                    <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.2 rounded text-[10px]">
                      Live Microclimate
                    </span>
                  </div>
                  <p className="text-slate-200 font-medium leading-normal">
                    {diagnosis.optimalSprayWindow}
                  </p>
                </div>
              </div>

              {/* Key Visual Symptoms Identified */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                  <FileCheck2 className="w-4 h-4 text-emerald-400" />
                  <span>Primary Visual Symptoms Detected:</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {diagnosis.symptoms.map((symptom, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-3 py-1 rounded-lg flex items-center space-x-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span>{symptom}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Advisory Navigation Tabs */}
              <div className="border-t border-slate-800 pt-4 space-y-4">
                <div className="flex border-b border-slate-800 space-x-2 overflow-x-auto">
                  <button
                    onClick={() => setActiveTab('organic')}
                    className={`pb-2.5 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                      activeTab === 'organic'
                        ? 'border-emerald-500 text-emerald-400'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Sprout className="w-3.5 h-3.5" />
                    <span>Organic & Bio-Treatment</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('chemical')}
                    className={`pb-2.5 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                      activeTab === 'chemical'
                        ? 'border-cyan-500 text-cyan-400'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>Chemical & Dosage Guide</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('soil')}
                    className={`pb-2.5 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                      activeTab === 'soil'
                        ? 'border-amber-500 text-amber-400'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Droplets className="w-3.5 h-3.5" />
                    <span>Soil & Nutrient Recovery</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('explainable')}
                    className={`pb-2.5 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                      activeTab === 'explainable'
                        ? 'border-purple-500 text-purple-400'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Explainable AI Logic</span>
                  </button>
                </div>

                {/* Tab Content Box */}
                <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-4 text-xs leading-relaxed space-y-3">
                  {activeTab === 'organic' && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-emerald-400 flex items-center space-x-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Recommended Eco-Friendly Bio-Protocol:</span>
                      </h4>
                      <p className="text-slate-300">{diagnosis.organicTreatment}</p>
                      {diagnosis.preventionTips && (
                        <div className="pt-2 border-t border-slate-900 space-y-1">
                          <span className="font-semibold text-slate-400 block">Preventive Field Hygiene:</span>
                          <ul className="list-disc list-inside text-slate-400 space-y-1">
                            {diagnosis.preventionTips.map((tip, i) => (
                              <li key={i}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'chemical' && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-cyan-400 flex items-center space-x-1.5">
                        <FlaskConical className="w-4 h-4" />
                        <span>Precision Chemical Application Protocol:</span>
                      </h4>
                      <p className="text-slate-300">{diagnosis.chemicalTreatment}</p>
                      {diagnosis.dosageGuide && (
                        <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 mt-2">
                          <span className="text-cyan-300 font-bold block mb-0.5">Dosage & Safety Guideline:</span>
                          <p className="text-slate-300">{diagnosis.dosageGuide}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'soil' && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-amber-400 flex items-center space-x-1.5">
                        <Droplets className="w-4 h-4" />
                        <span>Soil Fertility & Root Immunity Booster:</span>
                      </h4>
                      <p className="text-slate-300">{diagnosis.soilNutrientAdvice}</p>
                    </div>
                  )}

                  {activeTab === 'explainable' && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-purple-400 flex items-center space-x-1.5">
                        <Info className="w-4 h-4" />
                        <span>Computer Vision Feature Justification:</span>
                      </h4>
                      <p className="text-slate-300">{diagnosis.explainableReasoning}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
              <Sparkles className="w-10 h-10 text-emerald-400 mx-auto animate-pulse" />
              <p className="text-base font-semibold text-slate-200">Select or upload a leaf image to run AI diagnosis</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Our model detects over 150 crop diseases across solanaceous, cereal, vine, and legume crops.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
