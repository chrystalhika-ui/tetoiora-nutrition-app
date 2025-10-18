export interface Food {
  category: string;
  foodChoice: string;
  servingSize: string;
  gramsOrMls: string;
  carbs: number;
  protein: number;
  fat: number;
}

export interface Supplement {
  supplementTime: string;
  supplementName: string;
}

export interface TrackedFood extends Food {
  id: string;
  quantity: number;
  timestamp: Date;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';
  timeEaten?: string;
}

export interface MacroTotals {
  carbs: number;
  protein: number;
  fat: number;
  calories: number;
}

export interface DailyGoals {
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
}

export interface DailyEntry {
  date: string;
  day: number;
  week: number;
  trackedFoods: TrackedFood[];
  completedSupplements: string[];
  completedHabits: string[];
  macroTotals: MacroTotals;
  currentWeight?: number;
  stepCount?: number;
  waterIntake?: number;
  energyLevel?: number;
}