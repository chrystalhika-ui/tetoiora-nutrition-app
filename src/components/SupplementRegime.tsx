import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';

interface SupplementRegimeProps {
  completedSupplements: string[];
  onToggleComplete: (supplementId: string) => void;
}

export const SupplementRegime: React.FC<SupplementRegimeProps> = ({
  completedSupplements,
  onToggleComplete,
}) => {
  const supplementRegime = {
    'Pre-Breakfast': [
      { id: 'wake-up', name: 'Wake up', icon: '😴' },
      { id: 'wee', name: 'Wee', icon: '🚽' },
      { id: 'weigh', name: 'Weigh', icon: '⚖️' },
      { id: 'write-weight', name: 'Write down weight & send to coach', icon: '✍️' },
      { id: 'muscle-multiple', name: '1/3 scoop Muscle Multiple + water', icon: '💧' },
      { id: 'rhodiola', name: 'Rhodiola x 1-2', icon: '🌿' },
      { id: 'walk', name: 'Walk', icon: '🚶' },
      { id: 'fibre-pre', name: 'Fibre x 1-2 (chew with water)', icon: '🌾' },
      { id: 'wash-shower', name: 'Wash - shower', icon: '🚿' },
    ],
    'Breakfast': [
      { id: 'eat-breaky', name: 'Eat breaky', icon: '🍳' },
      { id: 'colour-double-breakfast', name: '1 x each Colour double x (3 in total)', icon: '🌈' },
      { id: 'fruit-veg-breakfast', name: '1 x fruit & veg', icon: '🍎' },
      { id: 'omega-breakfast', name: '1-2 x omega 3', icon: '🐟' },
    ],
    'Lunch time': [
      { id: 'fibre-lunch', name: '1-2 x fibre', icon: '🌾' },
      { id: 'eat-lunch', name: 'Eat Lunch', icon: '🥗' },
      { id: 'colour-double-lunch', name: '1 x each Colour double x (3 in total)', icon: '🌈' },
      { id: 'omega-lunch', name: '1-2 x omega 3', icon: '🐟' },
      { id: 'fruit-veg-lunch', name: '1 x fruit and veg', icon: '🍎' },
    ],
    'Dinner time': [
      { id: 'fibre-dinner', name: '1-2 x fibre', icon: '🌾' },
      { id: 'eat-dinner', name: 'Eat Dinner', icon: '🍽️' },
      { id: 'omega-dinner', name: '1-2 x omega 3', icon: '🐟' },
    ],
    'Bedtime': [
      { id: 'probiotic', name: '1 x probiotic (if ordered)', icon: '🦠' },
      { id: 'magnesium', name: '1 x magnesium stick (if ordered)', icon: '✨' },
    ],
  };

  const timeOrder = ['Pre-Breakfast', 'Breakfast', 'Lunch time', 'Dinner time', 'Bedtime'];
  const timeIcons = {
    'Pre-Breakfast': '🌅',
    'Breakfast': '🌅',
    'Lunch time': '☀️',
    'Dinner time': '🌙',
    'Bedtime': '🌜',
  };

  const getTotalCompleted = () => {
    const allSupplements = Object.values(supplementRegime).flat();
    return allSupplements.filter(s => completedSupplements.includes(s.id)).length;
  };

  const getTotalSupplements = () => {
    return Object.values(supplementRegime).flat().length;
  };

  const progressPercentage = (getTotalCompleted() / getTotalSupplements()) * 100;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Clock size={20} className="text-orange-600" />
            Supplement Regime
          </h2>
          <div className="text-sm text-gray-600">
            {getTotalCompleted()}/{getTotalSupplements()} completed
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-orange-500 to-pink-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
      <div className="p-4 space-y-4">
        {timeOrder.map((time) => {
          if (!supplementRegime[time as keyof typeof supplementRegime]) return null;
          
          const timeSupplements = supplementRegime[time as keyof typeof supplementRegime];
          const completedInTime = timeSupplements.filter(s => completedSupplements.includes(s.id)).length;
          
          return (
            <div key={time} className="border rounded-lg p-3 bg-gradient-to-r from-orange-50 to-yellow-50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <span className="text-lg">{timeIcons[time as keyof typeof timeIcons]}</span>
                  {time}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-600">
                    {completedInTime}/{timeSupplements.length}
                  </span>
                  <button
                    onClick={() => {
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
                    className={`text-xs px-2 py-1 rounded transition-colors duration-200 ${
                      timeSupplements.every(s => completedSupplements.includes(s.id))
                        ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {timeSupplements.every(s => completedSupplements.includes(s.id)) ? 'Uncheck All' : 'Check All'}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                {timeSupplements.map((supplement) => (
                  <div
                    key={supplement.id}
                    className={`flex items-center gap-3 p-2 rounded transition-colors duration-200 ${
                      completedSupplements.includes(supplement.id)
                        ? 'bg-white/80 border border-orange-200'
                        : 'hover:bg-white/60'
                    }`}
                  >
                    <button
                      onClick={() => onToggleComplete(supplement.id)}
                      className={`flex-shrink-0 transition-colors duration-200 ${
                        completedSupplements.includes(supplement.id)
                          ? 'text-orange-600'
                          : 'text-gray-400 hover:text-orange-500'
                      }`}
                    >
                      <CheckCircle size={16} />
                    </button>
                    <span className="text-lg mr-2">{supplement.icon}</span>
                    <span
                      className={`text-sm ${
                        completedSupplements.includes(supplement.id)
                          ? 'text-orange-900 line-through'
                          : 'text-gray-900'
                      }`}
                    >
                      {supplement.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
          <p className="text-sm text-purple-800 text-center font-medium">
            🌟 Have a wonderful sleep 🌟 There you go!
          </p>
        </div>
      </div>
    </div>
  );
};