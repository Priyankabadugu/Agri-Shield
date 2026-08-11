import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { DiagnosisTool } from './components/DiagnosisTool';
import { WeatherActionWindow } from './components/WeatherActionWindow';
import { SatelliteGisViewer } from './components/SatelliteGisViewer';
import { OutbreakRadar } from './components/OutbreakRadar';
import { VoiceAgronomist } from './components/VoiceAgronomist';
import { CropCalendar } from './components/CropCalendar';
import { SustainabilityTracker } from './components/SustainabilityTracker';
import { ExportReportModal } from './components/ExportReportModal';
import { DiagnosisResult } from './types';
import { SAMPLE_LEAVES } from './data/sampleLeaves';
import { WifiOff, AlertTriangle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('diagnosis');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');
  const [selectedLocation, setSelectedLocation] = useState<string>('Punjab, India');
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [currentDiagnosis, setCurrentDiagnosis] = useState<DiagnosisResult | null>(
    SAMPLE_LEAVES[0].sampleDiagnosis
  );
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        isOffline={isOffline}
        setIsOffline={setIsOffline}
        outbreakCount={3}
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      {/* Offline Mode Alert Banner if active */}
      {isOffline && (
        <div className="bg-amber-950/90 border-b border-amber-600/60 px-4 py-2 text-center text-xs text-amber-300 font-semibold flex items-center justify-center space-x-2">
          <WifiOff className="w-4 h-4 text-amber-400" />
          <span>Offline Field Sync Mode Active — Operating via Cached Neural Models & Local Crop Databases.</span>
        </div>
      )}

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === 'diagnosis' && (
          <DiagnosisTool
            selectedLanguage={selectedLanguage}
            selectedLocation={selectedLocation}
            isOffline={isOffline}
            onDiagnosisComplete={(result) => setCurrentDiagnosis(result)}
          />
        )}

        {activeTab === 'weather' && <WeatherActionWindow location={selectedLocation} />}

        {activeTab === 'gis' && <SatelliteGisViewer />}

        {activeTab === 'outbreak' && <OutbreakRadar />}

        {activeTab === 'chatbot' && (
          <VoiceAgronomist selectedLanguage={selectedLanguage} selectedLocation={selectedLocation} />
        )}

        {activeTab === 'calendar' && <CropCalendar />}

        {activeTab === 'sustainability' && <SustainabilityTracker />}
      </main>

      {/* Export Printable Advisory Modal */}
      <ExportReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        diagnosis={currentDiagnosis}
        selectedLocation={selectedLocation}
        selectedLanguage={selectedLanguage}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 space-y-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-400 font-medium">
            🌾 AgriShield AI — Next-Generation Agritech & Food Security Shield
          </p>
          <div className="flex items-center space-x-4 text-[11px] text-slate-500">
            <span>Gemini Vision 3.6</span>
            <span>•</span>
            <span>Satellite GIS Telemetry</span>
            <span>•</span>
            <span>Multilingual Voice Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
