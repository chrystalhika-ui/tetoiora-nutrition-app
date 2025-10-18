import React from 'react';
import { Trash2, CreditCard as Edit3, Utensils } from 'lucide-react';
import { TrackedFood } from '../types/nutrition';

interface TrackedFoodsListProps {
  trackedFoods: TrackedFood[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
}

export const TrackedFoodsList: React.FC<TrackedFoodsListProps> = ({
  trackedFoods,
  onRemove,
  onUpdateQuantity,
}) => {
  console.log('TrackedFoodsList received:', trackedFoods); // Debug log

  if (trackedFoods.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No foods tracked today. Add some foods to get started!</p>
      </div>
    );
  }

  // Sort foods by timestamp (earliest first)
  const sortedFoods = [...trackedFoods].sort((a, b) => 
    new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Utensils className="text-green-600" size={20} />
          <h2 className="text-lg font-semibold text-gray-900">Today's Food Intake</h2>
        </div>
      </div>
      <div className="divide-y divide-gray-200">
        {sortedFoods.map((food) => {
          const totalCalories = ((food.carbs * 4) + (food.protein * 4) + (food.fat * 9)) * food.quantity;
          const mealIcon = {
            Breakfast: '🌅',
            Lunch: '☀️',
            Dinner: '🌙',
            Snacks: '🍎',
          }[food.mealType];
          
          return (
            <div key={food.id} className="p-3 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{mealIcon}</span>
                    <h3 className="font-medium text-gray-900 text-sm">{food.foodChoice}</h3>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {food.mealType}
                    </span>
                    {food.timeEaten && (
                      <span className="text-xs text-gray-500 bg-purple-100 px-2 py-1 rounded">
                        {food.timeEaten}
                      </span>
                    )}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          const newQuantity = prompt('Enter quantity:', food.quantity.toString());
                          if (newQuantity && !isNaN(Number(newQuantity))) {
                            onUpdateQuantity(food.id, Number(newQuantity));
                          }
                        }}
                        className="text-gray-400 hover:text-gray-600"
                        title="Edit quantity"
                      >
                        <Edit3 size={12} />
                      </button>
                      <span className="text-xs text-gray-600">× {food.quantity}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span>{Math.round(food.carbs * food.quantity)}g carbs</span>
                    <span>{Math.round(food.protein * food.quantity)}g protein</span>
                    <span>{Math.round(food.fat * food.quantity)}g fat</span>
                    <span>{Math.round(totalCalories)} cal</span>
                  </div>
                </div>
                <button
                  onClick={() => onRemove(food.id)}
                  className="ml-2 text-red-400 hover:text-red-600"
                  title="Remove food"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};