import React, { useEffect, useState } from 'react';
import {
  CloudSun,
  Wind,
  Droplets,
  Thermometer,
  ShieldCheck,
  ShieldAlert,
  Sun,
  CloudRain,
  CloudLightning,
  AlertCircle,
  RefreshCw,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';
import { WeatherData } from '../types';
import { fetchWeatherData } from '../services/api';

interface WeatherActionWindowProps {
  location: string;
}

export const WeatherActionWindow: React.FC<WeatherActionWindowProps> = ({ location }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadWeather = async () => {
    setLoading(true);
    const data = await fetchWeatherData(location);
    setWeather(data);
    setLoading(false);
  };

  useEffect(() => {
    loadWeather();
  }, [location]);

  if (loading || !weather) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
        <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
        <p className="text-sm font-semibold text-slate-200">Connecting to Agricultural Microclimate Stations...</p>
      </div>
    );
  }

  const { sprayWindow, irrigationWindow, frostPestRisk } = weather.actionWindows;

  return (
    <div className="space-y-6" id="weather-action-module">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-3 py-1 rounded-full text-xs font-semibold">
              <CloudSun className="w-3.5 h-3.5 text-cyan-400" />
              <span>Agri-Weather & Spraying Safety Matrix</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Microclimate Action Windows
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl">
              Live weather telemetry calculated specifically for chemical spraying safety, evaporation prevention, and fungal spore risk prediction for <strong className="text-cyan-300">{location}</strong>.
            </p>
          </div>

          <button
            onClick={loadWeather}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold px-4 py-2 rounded-xl text-xs transition-all shrink-0"
            id="refresh-weather-btn"
          >
            <RefreshCw className="w-4 h-4 text-cyan-400" />
            <span>Update Telemetry</span>
          </button>
        </div>
      </div>

      {/* Live Sensors Metric Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Temp */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-1">
          <Thermometer className="w-5 h-5 text-rose-400 mx-auto" />
          <span className="text-xs text-slate-400 block font-medium">Temperature</span>
          <span className="text-2xl font-black text-white">{weather.temperatureC}°C</span>
          <span className="text-[10px] text-slate-500 block">Dew Point: {weather.dewPointC}°C</span>
        </div>

        {/* Humidity */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-1">
          <Droplets className="w-5 h-5 text-cyan-400 mx-auto" />
          <span className="text-xs text-slate-400 block font-medium">Relative Humidity</span>
          <span className="text-2xl font-black text-white">{weather.humidity}%</span>
          <span className="text-[10px] text-emerald-400 block">High Leaf Wetness</span>
        </div>

        {/* Wind Speed */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-1">
          <Wind className="w-5 h-5 text-emerald-400 mx-auto" />
          <span className="text-xs text-slate-400 block font-medium">Wind Speed</span>
          <span className="text-2xl font-black text-white">{weather.windSpeedKmH} <span className="text-xs font-normal">km/h</span></span>
          <span className="text-[10px] text-slate-400 block">Safe limit: &lt;12 km/h</span>
        </div>

        {/* Rain Probability */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-1">
          <CloudRain className="w-5 h-5 text-blue-400 mx-auto" />
          <span className="text-xs text-slate-400 block font-medium">Rain Chance</span>
          <span className="text-2xl font-black text-white">{weather.rainProbabilityPercent}%</span>
          <span className="text-[10px] text-slate-400 block">Next 24 Hours</span>
        </div>

        {/* Soil Moisture */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-1">
          <Droplets className="w-5 h-5 text-amber-400 mx-auto" />
          <span className="text-xs text-slate-400 block font-medium">Soil Moisture</span>
          <span className="text-2xl font-black text-white">{weather.soilMoisturePercent}%</span>
          <span className="text-[10px] text-slate-400 block">Root Zone Depth</span>
        </div>

        {/* UV Index */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-1">
          <Sun className="w-5 h-5 text-yellow-400 mx-auto" />
          <span className="text-xs text-slate-400 block font-medium">UV Index</span>
          <span className="text-2xl font-black text-white">{weather.uvIndex}</span>
          <span className="text-[10px] text-slate-400 block">Moderate Radiation</span>
        </div>
      </div>

      {/* Agricultural Action Window Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Pesticide / Fungicide Spraying Safety Window */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Wind className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Chemical Spray Safety Window</h3>
                <p className="text-xs text-slate-400">Drift & Washout Protection Analysis</p>
              </div>
            </div>

            <span
              className={`text-xs font-black px-3 py-1 rounded-full border ${
                sprayWindow.status === 'OPTIMAL'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
              }`}
            >
              {sprayWindow.status === 'OPTIMAL' ? 'OPTIMAL WINDOW' : 'RISKY / DO NOT SPRAY'}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800/80">
            {sprayWindow.recommendation}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Wind Drift Hazard</span>
              <strong className="text-emerald-400 font-bold">
                {weather.windSpeedKmH} km/h (Safe &lt; 12)
              </strong>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Rain Washout Hazard</span>
              <strong className="text-cyan-400 font-bold">
                {weather.rainProbabilityPercent}% (Safe &lt; 30%)
              </strong>
            </div>
          </div>
        </div>

        {/* 2. Smart Irrigation & Water Saver Window */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Smart Irrigation Advisor</h3>
                <p className="text-xs text-slate-400">Water Conservation Engine</p>
              </div>
            </div>

            <span
              className={`text-xs font-black px-3 py-1 rounded-full border ${
                irrigationWindow.status === 'RECOMMENDED'
                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}
            >
              {irrigationWindow.status}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800/80">
            {irrigationWindow.recommendation}
          </p>

          <div className="bg-gradient-to-r from-blue-950/60 to-slate-950 p-3 rounded-xl border border-blue-500/30 flex items-center justify-between text-xs">
            <span className="text-slate-300">Estimated Water Savings:</span>
            <strong className="text-blue-400 font-black text-sm">
              +{irrigationWindow.waterSavingsEstimateLiters?.toLocaleString()} Liters / Ha
            </strong>
          </div>
        </div>
      </div>

      {/* Disease Conduciveness Risk Matrix */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          <span>Microclimate Disease Conduciveness Index</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          {/* Fungal */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-300">Fungal Spore Risk</span>
              <span
                className={`font-black px-2 py-0.5 rounded text-[10px] ${
                  frostPestRisk.fungalRisk === 'HIGH'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {frostPestRisk.fungalRisk}
              </span>
            </div>
            <p className="text-slate-400 text-[11px]">
              High humidity ({weather.humidity}%) + warm temps ({weather.temperatureC}°C) create prime germination environment for spores.
            </p>
          </div>

          {/* Pest Migration */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-300">Pest Migration Threat</span>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 font-black px-2 py-0.5 rounded text-[10px]">
                {frostPestRisk.pestMigrationRisk}
              </span>
            </div>
            <p className="text-slate-400 text-[11px]">
              Moderate wind vector currents favoring armyworm moth flight.
            </p>
          </div>

          {/* Frost / Cold Stress */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-300">Frost & Chill Stress</span>
              <span className="bg-emerald-500/20 text-emerald-300 font-black px-2 py-0.5 rounded text-[10px]">
                {frostPestRisk.frostRisk}
              </span>
            </div>
            <p className="text-slate-400 text-[11px]">Night temperatures remain safely above freezing threshold.</p>
          </div>
        </div>
      </div>

      {/* 5-Day Agricultural Weather Forecast */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <Clock className="w-5 h-5 text-cyan-400" />
          <span>5-Day Agricultural Weather Forecast</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {weather.forecast.map((fc, i) => (
            <div key={i} className="bg-slate-950 border border-slate-800/80 p-3.5 rounded-xl text-center space-y-2">
              <span className="text-xs font-bold text-slate-300 block">{fc.day}</span>

              <div className="my-1">
                {fc.icon === 'cloud-rain' ? (
                  <CloudRain className="w-7 h-7 text-cyan-400 mx-auto" />
                ) : fc.icon === 'cloud-lightning' ? (
                  <CloudLightning className="w-7 h-7 text-purple-400 mx-auto" />
                ) : fc.icon === 'sun-cloud' ? (
                  <CloudSun className="w-7 h-7 text-amber-400 mx-auto" />
                ) : (
                  <Sun className="w-7 h-7 text-yellow-400 mx-auto" />
                )}
              </div>

              <div className="text-xs">
                <span className="font-bold text-slate-100">{fc.tempMax}°</span>
                <span className="text-slate-500 font-normal"> / {fc.tempMin}°C</span>
              </div>

              <p className="text-[10px] text-slate-400 truncate">{fc.condition}</p>

              <div className="text-[10px] bg-slate-900 border border-slate-800 py-1 rounded text-cyan-300 font-medium">
                {fc.rainProb}% Rain
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
