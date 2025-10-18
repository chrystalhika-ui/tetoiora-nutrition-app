import React, { useState, useEffect, useCallback } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Coffee, Sun, Moon, AlertCircle } from 'lucide-react';

interface MealPlanEntry {
  breakfast: string;
  breakfastSnacks: [string, string, string];
  lunch: string;
  lunchSnacks: [string, string, string];
  dinner: string;
  dinnerSnacks: [string, string, string];
}

type WeekPlan = {
  [key: string]: MealPlanEntry;
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const createEmptyWeekPlan = (): WeekPlan => {
  const weekPlan: WeekPlan = {};
  DAYS.forEach(day => {
    weekPlan[day] = {
      breakfast: '',
      breakfastSnacks: ['', '', ''],
      lunch: '',
      lunchSnacks: ['', '', ''],
      dinner: '',
      dinnerSnacks: ['', '', ''],
    };
  });
  return weekPlan;
};

const createInitialPlans = (): { [week: number]: WeekPlan } => {
  const initialPlans: { [week: number]: WeekPlan } = {};
  for (let week = 1; week <= 6; week++) {
    initialPlans[week] = createEmptyWeekPlan();
  }
  return initialPlans;
};

export function MealPlanner() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [mealPlans, setMealPlans] = useState<{ [week: number]: WeekPlan }>(() => {
    try {
      const saved = localStorage.getItem('mealPlans');
      if (saved) {
        const parsed = JSON.parse(saved);

        if (!parsed || typeof parsed !== 'object') {
          throw new Error('Invalid meal plans structure');
        }

        const validatedPlans = createInitialPlans();

        for (let week = 1; week <= 6; week++) {
          if (parsed[week] && typeof parsed[week] === 'object') {
            DAYS.forEach(day => {
              if (parsed[week][day] && typeof parsed[week][day] === 'object') {
                const entry = parsed[week][day];
                if ('breakfast' in entry && 'lunch' in entry && 'dinner' in entry) {
                  validatedPlans[week][day] = {
                    breakfast: entry.breakfast || '',
                    breakfastSnacks: Array.isArray(entry.breakfastSnacks) && entry.breakfastSnacks.length === 3
                      ? [entry.breakfastSnacks[0] || '', entry.breakfastSnacks[1] || '', entry.breakfastSnacks[2] || '']
                      : ['', '', ''],
                    lunch: entry.lunch || '',
                    lunchSnacks: Array.isArray(entry.lunchSnacks) && entry.lunchSnacks.length === 3
                      ? [entry.lunchSnacks[0] || '', entry.lunchSnacks[1] || '', entry.lunchSnacks[2] || '']
                      : ['', '', ''],
                    dinner: entry.dinner || '',
                    dinnerSnacks: Array.isArray(entry.dinnerSnacks) && entry.dinnerSnacks.length === 3
                      ? [entry.dinnerSnacks[0] || '', entry.dinnerSnacks[1] || '', entry.dinnerSnacks[2] || '']
                      : ['', '', ''],
                  };
                }
              }
            });
          }
        }
        return validatedPlans;
      }
    } catch (e) {
      console.error('Error loading meal plans, resetting:', e);
      localStorage.removeItem('mealPlans');
    }

    return createInitialPlans();
  });

  useEffect(() => {
    // Validate structure on mount or when currentWeek changes
    if (!mealPlans || !mealPlans[currentWeek]) {
      console.log('Reinitializing meal plans due to missing data');
      setMealPlans(createInitialPlans());
      return;
    }
  }, [currentWeek]);

  useEffect(() => {
    try {
      if (mealPlans && Object.keys(mealPlans).length > 0) {
        localStorage.setItem('mealPlans', JSON.stringify(mealPlans));
      }
    } catch (e) {
      console.error('Error saving meal plans:', e);
      setError('Failed to save meal plans. Please refresh the page.');
    }
  }, [mealPlans]);

  const updateMeal = (week: number, day: string, field: keyof MealPlanEntry, value: string | [string, string, string]) => {
    setMealPlans(prev => {
      if (!prev[week]) {
        prev = { ...prev, [week]: createEmptyWeekPlan() };
      }
      if (!prev[week][day]) {
        prev[week][day] = {
          breakfast: '',
          breakfastSnacks: ['', '', ''],
          lunch: '',
          lunchSnacks: ['', '', ''],
          dinner: '',
          dinnerSnacks: ['', '', ''],
        };
      }
      return {
        ...prev,
        [week]: {
          ...prev[week],
          [day]: {
            ...prev[week][day],
            [field]: value,
          },
        },
      };
    });
  };

  const updateSnack = (week: number, day: string, mealType: 'breakfastSnacks' | 'lunchSnacks' | 'dinnerSnacks', index: number, value: string) => {
    setMealPlans(prev => {
      if (!prev[week]) {
        prev = { ...prev, [week]: createEmptyWeekPlan() };
      }
      if (!prev[week][day]) {
        prev[week][day] = {
          breakfast: '',
          breakfastSnacks: ['', '', ''],
          lunch: '',
          lunchSnacks: ['', '', ''],
          dinner: '',
          dinnerSnacks: ['', '', ''],
        };
      }
      const newSnacks = [...prev[week][day][mealType]] as [string, string, string];
      newSnacks[index] = value;
      return {
        ...prev,
        [week]: {
          ...prev[week],
          [day]: {
            ...prev[week][day],
            [mealType]: newSnacks,
          },
        },
      };
    });
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-start gap-3">
        <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
        <div>
          <h3 className="text-red-800 font-semibold mb-1">Error Loading Meal Planner</h3>
          <p className="text-red-700 text-sm mb-3">{error}</p>
          <button
            onClick={() => {
              localStorage.removeItem('mealPlans');
              window.location.reload();
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Clear Data & Reload
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Week Navigation */}
      <div className="flex items-center justify-between bg-gradient-to-r from-orange-400 via-pink-400 to-purple-500 p-6 rounded-xl shadow-lg">
        <button
          onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
          disabled={currentWeek === 1}
          className="p-3 rounded-xl bg-white/90 shadow-md hover:bg-white hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
        >
          <ChevronLeft size={24} className="text-purple-600" />
        </button>

        <div className="flex items-center gap-3">
          <Calendar size={28} className="text-white drop-shadow-md" />
          <h2 className="text-2xl font-bold text-white drop-shadow-md">Week {currentWeek} of 6</h2>
        </div>

        <button
          onClick={() => setCurrentWeek(Math.min(6, currentWeek + 1))}
          disabled={currentWeek === 6}
          className="p-3 rounded-xl bg-white/90 shadow-md hover:bg-white hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
        >
          <ChevronRight size={24} className="text-purple-600" />
        </button>
      </div>

      {/* Meal Plan Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DAYS.map((day, dayIndex) => (
          <div key={day} className="bg-white rounded-xl shadow-lg border-2 border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-4">
              <h3 className="text-xl font-bold text-white drop-shadow-md">{day}</h3>
            </div>

            <div className="p-4 space-y-3">
              {/* Breakfast Section */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-orange-100 rounded-lg">
                    <Coffee size={16} className="text-orange-600" />
                  </div>
                  <label className="text-sm font-bold text-gray-800">Breakfast</label>
                </div>
                <input
                  type="text"
                  value={mealPlans[currentWeek]?.[day]?.breakfast || ''}
                  onChange={(e) => updateMeal(currentWeek, day, 'breakfast', e.target.value)}
                  className="w-full px-3 py-2 border-2 border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-sm shadow-sm transition-all duration-200 hover:border-orange-300"
                  placeholder="What's for breakfast?"
                />

                <div className="ml-3 pl-3 border-l-2 border-orange-200 space-y-1">
                  <p className="text-xs font-semibold text-gray-500">Protein Snacks</p>
                  {[0, 1, 2].map(index => (
                    <input
                      key={index}
                      type="text"
                      value={mealPlans[currentWeek]?.[day]?.breakfastSnacks[index] || ''}
                      onChange={(e) => updateSnack(currentWeek, day, 'breakfastSnacks', index, e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-orange-200 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-300 focus:border-transparent text-xs bg-orange-50/50 hover:bg-orange-50 transition-colors"
                      placeholder={`Snack ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Lunch Section */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-yellow-100 rounded-lg">
                    <Sun size={16} className="text-yellow-600" />
                  </div>
                  <label className="text-sm font-bold text-gray-800">Lunch</label>
                </div>
                <input
                  type="text"
                  value={mealPlans[currentWeek]?.[day]?.lunch || ''}
                  onChange={(e) => updateMeal(currentWeek, day, 'lunch', e.target.value)}
                  className="w-full px-3 py-2 border-2 border-yellow-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm shadow-sm transition-all duration-200 hover:border-yellow-300"
                  placeholder="What's for lunch?"
                />

                <div className="ml-3 pl-3 border-l-2 border-yellow-200 space-y-1">
                  <p className="text-xs font-semibold text-gray-500">Protein Snacks</p>
                  {[0, 1, 2].map(index => (
                    <input
                      key={index}
                      type="text"
                      value={mealPlans[currentWeek]?.[day]?.lunchSnacks[index] || ''}
                      onChange={(e) => updateSnack(currentWeek, day, 'lunchSnacks', index, e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-yellow-200 rounded-md focus:outline-none focus:ring-1 focus:ring-yellow-300 focus:border-transparent text-xs bg-yellow-50/50 hover:bg-yellow-50 transition-colors"
                      placeholder={`Snack ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Dinner Section */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-indigo-100 rounded-lg">
                    <Moon size={16} className="text-indigo-600" />
                  </div>
                  <label className="text-sm font-bold text-gray-800">Dinner</label>
                </div>
                <input
                  type="text"
                  value={mealPlans[currentWeek]?.[day]?.dinner || ''}
                  onChange={(e) => updateMeal(currentWeek, day, 'dinner', e.target.value)}
                  className="w-full px-3 py-2 border-2 border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm shadow-sm transition-all duration-200 hover:border-indigo-300"
                  placeholder="What's for dinner?"
                />

                <div className="ml-3 pl-3 border-l-2 border-indigo-200 space-y-1">
                  <p className="text-xs font-semibold text-gray-500">Protein Snacks</p>
                  {[0, 1, 2].map(index => (
                    <input
                      key={index}
                      type="text"
                      value={mealPlans[currentWeek]?.[day]?.dinnerSnacks[index] || ''}
                      onChange={(e) => updateSnack(currentWeek, day, 'dinnerSnacks', index, e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-indigo-200 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300 focus:border-transparent text-xs bg-indigo-50/50 hover:bg-indigo-50 transition-colors"
                      placeholder={`Snack ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
