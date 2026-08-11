import React, { useState } from 'react';
import {
  FileText,
  Printer,
  Share2,
  X,
  CheckCircle2,
  Copy,
  Download,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { DiagnosisResult } from '../types';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  diagnosis: DiagnosisResult | null;
  selectedLocation: string;
  selectedLanguage: string;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  isOpen,
  onClose,
  diagnosis,
  selectedLocation,
  selectedLanguage,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentDiag = diagnosis || {
    cropName: 'Tomato',
    diseaseName: 'Early Blight',
    scientificName: 'Alternaria solani',
    pathogenType: 'Fungal',
    confidence: 0.96,
    severityPercentage: 38,
    organicTreatment: 'Spray Bio-fungicide containing Bacillus subtilis or Neem extract (5ml/L).',
    chemicalTreatment: 'Apply Mancozeb 75% WP @ 2.5g/L or Chlorothalonil 75% WP @ 2.0g/L.',
    optimalSprayWindow: 'Today 4:30 PM - 7:00 PM (Wind < 8 km/h).',
    soilNutrientAdvice: 'Top-dress with Potassium Nitrate to enhance fungal resistance.',
    regionalRiskLevel: 'High',
    symptoms: ['Dark brown spots with concentric target-board rings', 'Yellow chlorotic halos'],
    explainableReasoning: 'Target-like concentric rings on leaf lamina.',
    preventionTips: ['Prune lower leaves', 'Ensure drip irrigation'],
  };

  const smsSummary = `[AgriShield Advisory] Crop: ${currentDiag.cropName} | Disease: ${currentDiag.diseaseName} (${currentDiag.severityPercentage}% Severity). Treatment: ${currentDiag.organicTreatment}. Spray Window: ${currentDiag.optimalSprayWindow}. Location: ${selectedLocation}.`;

  const handleCopySMS = () => {
    navigator.clipboard.writeText(smsSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Official Field Advisory Card</h3>
              <p className="text-xs text-slate-400">Printable & Offline Shareable Agronomic Document</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            id="close-advisory-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Advisory Body */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4 text-xs" id="printable-advisory-content">
          <div className="flex justify-between items-start pb-3 border-b border-slate-800">
            <div>
              <span className="text-emerald-400 font-bold text-sm block">AgriShield AI Agronomy Network</span>
              <p className="text-slate-400 text-[11px]">Report ID: ADVISORY-2026-810 | Location: {selectedLocation}</p>
            </div>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded text-[10px] font-bold">
              VERIFIED AI DIAGNOSIS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-slate-900 p-3 rounded-lg">
            <div>
              <span className="text-slate-400 text-[10px] block">Target Crop</span>
              <strong className="text-white text-sm font-bold">{currentDiag.cropName}</strong>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block">Diagnosed Disease</span>
              <strong className="text-amber-400 text-sm font-bold">{currentDiag.diseaseName}</strong>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block">Severity Level</span>
              <strong className="text-rose-400 font-bold">{currentDiag.severityPercentage}% Damage</strong>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block">Safest Spray Window</span>
              <strong className="text-cyan-300 font-bold">{currentDiag.optimalSprayWindow}</strong>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-emerald-400">Bio & Organic Protocol:</h4>
            <p className="text-slate-300 bg-slate-900 p-2.5 rounded border border-slate-800">{currentDiag.organicTreatment}</p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-cyan-400">Chemical & Dosage Protocol:</h4>
            <p className="text-slate-300 bg-slate-900 p-2.5 rounded border border-slate-800">{currentDiag.chemicalTreatment}</p>
          </div>
        </div>

        {/* SMS Text Fallback for Low Connectivity */}
        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-300 flex items-center space-x-1.5">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>SMS / USSD Offline Field Text Summary</span>
            </span>
            <button
              onClick={handleCopySMS}
              className="text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 text-[11px] font-semibold"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Text' : 'Copy SMS'}</span>
            </button>
          </div>
          <p className="text-slate-400 font-mono text-[11px] bg-slate-900 p-2 rounded border border-slate-800/80 break-words">
            {smsSummary}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
          <button
            onClick={onClose}
            className="bg-slate-800 text-slate-300 hover:bg-slate-700 px-4 py-2 rounded-xl text-xs font-semibold"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-md"
            id="print-card-btn"
          >
            <Printer className="w-4 h-4" />
            <span>Print Advisory Card</span>
          </button>
        </div>
      </div>
    </div>
  );
};
