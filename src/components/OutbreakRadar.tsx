import React, { useState } from 'react';
import {
  Radio,
  BellRing,
  MapPin,
  ShieldAlert,
  Users,
  Send,
  CheckCircle2,
  AlertTriangle,
  Flame,
  PlusCircle,
} from 'lucide-react';
import { OutbreakAlert } from '../types';
import { INITIAL_OUTBREAK_ALERTS } from '../data/mockData';

export const OutbreakRadar: React.FC = () => {
  const [alerts, setAlerts] = useState<OutbreakAlert[]>(INITIAL_OUTBREAK_ALERTS);
  const [showReportForm, setShowReportForm] = useState(false);

  const [diseaseName, setDiseaseName] = useState('');
  const [cropType, setCropType] = useState('Tomato');
  const [severity, setSeverity] = useState<'Low' | 'Moderate' | 'High' | 'Severe'>('High');
  const [locationNote, setLocationNote] = useState('Sector 2, West Farm Belt');

  const handleVerify = (id: string) => {
    setAlerts(
      alerts.map((a) => (a.id === id ? { ...a, verifiedCount: a.verifiedCount + 1 } : a))
    );
  };

  const handleReportOutbreak = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diseaseName) return;

    const newAlert: OutbreakAlert = {
      id: `outbreak-${Date.now()}`,
      disease: diseaseName,
      crop: cropType,
      location: locationNote,
      severity,
      distanceKm: 3.5,
      reportedDate: new Date().toISOString().split('T')[0],
      verifiedCount: 1,
      lat: 30.91,
      lng: 75.86,
      recommendation: 'Community report logged. Nearby growers advised to inspect crops for early symptoms.',
    };

    setAlerts([newAlert, ...alerts]);
    setShowReportForm(false);
    setDiseaseName('');
  };

  return (
    <div className="space-y-6" id="outbreak-radar-module">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-semibold">
              <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>Community Early Warning System</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Regional Crop Disease Outbreak Radar
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl">
              Crowdsourced and satellite-verified pest & pathogen outbreak alerts within a 50 km radius. Warn your farming community to prevent epidemic crop losses.
            </p>
          </div>

          <button
            onClick={() => setShowReportForm(true)}
            className="flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shrink-0"
            id="report-outbreak-btn"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Report Outbreak in My Area</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Outbreak Heat Feed (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Flame className="w-5 h-5 text-amber-400" />
              <span>Active Regional Outbreak Hotspots ({alerts.length})</span>
            </h2>
            <span className="text-xs text-slate-400">Sorted by proximity to your field</span>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3 hover:border-slate-700 transition-all"
                id={`alert-card-${alert.id}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded border ${
                          alert.severity === 'Severe'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            : alert.severity === 'High'
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
                        }`}
                      >
                        {alert.severity} Severity Threat
                      </span>

                      <span className="text-xs text-cyan-400 font-bold flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{alert.distanceKm} km away</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white">{alert.disease}</h3>
                    <p className="text-xs text-slate-400">
                      Target Crop: <strong className="text-slate-200">{alert.crop}</strong> | Location:{' '}
                      <span className="text-slate-300">{alert.location}</span>
                    </p>
                  </div>

                  {/* Verification Counter */}
                  <button
                    onClick={() => handleVerify(alert.id)}
                    className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                    title="Confirm you have seen this disease in your area"
                    id={`verify-btn-${alert.id}`}
                  >
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Verified by {alert.verifiedCount} Farmers</span>
                  </button>
                </div>

                {/* Community Recommendation */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-1">
                  <span className="font-bold text-amber-300 block">Preventive Advisory:</span>
                  <p>{alert.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Outbreak Map Visualizer (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Radio className="w-5 h-5 text-amber-400" />
              <span>Outbreak Proximity Radar</span>
            </h3>

            {/* Radar Canvas Graphic */}
            <div className="relative aspect-square bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center">
              {/* Radar Rings */}
              <div className="absolute w-4/5 h-4/5 border border-amber-500/20 rounded-full"></div>
              <div className="absolute w-3/5 h-3/5 border border-amber-500/30 rounded-full"></div>
              <div className="absolute w-2/5 h-2/5 border border-amber-500/40 rounded-full"></div>

              {/* Center Farm Dot */}
              <div className="relative z-10 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-[0_0_10px_#10b981] animate-pulse"></div>

              {/* Hotspot Dots */}
              <div
                className="absolute top-1/4 left-1/4 w-3.5 h-3.5 bg-rose-500 rounded-full border border-white shadow-[0_0_8px_#ef4444] animate-ping"
                title="Potato Late Blight (8km)"
              ></div>
              <div
                className="absolute bottom-1/3 right-1/4 w-3.5 h-3.5 bg-amber-500 rounded-full border border-white shadow-[0_0_8px_#f59e0b]"
                title="Fall Armyworm (14km)"
              ></div>

              <span className="absolute top-2 left-2 text-[10px] text-slate-500">Center = Your Farm</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              When an outbreak is confirmed within 10km, AgriShield sends automated Push/SMS alerts to all registered growers in the cluster.
            </p>
          </div>
        </div>
      </div>

      {/* Report Outbreak Modal */}
      {showReportForm && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Log Outbreak Alert for Community</h3>

            <form onSubmit={handleReportOutbreak} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Disease / Pest Name</label>
                <input
                  type="text"
                  placeholder="e.g. Tomato Leaf Miner or Locust Swarm"
                  value={diseaseName}
                  onChange={(e) => setDiseaseName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Affected Crop</label>
                <input
                  type="text"
                  placeholder="e.g. Tomato, Corn, Wheat"
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Threat Severity</label>
                <select
                  value={severity}
                  onChange={(e: any) => setSeverity(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Low">Low - Isolated Lesions</option>
                  <option value="Moderate">Moderate - Spreading</option>
                  <option value="High">High - Rapid Expansion</option>
                  <option value="Severe">Severe - Field Epidemic</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Location Note</label>
                <input
                  type="text"
                  value={locationNote}
                  onChange={(e) => setLocationNote(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReportForm(false)}
                  className="bg-slate-800 text-slate-300 hover:bg-slate-700 px-4 py-2 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold px-4 py-2 rounded-lg shadow-md"
                >
                  Broadcast Outbreak Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
