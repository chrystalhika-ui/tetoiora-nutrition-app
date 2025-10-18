import React, { useState, useEffect } from 'react';
import { Activity, Droplets, Zap } from 'lucide-react';

interface DailyMetricsTrackerProps {
  stepCount?: number;
  waterIntake?: number;
  energyLevel?: number;
  onStepCountChange: (steps: number | null) => void;
  onWaterIntakeChange: (liters: number | null) => void;
  onEnergyLevelChange: (level: number | null) => void;
}

export const DailyMetricsTracker: React.FC<DailyMetricsTrackerProps> = ({
  stepCount,
  waterIntake,
  energyLevel,
  onStepCountChange,
  onWaterIntakeChange,
  onEnergyLevelChange,
}) => {
  const [stepInput, setStepInput] = useState(stepCount?.toString() ?? '');
  const [waterInput, setWaterInput] = useState(waterIntake?.toString() ?? '');
  const [energyInput, setEnergyInput] = useState(energyLevel?.toString() ?? '');

  const handleStepChange = (value: string) => {
    setStepInput(value);
    if (value === '') {
      onStepCountChange(null);
    } else {
      const steps = parseInt(value);
      if (!isNaN(steps)) {
        onStepCountChange(steps);
      }
    }
  };

  const handleWaterChange = (value: string) => {
    setWaterInput(value);
    if (value === '') {
      onWaterIntakeChange(null);
    } else {
      const liters = parseFloat(value);
      if (!isNaN(liters)) {
        onWaterIntakeChange(liters);
      }
    }
  };

  const handleEnergyChange = (value: string) => {
    setEnergyInput(value);
    if (value === '') {
      onEnergyLevelChange(null);
    } else {
      const level = parseInt(value);
      if (!isNaN(level)) {
        onEnergyLevelChange(level);
      }
    }
  };

  const getEnergyColor = (level: number | null) => {
    if (!level) return 'text-gray-500';
    if (level <= 3) return 'text-red-500';
    if (level <= 6) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getEnergyEmoji = (level: number | null) => {
    if (!level) return '😐';
    if (level <= 2) return '😴';
    if (level <= 4) return '😔';
    if (level <= 6) return '😐';
    if (level <= 8) return '😊';
    return '🚀';
  };

  const getStepGoalStatus = (steps: number | null) => {
    if (!steps) return { color: 'text-gray-500', message: '' };
    if (steps >= 10000) return { color: 'text-green-600', message: 'Excellent!' };
    if (steps >= 7500) return { color: 'text-blue-600', message: 'Great!' };
    if (steps >= 5000) return { color: 'text-yellow-600', message: 'Good start' };
    return { color: 'text-red-600', message: 'Keep going' };
  };

  const getWaterGoalStatus = (liters: number | null) => {
    if (!liters) return { color: 'text-gray-500', message: '' };
    if (liters >= 2.5) return { color: 'text-green-600', message: 'Well hydrated!' };
    if (liters >= 2.0) return { color: 'text-blue-600', message: 'Good hydration' };
    if (liters >= 1.5) return { color: 'text-yellow-600', message: 'Getting there' };
    return { color: 'text-red-600', message: 'Drink more' };
  };

  const stepStatus = getStepGoalStatus(stepCount);
  const waterStatus = getWaterGoalStatus(waterIntake);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="text-green-600" size={20} />
        <h2 className="text-lg font-semibold text-gray-900">Daily Metrics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Step Count */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-2 rounded-lg border border-green-200">
          <div className="flex items-center gap-1 mb-1">
            <Activity size={14} className="text-green-600" />
            <label className="block text-xs font-medium text-green-800">Steps</label>
          </div>
          <input
            type="number"
            value={stepInput}
            onChange={(e) => handleStepChange(e.target.value)}
            placeholder="Enter steps"
            min="0"
            className="w-full px-2 py-1 border border-green-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white mb-1"
          />
          <div className={`text-xs font-medium ${stepStatus.color}`}>
            {stepStatus.message}
          </div>
          <div className="text-xs text-green-600">Goal: 10k steps</div>
        </div>

        {/* Water Intake */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-2 rounded-lg border border-blue-200">
          <div className="flex items-center gap-1 mb-1">
            <Droplets size={14} className="text-blue-600" />
            <label className="block text-xs font-medium text-blue-800">Water</label>
          </div>
          <input
            type="number"
            value={waterInput}
            onChange={(e) => handleWaterChange(e.target.value)}
            placeholder="Enter liters"
            step="0.1"
            min="0"
            className="w-full px-2 py-1 border border-blue-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white mb-1"
          />
          <div className={`text-xs font-medium ${waterStatus.color}`}>
            {waterStatus.message}
          </div>
          <div className="text-xs text-blue-600">Goal: 2.5L daily</div>
        </div>

        {/* Energy Level */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-2 rounded-lg border border-yellow-200">
          <div className="flex items-center gap-1 mb-1">
            <Zap size={14} className="text-yellow-600" />
            <label className="block text-xs font-medium text-yellow-800">Energy</label>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <input
              type="number"
              value={energyInput}
              onChange={(e) => handleEnergyChange(e.target.value)}
              placeholder="1-10"
              min="1"
              max="10"
              className="flex-1 px-2 py-1 border border-yellow-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-yellow-500 focus:border-yellow-500 bg-white"
            />
            <span className="text-base">{getEnergyEmoji(energyLevel)}</span>
          </div>
          <div className={`text-xs font-medium ${getEnergyColor(energyLevel)}`}>
            {energyLevel ? `Level ${energyLevel}/10` : 'Rate your energy'}
          </div>
          <div className="text-xs text-yellow-600">1=Low, 10=High</div>
        </div>

      </div>
    </div>
  );
};