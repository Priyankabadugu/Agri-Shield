import React, { useState } from 'react';
import {
  Map,
  Layers,
  Eye,
  Maximize2,
  TrendingUp,
  Droplets,
  Zap,
  AlertTriangle,
  CheckCircle2,
  PlusCircle,
  Sparkles,
  Info,
} from 'lucide-react';
import { GisFieldPlot } from '../types';
import { INITIAL_GIS_FIELDS } from '../data/mockData';

export const SatelliteGisViewer: React.FC = () => {
  const [fields, setFields] = useState<GisFieldPlot[]>(INITIAL_GIS_FIELDS);
  const [selectedField, setSelectedField] = useState<GisFieldPlot>(INITIAL_GIS_FIELDS[0]);
  const [activeLayer, setActiveLayer] = useState<'ndvi' | 'moisture' | 'thermal' | 'drone'>('ndvi');
  const [showAddPlot, setShowAddPlot] = useState(false);

  const [newPlotName, setNewPlotName] = useState('');
  const [newPlotCrop, setNewPlotCrop] = useState('Wheat');
  const [newPlotArea, setNewPlotArea] = useState('5.0');

  const handleAddPlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlotName) return;

    const newPlot: GisFieldPlot = {
      id: `field-custom-${Date.now()}`,
      name: newPlotName,
      crop: newPlotCrop,
      sowingDate: new Date().toISOString().split('T')[0],
      areaHectares: parseFloat(newPlotArea) || 3.5,
      ndviScore: 0.78,
      soilMoisturePercent: 50,
      healthStatus: 'Excellent',
      color: '#22c55e',
      coordinates: [
        { x: 30, y: 30 },
        { x: 60, y: 30 },
        { x: 60, y: 60 },
        { x: 30, y: 60 },
      ],
    };

    setFields([newPlot, ...fields]);
    setSelectedField(newPlot);
    setShowAddPlot(false);
    setNewPlotName('');
  };

  return (
    <div className="space-y-6" id="satellite-gis-module">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-semibold">
              <Map className="w-3.5 h-3.5 text-indigo-400" />
              <span>Multispectral Earth Observation & GIS GIS Layer</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Satellite & Field Health GIS Analyzer
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl">
              Monitor field crop vigor, soil moisture index, thermal stress zones, and drone spectral imagery across your farm polygons.
            </p>
          </div>

          <button
            onClick={() => setShowAddPlot(true)}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shrink-0"
            id="add-plot-button"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Map New Farm Plot</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Grid: Interactive Canvas + Plot Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* GIS Canvas Viewer (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            {/* Layer Toggles Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-slate-200">Active Spectral Layer:</span>
              </div>

              <div className="flex space-x-1.5 overflow-x-auto">
                <button
                  onClick={() => setActiveLayer('ndvi')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeLayer === 'ndvi'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                  id="layer-ndvi"
                >
                  NDVI Crop Vigor
                </button>
                <button
                  onClick={() => setActiveLayer('moisture')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeLayer === 'moisture'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                  id="layer-moisture"
                >
                  Soil Moisture Saturation
                </button>
                <button
                  onClick={() => setActiveLayer('thermal')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeLayer === 'thermal'
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                  id="layer-thermal"
                >
                  Thermal Heat Stress
                </button>
                <button
                  onClick={() => setActiveLayer('drone')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeLayer === 'drone'
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                  id="layer-drone"
                >
                  High-Res Drone Spectral
                </button>
              </div>
            </div>

            {/* Simulated Interactive GIS Map Canvas */}
            <div className="relative w-full aspect-[16/9] bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner group">
              {/* Background Satellite Grid Texture */}
              <div
                className={`absolute inset-0 transition-opacity duration-700 ${
                  activeLayer === 'ndvi'
                    ? 'bg-[radial-gradient(#15803d_1px,transparent_1px)] [background-size:16px_16px] opacity-40'
                    : activeLayer === 'moisture'
                    ? 'bg-[radial-gradient(#1d4ed8_1px,transparent_1px)] [background-size:16px_16px] opacity-40'
                    : activeLayer === 'thermal'
                    ? 'bg-[radial-gradient(#b45309_1px,transparent_1px)] [background-size:16px_16px] opacity-40'
                    : 'bg-[radial-gradient(#0891b2_1px,transparent_1px)] [background-size:12px_12px] opacity-40'
                }`}
              ></div>

              {/* Simulated Farm Topography Background */}
              <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Field Polygons */}
                {fields.map((f) => {
                  const pointsString = f.coordinates.map((c) => `${c.x},${c.y}`).join(' ');
                  const isSelected = selectedField.id === f.id;

                  let fillColor = f.color;
                  if (activeLayer === 'moisture') fillColor = f.soilMoisturePercent > 60 ? '#2563eb' : '#38bdf8';
                  if (activeLayer === 'thermal') fillColor = f.ndviScore < 0.7 ? '#ea580c' : '#f59e0b';
                  if (activeLayer === 'drone') fillColor = '#0284c7';

                  return (
                    <g key={f.id} onClick={() => setSelectedField(f)} className="cursor-pointer group/poly">
                      <polygon
                        points={pointsString}
                        fill={fillColor}
                        fillOpacity={isSelected ? 0.65 : 0.4}
                        stroke={isSelected ? '#ffffff' : fillColor}
                        strokeWidth={isSelected ? '1.5' : '0.8'}
                        className="transition-all duration-300 hover:fill-opacity-80"
                      />
                      {/* Field Label Pin */}
                      <text
                        x={f.coordinates[0].x + 5}
                        y={f.coordinates[0].y + 12}
                        fontSize="3.2"
                        fontWeight="bold"
                        fill="#ffffff"
                        className="pointer-events-none drop-shadow-md"
                      >
                        {f.name.split(' ')[0]} ({f.ndviScore})
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Layer Legend Overlay */}
              <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-2.5 rounded-lg text-[10px] space-y-1 z-10 shadow-lg">
                <span className="font-bold text-slate-300 block uppercase tracking-wider">
                  {activeLayer.toUpperCase()} Index Legend
                </span>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded bg-emerald-500"></span>
                  <span className="text-slate-300">Healthy / High Vigor (&gt; 0.75)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded bg-yellow-500"></span>
                  <span className="text-slate-300">Moderate Stress (0.50 - 0.74)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded bg-rose-500"></span>
                  <span className="text-slate-300">Severe Disease Deficit (&lt; 0.50)</span>
                </div>
              </div>

              {/* Field Coordinate Tag */}
              <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 px-3 py-1 rounded-lg text-[11px] text-cyan-300 font-mono">
                Lat: 30.901°N | Lng: 75.857°E
              </div>
            </div>

            {/* Farm Plots Quick List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {fields.map((f) => {
                const isSelected = selectedField.id === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setSelectedField(f)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-800 border-indigo-500/80 shadow-md ring-1 ring-indigo-500/50'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                    id={`plot-item-${f.id}`}
                  >
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-slate-200">{f.name}</p>
                      <p className="text-[10px] text-slate-400">
                        {f.crop} • {f.areaHectares} Hectares
                      </p>
                    </div>

                    <div className="text-right">
                      <span
                        className={`text-xs font-black px-2 py-0.5 rounded ${
                          f.ndviScore >= 0.75
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : f.ndviScore >= 0.6
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        NDVI {f.ndviScore}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Field Plot Inspector (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-[10px] text-indigo-400 uppercase font-bold tracking-wider">Field Plot Telemetry</span>
                <h3 className="text-base font-bold text-white">{selectedField.name}</h3>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                  selectedField.healthStatus === 'Excellent'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                }`}
              >
                {selectedField.healthStatus}
              </span>
            </div>

            {/* Key Field Stats */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Acreage Area</span>
                <strong className="text-white font-bold text-sm">{selectedField.areaHectares} Ha</strong>
                <span className="text-slate-500 text-[10px] block">({Math.round(selectedField.areaHectares * 2.471)} Acres)</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Crop Variety</span>
                <strong className="text-emerald-400 font-bold text-sm truncate block">{selectedField.crop}</strong>
                <span className="text-slate-500 text-[10px] block">Sown: {selectedField.sowingDate}</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">NDVI Chlorophyll</span>
                <strong className="text-cyan-400 font-bold text-sm">{selectedField.ndviScore}</strong>
                <span className="text-slate-500 text-[10px] block">Peak Vigor: 0.90</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Soil Moisture</span>
                <strong className="text-blue-400 font-bold text-sm">{selectedField.soilMoisturePercent}%</strong>
                <span className="text-slate-500 text-[10px] block">Root Zone Depth</span>
              </div>
            </div>

            {/* AI Field Agronomic Recommendation */}
            <div className="bg-gradient-to-r from-indigo-950/60 to-slate-950 border border-indigo-500/30 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex items-center space-x-1.5 font-bold text-indigo-300">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>GIS Agronomy Recommendation:</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {selectedField.ndviScore < 0.7
                  ? 'Foliar stress detected in northern polygon. Schedule 5kg/ha Potassium Nitrate application to reinforce cellular strength.'
                  : 'Crop vigor index is optimal. Maintain current drip irrigation schedule.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Plot Modal */}
      {showAddPlot && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Map New Farm Plot Polygon</h3>

            <form onSubmit={handleAddPlot} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Plot Name / Sector</label>
                <input
                  type="text"
                  placeholder="e.g. West Riverine - Field B"
                  value={newPlotName}
                  onChange={(e) => setNewPlotName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Crop Type</label>
                <select
                  value={newPlotCrop}
                  onChange={(e) => setNewPlotCrop(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Wheat">Wheat</option>
                  <option value="Tomato">Tomato</option>
                  <option value="Maize">Maize / Corn</option>
                  <option value="Rice">Rice</option>
                  <option value="Cotton">Cotton</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Area (Hectares)</label>
                <input
                  type="number"
                  step="0.1"
                  value={newPlotArea}
                  onChange={(e) => setNewPlotArea(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddPlot(false)}
                  className="bg-slate-800 text-slate-300 hover:bg-slate-700 px-4 py-2 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold shadow-md"
                >
                  Save Field Plot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
