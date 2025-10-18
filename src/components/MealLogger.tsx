import React, { useState } from 'react';
import { Plus, Clock, Utensils, PencilLine } from 'lucide-react';
import { Food } from '../types/nutrition';

interface MealLoggerProps {
  foods: Food[];
  onAddFood: (food: Food, mealType: string, quantity: number, timeEaten?: string) => void;
}

export const MealLogger: React.FC<MealLoggerProps> = ({ foods, onAddFood }) => {
  const [selectedMeal, setSelectedMeal] = useState<string>('Breakfast');
  const [searchTerm, setSearchTerm] = useState('');
  const [timeEaten, setTimeEaten] = useState('');
  const [showTimeInput, setShowTimeInput] = useState(false);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualFood, setManualFood] = useState({
    foodChoice: '',
    servingSize: '',
    gramsOrMls: '',
    carbs: 0,
    protein: 0,
    fat: 0,
    category: 'Custom'
  });

  const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
  const mealIcons = {
    Breakfast: '🌅',
    Lunch: '☀️',
    Dinner: '🌙',
    Snacks: '🍎',
  };

  const filteredFoods = foods.filter(food =>
    food.foodChoice.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 10); // Limit to 10 results for better UX

  const handleSelectFood = (food: Food) => {
    setSelectedFood(food);
    setQuantity(1);
  };

  const handleAddFood = () => {
    if (!selectedFood) return;
    onAddFood(selectedFood, selectedMeal, quantity, timeEaten || undefined);
    setTimeEaten('');
    setShowTimeInput(false);
    setSearchTerm('');
    setSelectedFood(null);
    setQuantity(1);
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toTimeString().slice(0, 5); // HH:MM format
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-4">
        <Utensils className="text-orange-600" size={20} />
        <h2 className="text-lg font-semibold text-gray-900">Meal Logger</h2>
      </div>
      
      {/* Meal Type Selection */}
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-700 mb-1">Select Meal</label>
        <div className="flex flex-wrap gap-1">
          {mealTypes.map((meal) => (
            <button
              key={meal}
              onClick={() => setSelectedMeal(meal)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors duration-200 flex items-center gap-1 ${
                selectedMeal === meal
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-sm">{mealIcons[meal as keyof typeof mealIcons]}</span>
              {meal}
            </button>
          ))}
        </div>
      </div>

      {/* Time Input Toggle */}
      <div className="mb-2">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowTimeInput(!showTimeInput)}
            className="flex items-center gap-1 text-xs text-orange-600 hover:text-orange-700"
          >
            <Clock size={14} />
            {showTimeInput ? 'Hide time' : 'Add time eaten'}
          </button>
          {showTimeInput && (
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={timeEaten}
                onChange={(e) => setTimeEaten(e.target.value)}
                className="px-2 py-1 border border-gray-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
              />
              <button
                onClick={() => setTimeEaten(getCurrentTime())}
                className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded text-gray-600"
              >
                Now
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Food Search or Manual Entry Toggle */}
      <div className="mb-2">
        <div className="flex items-center justify-between mb-1">
          <label className="block text-xs font-medium text-gray-700">Search Food</label>
          <button
            onClick={() => {
              setShowManualEntry(!showManualEntry);
              setSearchTerm('');
              setSelectedFood(null);
            }}
            className="flex items-center gap-1 text-xs text-orange-600 hover:text-orange-700 font-medium"
          >
            <PencilLine size={14} />
            {showManualEntry ? 'Search Database' : 'Manual Entry'}
          </button>
        </div>
        {!showManualEntry && (
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Type to search foods..."
            className="w-full px-2 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 text-sm"
          />
        )}
      </div>

      {/* Manual Entry Form */}
      {showManualEntry && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-2 space-y-2">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Manual Food Entry</h3>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Food Name *</label>
            <input
              type="text"
              value={manualFood.foodChoice}
              onChange={(e) => setManualFood({ ...manualFood, foodChoice: e.target.value })}
              placeholder="e.g., Homemade Pasta"
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Serving Size</label>
              <input
                type="text"
                value={manualFood.servingSize}
                onChange={(e) => setManualFood({ ...manualFood, servingSize: e.target.value })}
                placeholder="e.g., 1 cup"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Weight/Volume</label>
              <input
                type="text"
                value={manualFood.gramsOrMls}
                onChange={(e) => setManualFood({ ...manualFood, gramsOrMls: e.target.value })}
                placeholder="e.g., 200g"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Carbs (g) *</label>
              <input
                type="number"
                value={manualFood.carbs || ''}
                onChange={(e) => setManualFood({ ...manualFood, carbs: parseFloat(e.target.value) || 0 })}
                placeholder="0"
                step="0.1"
                min="0"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Protein (g) *</label>
              <input
                type="number"
                value={manualFood.protein || ''}
                onChange={(e) => setManualFood({ ...manualFood, protein: parseFloat(e.target.value) || 0 })}
                placeholder="0"
                step="0.1"
                min="0"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Fat (g) *</label>
              <input
                type="number"
                value={manualFood.fat || ''}
                onChange={(e) => setManualFood({ ...manualFood, fat: parseFloat(e.target.value) || 0 })}
                placeholder="0"
                step="0.1"
                min="0"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>

          <button
            onClick={() => {
              if (manualFood.foodChoice.trim()) {
                setSelectedFood(manualFood as Food);
                setManualFood({
                  foodChoice: '',
                  servingSize: '',
                  gramsOrMls: '',
                  carbs: 0,
                  protein: 0,
                  fat: 0,
                  category: 'Custom'
                });
              }
            }}
            disabled={!manualFood.foodChoice.trim()}
            className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg py-2 px-3 font-medium transition-colors text-sm flex items-center justify-center gap-1"
          >
            <Plus size={14} />
            Add Custom Food
          </button>
        </div>
      )}

      {/* Food Results */}
      {searchTerm && !showManualEntry && (
        <div className="space-y-1 max-h-40 overflow-y-auto mb-2">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food, index) => {
              const calories = (food.carbs * 4) + (food.protein * 4) + (food.fat * 9);
              return (
                <div
                  key={`${food.category}-${food.foodChoice}-${index}`}
                  className={`flex items-center justify-between p-2 border rounded-lg cursor-pointer transition-colors duration-200 ${
                    selectedFood?.foodChoice === food.foodChoice
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                  onClick={() => handleSelectFood(food)}
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-xs">{food.foodChoice}</h4>
                    <p className="text-xs text-gray-500">{food.servingSize} • {Math.round(calories)} cal</p>
                    <div className="flex gap-2 text-xs text-gray-600 mt-1">
                      <span>{food.carbs}g carbs</span>
                      <span>{food.protein}g protein</span>
                      <span>{food.fat}g fat</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500 text-xs text-center py-3">No foods found matching "{searchTerm}"</p>
          )}
        </div>
      )}

      {/* Selected Food Details & Quantity */}
      {selectedFood && (
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-lg p-2">
          <h3 className="font-semibold text-gray-900 mb-1 text-sm">{selectedFood.foodChoice}</h3>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div>
              <p className="text-xs text-gray-600 mb-1">
                <strong>Serving Size:</strong> {selectedFood.servingSize}
              </p>
              <p className="text-xs text-gray-600 mb-1">
                <strong>Weight:</strong> {selectedFood.gramsOrMls}
              </p>
              <p className="text-xs text-gray-600">
                <strong>Category:</strong> {selectedFood.category}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">
                <strong>Per serving:</strong>
              </p>
              <div className="text-xs text-gray-600 space-y-1">
                <div>Calories: {Math.round((selectedFood.carbs * 4) + (selectedFood.protein * 4) + (selectedFood.fat * 9))}</div>
                <div>Carbs: {selectedFood.carbs}g</div>
                <div>Protein: {selectedFood.protein}g</div>
                <div>Fat: {selectedFood.fat}g</div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mb-2">
            <label className="text-xs font-medium text-gray-700">Quantity:</label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(0.25, quantity - 0.25))}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full w-6 h-6 flex items-center justify-center text-xs font-medium"
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(0.25, parseFloat(e.target.value) || 0.25))}
                step="0.25"
                min="0.25"
                className="w-16 px-1 py-1 border border-gray-300 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
              />
              <button
                onClick={() => setQuantity(quantity + 0.25)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full w-6 h-6 flex items-center justify-center text-xs font-medium"
              >
                +
              </button>
            </div>
            <span className="text-xs text-gray-600">servings</span>
          </div>

          {quantity !== 1 && (
            <div className="bg-white rounded-lg p-2 mb-2">
              <p className="text-xs font-medium text-gray-700 mb-1">Total for {quantity} servings:</p>
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div className="text-center">
                  <div className="font-medium text-gray-900">{Math.round(((selectedFood.carbs * 4) + (selectedFood.protein * 4) + (selectedFood.fat * 9)) * quantity)}</div>
                  <div className="text-gray-500">Cal</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-orange-600">{Math.round(selectedFood.carbs * quantity * 100) / 100}g</div>
                  <div className="text-gray-500">Carbs</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-amber-600">{Math.round(selectedFood.protein * quantity * 100) / 100}g</div>
                  <div className="text-gray-500">Protein</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-blue-600">{Math.round(selectedFood.fat * quantity * 100) / 100}g</div>
                  <div className="text-gray-500">Fat</div>
                </div>
              </div>
            </div>
          )}
          <button
            onClick={handleAddFood}
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-lg py-2 px-3 font-medium transition-all duration-200 shadow-lg flex items-center justify-center gap-1 text-sm"
          >
            <Plus size={14} />
            Add {quantity} serving{quantity !== 1 ? 's' : ''} to {selectedMeal}
          </button>
        </div>
      )}
    </div>
  );
};