import React from 'react';
import { Utensils, Info } from 'lucide-react';

export const MealGuide: React.FC = () => {
  const mealGuides = [
    {
      meal: 'BREAKFAST',
      color: 'from-yellow-100 to-orange-100',
      borderColor: 'border-yellow-300',
      sections: [
        { label: '1 serving from the grains and fruit list', icon: '🌾🍎' },
        { label: '1 serving from the protein list', icon: '🥩' },
      ]
    },
    {
      meal: 'LUNCH/DINNER',
      color: 'from-purple-100 to-pink-100',
      borderColor: 'border-purple-300',
      sections: [
        { label: '1 Fruit serving', icon: '🍎' },
        { label: '2 cups Lettuce', icon: '🥬' },
        { label: '1 Protein serving', icon: '🥩' },
        { label: '1 Vegetable serving', icon: '🥕' },
      ]
    }
  ];

  return (
    <div className="space-y-2">
      {/* Breakfast */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-2 border border-yellow-200">
        <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
          <span className="text-lg">🌅</span>
          BREAKFAST
        </h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-lg">🌾🍎</span>
            <span>1 serving from the grains and fruit list</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🥩</span>
            <span>1 serving from the protein list</span>
          </div>
        </div>
      </div>

      {/* Lunch/Dinner */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2 border border-purple-200">
        <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
          <span className="text-lg">🍽️</span>
          LUNCH/DINNER
        </h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-lg">🍎</span>
            <span>1 Fruit serving</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🥬</span>
            <span>2 cups Lettuce</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🥩</span>
            <span>1 Protein serving</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🥕</span>
            <span>1 Vegetable serving</span>
          </div>
        </div>
      </div>

      {/* Snacks */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-2 border border-orange-200">
        <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
          <span className="text-lg">🍎</span>
          SNACKS
        </h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-lg">🥩</span>
            <span>1 Protein every 60-120 min Weight Loss Days</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🍽️</span>
            <span>If needed Add More Food Days</span>
          </div>
        </div>
      </div>
    </div>
  );
};