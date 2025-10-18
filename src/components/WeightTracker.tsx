import React, { useState, useEffect } from 'react';
import { Scale, TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface WeightTrackerProps {
  currentWeight?: number;
  dailyChange: number | null;
  totalLoss: number | null;
  startingWeight: number | null;
  onWeightChange: (weight: number | null) => void;
  onStartingWeightChange: (weight: number | null) => void;
}

export const WeightTracker: React.FC<WeightTrackerProps> = ({
  currentWeight,
  dailyChange,
  totalLoss,
  startingWeight,
  onWeightChange,
  onStartingWeightChange,
}) => {
  const [weightInput, setWeightInput] = useState(currentWeight?.toString() || '');
  const [startingWeightInput, setStartingWeightInput] = useState(startingWeight?.toString() || '');

  useEffect(() => {
    setWeightInput(currentWeight?.toString() || '');
  }, [currentWeight]);

  useEffect(() => {
    setStartingWeightInput(startingWeight?.toString() || '');
  }, [startingWeight]);

  const handleWeightChange = (value: string) => {
    setWeightInput(value);
    const weight = value ? parseFloat(value) : null;
    if (!isNaN(weight as number) || weight === null) {
      onWeightChange(weight);
    }
  };

  const handleStartingWeightChange = (value: string) => {
    setStartingWeightInput(value);
    const weight = value ? parseFloat(value) : null;
    if (!isNaN(weight as number) || weight === null) {
      onStartingWeightChange(weight);
    }
  };

  const formatWeight = (weight: number | null) => {
    if (weight === null) return '--';
    return weight.toFixed(1);
  };

  const formatChange = (change: number | null) => {
    if (change === null) return '--';
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(1)}`;
  };

  const getChangeColor = (change: number | null) => {
    if (change === null) return 'text-gray-500';
    if (change > 0) return 'text-red-600';
    if (change < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  const getChangeIcon = (change: number | null) => {
    if (change === null) return <Minus size={16} />;
    if (change > 0) return <TrendingUp size={16} />;
    if (change < 0) return <TrendingDown size={16} />;
    return <Minus size={16} />;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-4">
        <Scale className="text-blue-600" size={20} />
        <h2 className="text-lg font-semibold text-gray-900">Weight Tracking</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Starting Weight */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200">
          <label className="block text-xs font-medium text-blue-800 mb-1">Starting Weight</label>
          <input
            type="number"
            value={startingWeightInput}
            onChange={(e) => handleStartingWeightChange(e.target.value)}
            placeholder="Enter starting weight"
            step="0.1"
            className="w-full px-2 py-1 border border-blue-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
          />
          <div className="text-xs text-blue-600 mt-1">kg</div>
        </div>

        {/* Current Weight */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-lg border border-purple-200">
          <label className="block text-xs font-medium text-purple-800 mb-1">Current Weight</label>
          <input
            type="number"
            value={weightInput}
            onChange={(e) => handleWeightChange(e.target.value)}
            placeholder="Enter current weight"
            step="0.1"
            className="w-full px-2 py-1 border border-purple-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500 bg-white"
          />
          <div className="text-xs text-purple-600 mt-1">kg</div>
        </div>

        {/* Daily Change */}
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-3 rounded-lg border border-yellow-200">
          <div className="text-xs font-medium text-yellow-800 mb-1">Daily Change</div>
          <div className={`text-xl font-bold flex items-center gap-1 ${getChangeColor(dailyChange)}`}>
            <span className="text-sm">{getChangeIcon(dailyChange)}</span>
            {formatChange(dailyChange)}
          </div>
          <div className="text-xs text-yellow-600 mt-1">kg from yesterday</div>
        </div>

        {/* Total Loss */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg border border-green-200">
          <div className="text-xs font-medium text-green-800 mb-1">Total Loss</div>
          <div className="text-xl font-bold text-green-600">
            {totalLoss !== null ? Math.abs(totalLoss).toFixed(1) : '--'}
          </div>
          <div className="text-xs text-green-600 mt-1">kg from start</div>
        </div>

      </div>
    </div>
  );
};