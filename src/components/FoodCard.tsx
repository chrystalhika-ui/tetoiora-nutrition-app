import React from 'react';
import { Plus } from 'lucide-react';
import { Food } from '../types/nutrition';

interface FoodCardProps {
  food: Food;
  onAdd: (food: Food) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, onAdd }) => {
  const calories = (food.carbs * 4) + (food.protein * 4) + (food.fat * 9);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-sm mb-1">{food.foodChoice}</h3>
          <p className="text-xs text-gray-500 mb-2">
            {food.servingSize} ({food.gramsOrMls})
          </p>
        </div>
        <button
          onClick={() => onAdd(food)}
          className="ml-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full p-1.5 transition-all duration-200 shadow-lg"
          title="Add to daily intake"
        >
          <Plus size={14} />
        </button>
      </div>
      
      <div className="grid grid-cols-4 gap-2 text-xs">
        <div className="text-center">
          <div className="font-medium text-gray-900">{Math.round(calories)}</div>
          <div className="text-gray-500">Cal</div>
        </div>
        <div className="text-center">
          <div className="font-medium text-purple-600">{food.carbs}g</div>
          <div className="text-gray-500">Carbs</div>
        </div>
        <div className="text-center">
          <div className="font-medium text-pink-600">{food.protein}g</div>
          <div className="text-gray-500">Protein</div>
        </div>
        <div className="text-center">
          <div className="font-medium text-blue-600">{food.fat}g</div>
          <div className="text-gray-500">Fat</div>
        </div>
      </div>
    </div>
  );
};