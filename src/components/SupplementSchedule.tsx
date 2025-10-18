import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import { Supplement } from '../types/nutrition';

interface SupplementScheduleProps {
  supplements: Supplement[];
  completedSupplements: string[];
  onToggleComplete: (supplementId: string) => void;
}

export const SupplementSchedule: React.FC<SupplementScheduleProps> = ({
  supplements,
  completedSupplements,
  onToggleComplete,
}) => {
  const groupedSupplements = supplements.reduce((acc, supplement, index) => {
    const id = `${supplement.supplementTime}-${supplement.supplementName}-${index}`;
    if (!acc[supplement.supplementTime]) {
      acc[supplement.supplementTime] = [];
    }
    acc[supplement.supplementTime].push({ ...supplement, id });
    return acc;
  }, {} as Record<string, Array<Supplement & { id: string }>>);

  const timeOrder = ['Morning', 'Midday', 'Evening'];
  const timeIcons = {
    Morning: '🌅',
    Midday: '☀️',
    Evening: '🌙',
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="text-purple-600" size={20} />
          <h2 className="text-lg font-semibold text-gray-900">Supplement Schedule</h2>
        </div>
      </div>
      <div className="p-2 space-y-1">
        {timeOrder.map((time) => {
          if (!groupedSupplements[time]) return null;
          
          return (
            <div key={time} className="bg-gray-50 rounded-lg p-1.5">
              <div className="flex flex-wrap items-center gap-1">
                <div className="flex items-center gap-1 mr-2">
                  <h3 className="font-medium text-gray-900 flex items-center gap-1 text-xs">
                    <span className="text-sm">{timeIcons[time as keyof typeof timeIcons]}</span>
                    {time}
                  </h3>
                  <span className="text-xs text-gray-600">
                    {groupedSupplements[time].filter(s => completedSupplements.includes(s.id)).length}/{groupedSupplements[time].length}
                  </span>
                  <button
                    onClick={() => {
                      const timeSupplements = groupedSupplements[time];
                      const allCompleted = timeSupplements.every(s => completedSupplements.includes(s.id));
                      timeSupplements.forEach(supplement => {
                        if (allCompleted) {
                          if (completedSupplements.includes(supplement.id)) {
                            onToggleComplete(supplement.id);
                          }
                        } else {
                          if (!completedSupplements.includes(supplement.id)) {
                            onToggleComplete(supplement.id);
                          }
                        }
                      });
                    }}
                    className={`text-xs px-1.5 py-0.5 rounded transition-colors duration-200 ${
                      groupedSupplements[time].every(s => completedSupplements.includes(s.id))
                        ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {groupedSupplements[time].every(s => completedSupplements.includes(s.id)) ? 'Clear' : 'Select All'}
                  </button>
                </div>
                  {groupedSupplements[time].map((supplement) => (
                    <div
                      key={supplement.id}
                      className={`flex items-center gap-1 px-1.5 py-0.5 rounded border transition-colors duration-200 text-xs ${
                        completedSupplements.includes(supplement.id)
                          ? 'bg-purple-50 border-purple-200'
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <button
                        onClick={() => onToggleComplete(supplement.id)}
                        className={`flex-shrink-0 transition-colors duration-200 ${
                          completedSupplements.includes(supplement.id)
                            ? 'text-purple-600'
                            : 'text-gray-400 hover:text-purple-500'
                        }`}
                      >
                        <CheckCircle size={12} />
                      </button>
                      <span
                        className={`text-xs ${
                          completedSupplements.includes(supplement.id)
                            ? 'text-purple-900 line-through'
                            : 'text-gray-900'
                        }`}
                      >
                        {supplement.supplementName}
                      </span>
                    </div>
                  ))}
            </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};