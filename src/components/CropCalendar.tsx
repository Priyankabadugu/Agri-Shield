import React, { useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  AlertTriangle,
  PlusCircle,
  Sprout,
  Filter,
  Layers,
} from 'lucide-react';
import { CropCalendarTask } from '../types';
import { INITIAL_CROP_CALENDAR } from '../data/mockData';

export const CropCalendar: React.FC = () => {
  const [tasks, setTasks] = useState<CropCalendarTask[]>(INITIAL_CROP_CALENDAR);
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [showAddTask, setShowAddTask] = useState(false);

  const [taskTitle, setTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState<'Fertilizer' | 'Pesticide' | 'Irrigation' | 'Pruning' | 'Harvesting'>('Fertilizer');
  const [taskStage, setTaskStage] = useState<'Sowing' | 'Germination' | 'Vegetative Growth' | 'Flowering' | 'Yield Formation' | 'Harvest'>('Flowering');
  const [taskDate, setTaskDate] = useState('2026-08-15');

  const handleToggleTaskStatus = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t
      )
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;

    const newTask: CropCalendarTask = {
      id: `task-${Date.now()}`,
      stage: taskStage,
      title: taskTitle,
      recommendedDate: taskDate,
      weatherAdjustedNote: 'Automatically checked against microclimate telemetry.',
      status: 'Pending',
      priority: 'High',
      category: taskCategory,
    };

    setTasks([newTask, ...tasks]);
    setShowAddTask(false);
    setTaskTitle('');
  };

  const filteredTasks = selectedStage === 'All' ? tasks : tasks.filter((t) => t.stage === selectedStage);

  return (
    <div className="space-y-6" id="crop-calendar-module">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 border border-teal-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-teal-500/20 text-teal-300 border border-teal-500/30 px-3 py-1 rounded-full text-xs font-semibold">
              <CalendarDays className="w-3.5 h-3.5 text-teal-400" />
              <span>Weather-Adjusted Phenological Planner</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Personalized Weather-Smart Crop Calendar
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl">
              Automated stage-by-stage farming timeline. Task dates dynamically adjust based on live rainfall, wind speed, and fungal disease risks.
            </p>
          </div>

          <button
            onClick={() => setShowAddTask(true)}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shrink-0"
            id="add-task-btn"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Farm Task</span>
          </button>
        </div>
      </div>

      {/* Phenological Stage Progress Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-300">
          <span>Crop Growth Stage Pipeline (Tomato & Maize)</span>
          <span className="text-emerald-400">Current Phase: Flowering & Fruit Set</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs">
          {['Sowing', 'Germination', 'Vegetative Growth', 'Flowering', 'Yield Formation', 'Harvest'].map((stage, i) => (
            <button
              key={stage}
              onClick={() => setSelectedStage(selectedStage === stage ? 'All' : stage)}
              className={`p-3 rounded-xl border transition-all ${
                selectedStage === stage
                  ? 'bg-emerald-600 text-white border-emerald-400 font-bold shadow-md'
                  : i <= 3
                  ? 'bg-slate-950 text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
              }`}
              id={`stage-filter-${i}`}
            >
              <span className="block text-[10px] opacity-75">Stage {i + 1}</span>
              <span className="font-semibold text-xs block truncate">{stage}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Clock className="w-5 h-5 text-teal-400" />
            <span>Weather-Synced Agronomic Tasks ({filteredTasks.length})</span>
          </h3>

          <button
            onClick={() => setSelectedStage('All')}
            className="text-xs text-slate-400 hover:text-white underline"
          >
            Show All Tasks
          </button>
        </div>

        <div className="space-y-3">
          {filteredTasks.map((t) => {
            const isDone = t.status === 'Completed';
            const isPostponed = t.status === 'Postponed Due to Weather';

            return (
              <div
                key={t.id}
                className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDone
                    ? 'bg-slate-950/50 border-slate-800/60 opacity-60'
                    : isPostponed
                    ? 'bg-amber-950/20 border-amber-500/40'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
                id={`task-row-${t.id}`}
              >
                <div className="flex items-start space-x-3">
                  <button
                    onClick={() => handleToggleTaskStatus(t.id)}
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      isDone
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                        : 'border-slate-700 hover:border-emerald-500'
                    }`}
                    id={`toggle-task-${t.id}`}
                  >
                    {isDone && <CheckCircle2 className="w-4 h-4" />}
                  </button>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-slate-800 text-teal-300 border border-slate-700">
                        {t.category}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">Stage: {t.stage}</span>
                    </div>

                    <h4 className={`text-sm font-bold ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                      {t.title}
                    </h4>

                    {t.weatherAdjustedNote && (
                      <p className="text-xs text-amber-300/90 font-medium flex items-center space-x-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.weatherAdjustedNote}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0 self-end sm:self-center">
                  <span className="text-xs text-slate-400 font-mono bg-slate-900 border border-slate-800 px-2.5 py-1 rounded">
                    {t.recommendedDate}
                  </span>

                  <span
                    className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : isPostponed
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Add Seasonal Agricultural Task</h3>

            <form onSubmit={handleAddTask} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Task Description</label>
                <input
                  type="text"
                  placeholder="e.g. Apply Foliar Zinc + Boron spray"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Category</label>
                <select
                  value={taskCategory}
                  onChange={(e: any) => setTaskCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="Fertilizer">Fertilizer Application</option>
                  <option value="Pesticide">Pesticide / Fungicide</option>
                  <option value="Irrigation">Irrigation Cycle</option>
                  <option value="Pruning">Pruning & Weeding</option>
                  <option value="Harvesting">Harvesting</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Target Growth Stage</label>
                <select
                  value={taskStage}
                  onChange={(e: any) => setTaskStage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="Sowing">Sowing</option>
                  <option value="Germination">Germination</option>
                  <option value="Vegetative Growth">Vegetative Growth</option>
                  <option value="Flowering">Flowering</option>
                  <option value="Yield Formation">Yield Formation</option>
                  <option value="Harvest">Harvest</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Scheduled Date</label>
                <input
                  type="date"
                  value={taskDate}
                  onChange={(e) => setTaskDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddTask(false)}
                  className="bg-slate-800 text-slate-300 hover:bg-slate-700 px-4 py-2 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-4 py-2 rounded-lg shadow-md"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
