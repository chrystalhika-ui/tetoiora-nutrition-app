import React from 'react';
import { Target } from 'lucide-react';
import { MacroTotals, DailyGoals } from '../types/nutrition';

interface MacroSummaryProps {
  totals: MacroTotals;
  goals: DailyGoals;
}

export const MacroSummary: React.FC<MacroSummaryProps> = ({ totals, goals }) => {
  const getPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const macros = [
    { name: 'Carbs', current: totals.carbs, goal: goals.carbs, color: 'bg-gradient-to-r from-purple-400 to-pink-500', unit: 'g' },
    { name: 'Protein', current: totals.protein, goal: goals.protein, color: 'bg-gradient-to-r from-pink-500 to-blue-500', unit: 'g' },
    { name: 'Fat', current: totals.fat, goal: goals.fat, color: 'bg-gradient-to-r from-blue-500 to-blue-600', unit: 'g' },
    { name: 'Calories', current: totals.calories, goal: goals.calories, color: 'bg-gradient-to-r from-purple-500 to-purple-600', unit: 'kcal' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
      <div className="flex items-center gap-2 mb-4">
        <Target className="text-blue-600" size={20} />
        <h2 className="text-lg font-semibold text-gray-900">Daily Progress</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {macros.map((macro) => (
          <div key={macro.name} className="text-center">
            <div className="text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">
              {macro.name}
            </div>
            <div className="mb-1">
              <div className="text-xl font-bold text-gray-900">
                {Math.round(macro.current)}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div
                className={`${macro.color} h-1.5 rounded-full transition-all duration-300`}
                style={{ width: `${getPercentage(macro.current, macro.goal)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};