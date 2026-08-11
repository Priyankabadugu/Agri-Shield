import React from 'react';
import {
  TrendingUp,
  Droplets,
  Sprout,
  ShieldCheck,
  DollarSign,
  Leaf,
  BarChart3,
  Award,
  Sparkles,
} from 'lucide-react';
import { SustainabilityMetric } from '../types';
import { INITIAL_SUSTAINABILITY_METRICS } from '../data/mockData';

export const SustainabilityTracker: React.FC = () => {
  const metrics: SustainabilityMetric = INITIAL_SUSTAINABILITY_METRICS;

  return (
    <div className="space-y-6" id="sustainability-module">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <span>Sustainability, Carbon & Economic ROI Dashboard</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Environmental Impact & Farm ROI
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl">
            Quantify chemical reduction, water conservation, yield preservation, and cost savings achieved through AgriShield precision guidance.
          </p>
        </div>
      </div>

      {/* Main KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Water Saved */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-lg hover:border-blue-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Irrigation Water Saved</span>
            <div className="p-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
              <Droplets className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">
              {metrics.waterSavedLiters.toLocaleString()} <span className="text-xs text-slate-400 font-medium">Liters</span>
            </h3>
            <p className="text-[11px] text-blue-400 font-medium mt-1">32% savings vs flood irrigation</p>
          </div>
        </div>

        {/* Pesticide Reduced */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-lg hover:border-emerald-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Chemical Pesticides Avoided</span>
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
              <Sprout className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">
              {metrics.pesticideReducedKg} <span className="text-xs text-slate-400 font-medium">Kg Active Agent</span>
            </h3>
            <p className="text-[11px] text-emerald-400 font-medium mt-1">Target spot-spraying precision</p>
          </div>
        </div>

        {/* Yield Protected */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-lg hover:border-cyan-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Crop Yield Preserved</span>
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">
              {metrics.yieldProtectedTon} <span className="text-xs text-slate-400 font-medium">Metric Tons</span>
            </h3>
            <p className="text-[11px] text-cyan-400 font-medium mt-1">Early pathogen suppression</p>
          </div>
        </div>

        {/* Farmer ROI */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-lg hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Estimated Net Farmer ROI</span>
            <div className="p-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">
              ${metrics.estimatedRoiUsd.toLocaleString()} <span className="text-xs text-slate-400 font-medium">USD</span>
            </h3>
            <p className="text-[11px] text-amber-400 font-medium mt-1">Direct input cost reduction</p>
          </div>
        </div>
      </div>

      {/* Impact Breakdown Charts & Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Environmental Audit Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-emerald-400" />
            <span>Ecological & Soil Health Index</span>
          </h3>

          <div className="space-y-3 text-xs">
            {/* Water Efficiency Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>Microclimate Drip Irrigation Efficiency</span>
                <span className="font-bold text-blue-400">88% (Excellent)</span>
              </div>
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[88%] rounded-full"></div>
              </div>
            </div>

            {/* Beneficial Insect Preservation */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>Pollinator & Bee Safety Score</span>
                <span className="font-bold text-emerald-400">92% (High Protection)</span>
              </div>
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[92%] rounded-full"></div>
              </div>
            </div>

            {/* Carbon Offset */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>Avoided Carbon Emissions (Pump Fuel)</span>
                <span className="font-bold text-cyan-400">{metrics.co2OffsetKg} Kg CO2e</span>
              </div>
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden">
                <div className="bg-cyan-500 h-full w-[78%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Hackathon Agritech Certification Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Award className="w-6 h-6 text-amber-400" />
              <h3 className="text-base font-bold text-white">AgriShield Climate Resilience Badge</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your farm plot meets UN Sustainable Development Goals (SDG 2: Zero Hunger & SDG 13: Climate Action) through weather-aware microclimate farming and automated disease containment.
            </p>
          </div>

          <div className="bg-gradient-to-r from-emerald-950/80 to-slate-950 p-4 rounded-xl border border-emerald-500/30 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400 block text-[10px]">Verified Certified Rating</span>
              <strong className="text-emerald-300 font-bold text-sm">Tier-1 Precision Farm</strong>
            </div>
            <Sparkles className="w-6 h-6 text-emerald-400 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};
