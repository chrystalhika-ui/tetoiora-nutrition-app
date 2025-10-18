import React, { useState, useEffect, useMemo } from 'react';
import { Search, Target, Pill, Calendar, Share2, LogIn, LogOut, User as UserIcon, Utensils, Info, RefreshCw, Scale, Activity, Droplets, Zap, Camera, Download } from 'lucide-react';
import { useAuth } from './contexts/AuthContext';
import { useNutritionData } from './hooks/useNutritionData';
import { useDateCycleTracker } from './hooks/useDateCycleTracker';
import { Food, TrackedFood, MacroTotals, DailyGoals } from './types/nutrition';
import { FoodCard } from './components/FoodCard';
import { CategoryFilter } from './components/CategoryFilter';
import { SearchBar } from './components/SearchBar';
import { MacroSummary } from './components/MacroSummary';
import { TrackedFoodsList } from './components/TrackedFoodsList';
import { SupplementSchedule } from './components/SupplementSchedule';
import { TabNavigation } from './components/TabNavigation';
import { MealLogger } from './components/MealLogger';
import { DateCycleTracker } from './components/DateCycleTracker';
import { WeightTracker } from './components/WeightTracker';
import { DailyHabitsTracker } from './components/DailyHabitsTracker';
import { SupplementRegime } from './components/SupplementRegime';
import { MealGuide } from './components/MealGuide';
import { DailyMetricsTracker } from './components/DailyMetricsTracker';
import { MealPlanner } from './components/MealPlanner';
import { AuthModal } from './components/AuthModal';

function App() {
  const { foods, supplements, loading, error } = useNutritionData();
  const {
    selectedDate,
    cycleStartDate,
    day,
    week,
    hasUnsavedChanges,
    startingWeight,
    weightStats,
    changeDate,
    changeCycleStartDate,
    changeStartingWeight,
    saveEntry,
    loadEntry,
    markUnsavedChanges,
    savedEntries,
  } = useDateCycleTracker();
  
  const [activeTab, setActiveTab] = useState('tracking');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [trackedFoods, setTrackedFoods] = useState<TrackedFood[]>([]);
  const [completedSupplements, setCompletedSupplements] = useState<string[]>([]);
  const [completedHabits, setCompletedHabits] = useState<string[]>([]);
  const [currentWeight, setCurrentWeight] = useState<number | null>(null);
  const [stepCount, setStepCount] = useState<number | null>(null);
  const [waterIntake, setWaterIntake] = useState<number | null>(null);
  const [energyLevel, setEnergyLevel] = useState<number | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const dailyGoals: DailyGoals = {
    calories: 2000,
    carbs: 250,
    protein: 150,
    fat: 65,
  };

  const tabs = [
    { id: 'tracking', label: 'Tracking', icon: <Search size={16} /> },
    { id: 'daily-entries', label: 'Daily Entries', icon: <Calendar size={16} /> },
    { id: 'meal-planner', label: 'Meal Planner', icon: <Utensils size={16} /> },
    { id: 'info', label: 'Info', icon: <Info size={16} /> },
  ];

  const categories = useMemo(() => {
    return Array.from(new Set(foods.map(food => food.category))).sort();
  }, [foods]);

  const filteredFoods = useMemo(() => {
    return foods.filter(food => {
      const matchesSearch = food.foodChoice.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           food.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [foods, searchTerm, selectedCategory]);

  const macroTotals = useMemo((): MacroTotals => {
    const totals = trackedFoods.reduce(
      (acc, food) => ({
        carbs: acc.carbs + (food.carbs * food.quantity),
        protein: acc.protein + (food.protein * food.quantity),
        fat: acc.fat + (food.fat * food.quantity),
        calories: acc.calories + (((food.carbs * 4) + (food.protein * 4) + (food.fat * 9)) * food.quantity),
      }),
      { carbs: 0, protein: 0, fat: 0, calories: 0 }
    );
    return totals;
  }, [trackedFoods]);

  const addFood = (food: Food) => {
    const newTrackedFood: TrackedFood = {
      ...food,
      id: Date.now().toString(),
      quantity: 1,
      timestamp: new Date(),
      mealType: 'Breakfast',
    };
    setTrackedFoods(prev => [...prev, newTrackedFood]);
    markUnsavedChanges();
  };

  const addFoodWithMeal = (food: Food, mealType: string, quantity: number, timeEaten?: string) => {
    const newTrackedFood: TrackedFood = {
      ...food,
      id: Date.now().toString(),
      quantity: quantity,
      timestamp: new Date(),
      mealType: mealType as 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks',
      timeEaten,
    };
    setTrackedFoods(prev => [...prev, newTrackedFood]);
    markUnsavedChanges();
  };

  const removeFood = (id: string) => {
    setTrackedFoods(prev => prev.filter(food => food.id !== id));
    markUnsavedChanges();
  };

  const updateFoodQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFood(id);
      return;
    }
    setTrackedFoods(prev => 
      prev.map(food => food.id === id ? { ...food, quantity } : food)
    );
    markUnsavedChanges();
  };

  const toggleSupplementComplete = (supplementId: string) => {
    setCompletedSupplements(prev => 
      prev.includes(supplementId) 
        ? prev.filter(id => id !== supplementId)
        : [...prev, supplementId]
    );
    markUnsavedChanges();
  };

  const toggleHabitComplete = (habitId: string) => {
    setCompletedHabits(prev =>
      prev.includes(habitId)
        ? prev.filter(id => id !== habitId)
        : [...prev, habitId]
    );
    markUnsavedChanges();
  };

  const handleResetAllTabs = () => {
    if (window.confirm('Are you sure you want to reset all data across all tabs? This action cannot be undone.')) {
      setTrackedFoods([]);
      setCompletedSupplements([]);
      setCompletedHabits([]);
      setCurrentWeight(null);
      setStepCount(null);
      setWaterIntake(null);
      setEnergyLevel(null);
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleDownloadProject = () => {
    const link = document.createElement('a');
    link.href = '/tetoiora-nutrition-app.tar.gz';
    link.download = 'tetoiora-nutrition-app.tar.gz';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWeightChange = (weight: number | null) => {
    setCurrentWeight(weight);
    markUnsavedChanges();
  };

  const handleStartingWeightChange = (weight: number | null) => {
    changeStartingWeight(weight);
  };

  const handleStepCountChange = (steps: number | null) => {
    setStepCount(steps);
    markUnsavedChanges();
  };

  const handleWaterIntakeChange = (liters: number | null) => {
    setWaterIntake(liters);
    markUnsavedChanges();
  };

  const handleEnergyLevelChange = (level: number | null) => {
    setEnergyLevel(level);
    markUnsavedChanges();
  };

  const handleSaveData = () => {
    saveEntry(
      trackedFoods, 
      completedSupplements, 
      completedHabits, 
      macroTotals, 
      currentWeight || undefined,
      stepCount || undefined,
      waterIntake || undefined,
      energyLevel || undefined
    );
  };

  const handleDateChange = (newDate: string) => {
    // Load data for the new date
    const savedEntry = loadEntry(newDate);
    if (savedEntry) {
      setTrackedFoods(savedEntry.trackedFoods);
      setCompletedSupplements(savedEntry.completedSupplements);
      setCompletedHabits(savedEntry.completedHabits || []);
      setCurrentWeight(savedEntry.currentWeight || null);
      setStepCount(savedEntry.stepCount || null);
      setWaterIntake(savedEntry.waterIntake || null);
      setEnergyLevel(savedEntry.energyLevel || null);
    } else {
      // Reset to empty state for new date
      setTrackedFoods([]);
      setCompletedSupplements([]);
      setCompletedHabits([]);
      setCurrentWeight(null);
      setStepCount(null);
      setWaterIntake(null);
      setEnergyLevel(null);
    }
    changeDate(newDate);
    setIsInitialized(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Te Toiora - The Pinnacle of Wellness',
        text: 'Check out this amazing nutrition tracking app!',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleScreenshot = async () => {
    try {
      const html2canvas = (await import('html2canvas')).default;

      window.scrollTo(0, 0);

      const element = document.getElementById('root') || document.body;

      const canvas = await html2canvas(element, {
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,
      });

      canvas.toBlob(async (blob) => {
        if (!blob) {
          alert('Failed to generate screenshot');
          return;
        }

        const dateStr = new Date().toISOString().split('T')[0];
        const file = new File([blob], `te-toiora-${dateStr}.png`, { type: 'image/png' });

        if (navigator.share && navigator.canShare?.({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: 'Te Toiora - The Pinnacle of Wellness',
              text: 'My wellness tracking data',
            });
          } catch (err: any) {
            if (err.name !== 'AbortError') {
              console.error('Error sharing:', err);
              downloadScreenshot(blob);
            }
          }
        } else {
          downloadScreenshot(blob);
        }
      }, 'image/png');
    } catch (error) {
      console.error('Error capturing screenshot:', error);
      alert(`Failed to capture screenshot. ${error instanceof Error ? error.message : 'Please try again.'}`);
    }
  };

  const downloadScreenshot = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `te-toiora-${selectedDate}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const { user, signIn, signUp, signOut } = useAuth();

  const handleSignIn = async (email: string, password: string) => {
    await signIn(email, password);
  };

  const handleSignUp = async (email: string, password: string) => {
    await signUp(email, password);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Failed to sign out:', error);
      alert('Failed to sign out. Please try again.');
    }
  };

  // Validate and clean up corrupted localStorage on mount
  useEffect(() => {
    try {
      const mealPlans = localStorage.getItem('mealPlans');
      if (mealPlans) {
        const parsed = JSON.parse(mealPlans);
        if (!parsed || typeof parsed !== 'object') {
          console.log('Removing corrupted mealPlans data');
          localStorage.removeItem('mealPlans');
        }
      }
    } catch (e) {
      console.log('Removing corrupted mealPlans data');
      localStorage.removeItem('mealPlans');
    }
  }, []);

  // Load data for the current selected date when component first mounts and savedEntries loads
  useEffect(() => {
    if (!isInitialized && Object.keys(savedEntries).length >= 0) {
      const savedEntry = loadEntry(selectedDate);
      if (savedEntry) {
        setTrackedFoods(savedEntry.trackedFoods);
        setCompletedSupplements(savedEntry.completedSupplements);
        setCompletedHabits(savedEntry.completedHabits || []);
        setCurrentWeight(savedEntry.currentWeight || null);
        setStepCount(savedEntry.stepCount || null);
        setWaterIntake(savedEntry.waterIntake || null);
        setEnergyLevel(savedEntry.energyLevel || null);
      }
      setIsInitialized(true);
    }
  }, [savedEntries, selectedDate, loadEntry, isInitialized]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading nutrition data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to Load Data</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <header className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex-1"></div>
            <div className="flex flex-col items-center gap-3">
              <div>
                <h1 className="text-7xl font-normal text-white text-center drop-shadow-lg" style={{ fontFamily: '"Brush Script MT", "Lucida Handwriting", "Apple Chancery", cursive' }}>Te Toiora</h1>
                <p className="text-sm text-white/90 text-center drop-shadow-md" style={{ fontFamily: 'cursive' }}>The Pinnacle of Wellness</p>
              </div>
            </div>
            <div className="flex-1 flex justify-end items-center gap-3">
              <button
                onClick={handleScreenshot}
                className="bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-all duration-200 backdrop-blur-sm border border-white/20"
                title="Capture & Share Full Page Screenshot"
              >
                <Camera size={20} />
              </button>
              <button
                onClick={handleShare}
                className="bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-all duration-200 backdrop-blur-sm border border-white/20"
                title="Share Te Toiora"
              >
                <Share2 size={20} />
              </button>
              {user ? (
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 backdrop-blur-sm border border-white/20 rounded-full px-3 py-2 flex items-center gap-2">
                    <UserIcon size={16} className="text-white" />
                    <span className="text-sm text-white font-medium">{user.email?.split('@')[0]}</span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-all duration-200 backdrop-blur-sm border border-white/20"
                    title="Sign out"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-all duration-200 backdrop-blur-sm border border-white/20 flex items-center gap-2 px-4"
                  title="Sign in"
                >
                  <LogIn size={18} />
                  <span className="text-sm font-medium">Sign In</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DateCycleTracker
          selectedDate={selectedDate}
          cycleStartDate={cycleStartDate}
          day={day}
          week={week}
          onDateChange={handleDateChange}
          onCycleStartDateChange={changeCycleStartDate}
          onSaveData={handleSaveData}
          hasUnsavedChanges={hasUnsavedChanges}
        />

        <TabNavigation 
          tabs={tabs} 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />

        {activeTab === 'tracking' && (
          <div>
            <div className="mb-6">
              <WeightTracker
                currentWeight={currentWeight || undefined}
                dailyChange={weightStats.dailyChange}
                totalLoss={weightStats.totalLoss}
                startingWeight={startingWeight}
                onWeightChange={handleWeightChange}
                onStartingWeightChange={handleStartingWeightChange}
              />
            </div>
            <div className="mb-6">
              <DailyMetricsTracker
                stepCount={stepCount ?? undefined}
                waterIntake={waterIntake ?? undefined}
                energyLevel={energyLevel ?? undefined}
                onStepCountChange={handleStepCountChange}
                onWaterIntakeChange={handleWaterIntakeChange}
                onEnergyLevelChange={handleEnergyLevelChange}
              />
            </div>
            <div className="mb-6">
              <SupplementSchedule
                supplements={supplements}
                completedSupplements={completedSupplements}
                onToggleComplete={toggleSupplementComplete}
              />
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <MealLogger
                  foods={foods}
                  onAddFood={addFoodWithMeal}
                />
              </div>
              <div>
                <TrackedFoodsList
                  trackedFoods={trackedFoods}
                  onRemove={removeFood}
                  onUpdateQuantity={updateFoodQuantity}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'daily-entries' && (
          <div className="space-y-6">
            <div className="space-y-4">
              {/* Weight and Metrics Summary */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
                  <div className="bg-blue-50 p-2 rounded border border-blue-200">
                    <div className="text-xs text-blue-800">Starting Weight</div>
                    <div className="text-lg font-bold text-blue-600">{startingWeight?.toFixed(1) ?? '--'}</div>
                    <div className="text-xs text-blue-600">kg</div>
                  </div>
                  <div className="bg-purple-50 p-2 rounded border border-purple-200">
                    <div className="text-xs text-purple-800">Current Weight</div>
                    <div className="text-lg font-bold text-purple-600">{currentWeight?.toFixed(1) ?? '--'}</div>
                    <div className="text-xs text-purple-600">kg</div>
                  </div>
                  <div className="bg-yellow-50 p-2 rounded border border-yellow-200">
                    <div className="text-xs text-yellow-800">Daily Change</div>
                    <div className={`text-lg font-bold ${weightStats.dailyChange === null ? 'text-gray-500' : weightStats.dailyChange > 0 ? 'text-red-600' : weightStats.dailyChange < 0 ? 'text-green-600' : 'text-gray-600'}`}>
                      {weightStats.dailyChange !== null ? (weightStats.dailyChange >= 0 ? '+' : '') + weightStats.dailyChange.toFixed(1) : '--'}
                    </div>
                    <div className="text-xs text-yellow-600">kg</div>
                  </div>
                  <div className="bg-green-50 p-2 rounded border border-green-200">
                    <div className="text-xs text-green-800">Total Loss</div>
                    <div className="text-lg font-bold text-green-600">{weightStats.totalLoss !== null ? Math.abs(weightStats.totalLoss).toFixed(1) : '--'}</div>
                    <div className="text-xs text-green-600">kg</div>
                  </div>
                  <div className="bg-green-50 p-2 rounded border border-green-200">
                    <div className="text-xs text-green-800">Steps</div>
                    <div className="text-lg font-bold text-green-600">{stepCount !== null ? stepCount.toLocaleString() : '--'}</div>
                    <div className="text-xs text-green-600">steps</div>
                  </div>
                  <div className="bg-blue-50 p-2 rounded border border-blue-200">
                    <div className="text-xs text-blue-800">Water</div>
                    <div className="text-lg font-bold text-blue-600">{waterIntake !== null ? waterIntake.toFixed(1) : '--'}</div>
                    <div className="text-xs text-blue-600">liters</div>
                  </div>
                  <div className="bg-yellow-50 p-2 rounded border border-yellow-200">
                    <div className="text-xs text-yellow-800">Energy</div>
                    <div className="text-lg font-bold text-yellow-600">{energyLevel !== null ? energyLevel : '--'}</div>
                    <div className="text-xs text-yellow-600">/10</div>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-4">
                <MacroSummary totals={macroTotals} goals={dailyGoals} />
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Pill className="text-purple-600" size={20} />
                    <h2 className="text-lg font-semibold text-gray-900">Supplements</h2>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                  {['Morning', 'Midday', 'Evening'].map((time) => {
                    const timeSupplements = supplements.filter(s => s.supplementTime === time);
                    const completedCount = timeSupplements.filter((_, index) =>
                      completedSupplements.includes(`${time}-${timeSupplements[index]?.supplementName}-${index}`)
                    ).length;
                    const totalCount = timeSupplements.length;
                    const percentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
                    const timeIcons = { Morning: '🌅', Midday: '☀️', Evening: '🌙' };

                    return (
                      <div key={time} className="text-center p-1 bg-gray-50 rounded">
                        <div className="mb-0.5">
                          <span className="text-sm">{timeIcons[time as keyof typeof timeIcons]}</span>
                          <div className="text-xs font-medium text-gray-700">{time}</div>
                        </div>
                        <div className="text-sm font-bold text-purple-600 mb-0.5">
                          {completedCount}/{totalCount}
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1 mb-0.5">
                          <div
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-1 rounded-full transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  </div>
                </div>
              </div>
              <div className="grid lg:grid-cols-1 gap-4">
                <div>
                <TrackedFoodsList
                  trackedFoods={trackedFoods}
                  onRemove={removeFood}
                  onUpdateQuantity={updateFoodQuantity}
                />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'meal-planner' && (
          <div className="space-y-6">
            <MealPlanner />
          </div>
        )}

        {activeTab === 'info' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Wellness Reference Guide</h2>

              {/* Daily Habits Reference and Coach Admin side by side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Target size={20} className="text-blue-600" />
                  Daily Habits Reference
                </h3>
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 border border-blue-200">
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">⚖️</span>
                      <span>Weigh yourself every morning after going toilet</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📝</span>
                      <span>Add weight and previous days step count to template</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📤</span>
                      <span>Send template and previous days kai journal to coach/chat</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🎧</span>
                      <span>Listen to daily to N21</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">✍️</span>
                      <span>Fill in LLL, NSV and Notes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🚶</span>
                      <span>Walk 5000 steps before breakfast</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🍽️</span>
                      <span>Eat within an hour of waking up</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🚫</span>
                      <span className="font-medium text-red-600">DON'T LET YOURSELF GET HUNGRY!</span>
                    </div>
                  </div>
                </div>
              </div>

                {/* Coach Admin & Rego Dates */}
                <div>
                <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Target size={20} className="text-orange-600" />
                  Coach Admin & Rego Dates
                </h3>
                <div className="bg-gradient-to-r from-orange-50 via-pink-50 to-purple-50 rounded-lg p-3 border border-orange-200">
                  <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">AMWAY Customer #</label>
                      <input type="text" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-orange-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">N21 Log on #</label>
                      <input type="text" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-orange-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">N21 Rollover (days)</label>
                      <input type="text" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-orange-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
                      <input type="text" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-orange-400" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-700 mb-1">Rego Date</label>
                      <input type="date" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-pink-400" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">1st Shop Expiry</label>
                        <input type="date" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-pink-400" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">1st Coupon $</label>
                        <input type="text" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-pink-400" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">2nd Shop Expiry</label>
                        <input type="date" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-pink-400" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">2nd Coupon $</label>
                        <input type="text" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-pink-400" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">3rd Shop Expiry</label>
                        <input type="date" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-pink-400" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">3rd Coupon $</label>
                        <input type="text" className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-pink-400" />
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </div>

              {/* Supplement Regime and Meal Guide side by side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Supplement Regime Reference */}
                <div>
                <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Pill size={20} className="text-orange-600" />
                  Supplement Regime Reference
                </h3>
                <div className="space-y-2">
                  {/* Pre-Breakfast */}
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-2 border border-yellow-200">
                    <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
                      <span className="text-lg">🌅</span>
                      Pre-Breakfast
                    </h4>
                    <div className="grid grid-cols-3 gap-1 text-xs">
                      <div className="flex items-center gap-1"><span>😴</span>Wake</div>
                      <div className="flex items-center gap-1"><span>🚽</span>Wee</div>
                      <div className="flex items-center gap-1"><span>⚖️</span>Weigh</div>
                      <div className="flex items-center gap-1"><span>✍️</span>Write & send</div>
                      <div className="flex items-center gap-1"><span>💧</span>Muscle Multiple</div>
                      <div className="flex items-center gap-1"><span>🌿</span>Rhodiola</div>
                      <div className="flex items-center gap-1"><span>🚶</span>Walk</div>
                      <div className="flex items-center gap-1"><span>🌾</span>Fibre</div>
                      <div className="flex items-center gap-1"><span>🚿</span>Shower</div>
                    </div>
                  </div>

                  {/* Breakfast */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-2 border border-green-200">
                    <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
                      <span className="text-lg">🌅</span>
                      Breakfast
                    </h4>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div className="flex items-center gap-1"><span>🍳</span>Eat breaky</div>
                      <div className="flex items-center gap-1"><span>🌈</span>3x Colour double</div>
                      <div className="flex items-center gap-1"><span>🍎</span>1x fruit & veg</div>
                      <div className="flex items-center gap-1"><span>🐟</span>1-2x omega 3</div>
                    </div>
                  </div>

                  {/* Lunch */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2 border border-purple-200">
                    <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
                      <span className="text-lg">☀️</span>
                      Lunch time
                    </h4>
                    <div className="grid grid-cols-3 gap-1 text-xs">
                      <div className="flex items-center gap-1"><span>🌾</span>1-2x fibre</div>
                      <div className="flex items-center gap-1"><span>🥗</span>Eat Lunch</div>
                      <div className="flex items-center gap-1"><span>🌈</span>3x Colour double</div>
                      <div className="flex items-center gap-1"><span>🐟</span>1-2x omega 3</div>
                      <div className="flex items-center gap-1"><span>🍎</span>1x fruit & veg</div>
                    </div>
                  </div>

                  {/* Dinner */}
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-2 border border-indigo-200">
                    <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
                      <span className="text-lg">🌙</span>
                      Dinner time
                    </h4>
                    <div className="grid grid-cols-3 gap-1 text-xs">
                      <div className="flex items-center gap-1"><span>🌾</span>1-2x fibre</div>
                      <div className="flex items-center gap-1"><span>🍽️</span>Eat Dinner</div>
                      <div className="flex items-center gap-1"><span>🐟</span>1-2x omega 3</div>
                    </div>
                  </div>

                  {/* Bedtime */}
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-2 border border-gray-200">
                    <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2 text-xs">
                      <span className="text-lg">🌜</span>
                      Bedtime
                    </h4>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div className="flex items-center gap-1"><span>🦠</span>1x probiotic</div>
                      <div className="flex items-center gap-1"><span>✨</span>1x magnesium</div>
                    </div>
                    <div className="mt-1 p-1 bg-purple-100 rounded text-center">
                      <span className="text-xs text-purple-800 font-medium">🌟 Have a wonderful sleep 🌟</span>
                    </div>
                  </div>
                </div>
                </div>

                {/* Meal Guide Reference */}
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Utensils size={20} className="text-purple-600" />
                    Meal Guide Reference
                  </h3>
                  <MealGuide />
                </div>
              </div>

              {/* Download Project and Reset All Button */}
              <div className="mt-6 flex flex-col items-center gap-4">
                <button
                  onClick={handleDownloadProject}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200"
                >
                  <Download size={20} />
                  Download Project Files
                </button>

                <button
                  onClick={handleResetAllTabs}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200"
                >
                  <RefreshCw size={20} />
                  Reset All Tabs
                </button>
                <p className="mt-2 text-xs text-gray-500 text-center max-w-md">
                  This will clear all tracked foods, supplements, habits, metrics, and saved entries across all tabs. This action cannot be undone.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSignIn={handleSignIn}
          onSignUp={handleSignUp}
        />
      )}
    </div>
  );
}

export default App;