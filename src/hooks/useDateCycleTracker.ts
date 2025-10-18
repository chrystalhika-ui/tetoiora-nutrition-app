import { useState, useEffect, useMemo } from 'react';
import { TrackedFood, DailyEntry, MacroTotals } from '../types/nutrition';

interface WeightStats {
  dailyChange: number | null;
  totalLoss: number | null;
}

export const useDateCycleTracker = () => {
  const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  
  const [cycleStartDate, setCycleStartDate] = useState(() => {
    const saved = localStorage.getItem('teToioraCycleStartDate');
    return saved || new Date().toISOString().split('T')[0];
  });
  
  const [savedEntries, setSavedEntries] = useState<Record<string, DailyEntry>>({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [startingWeight, setStartingWeight] = useState<number | null>(() => {
    const saved = localStorage.getItem('teToioraStartingWeight');
    return saved ? parseFloat(saved) : null;
  });

  // Load saved entries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('teToioraDailyEntries');
    if (saved) {
      try {
        setSavedEntries(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading saved entries:', error);
      }
    }
  }, []);

  // Save cycle start date to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('teToioraCycleStartDate', cycleStartDate);
  }, [cycleStartDate]);

  // Save starting weight to localStorage when it changes
  useEffect(() => {
    if (startingWeight !== null) {
      localStorage.setItem('teToioraStartingWeight', startingWeight.toString());
    }
  }, [startingWeight]);

  // Calculate day and week based on selected date and cycle start date
  const { day: calculatedDay, week: calculatedWeek } = useMemo(() => {
    const startDate = new Date(cycleStartDate);
    const currentDate = new Date(selectedDate);
    const diffTime = currentDate.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

    // Calculate day and week within the current cycle (42 days = 6 weeks)
    const dayInCycle = Math.max(1, diffDays > 0 ? ((diffDays - 1) % 42) + 1 : 1);
    const weekInCycle = Math.min(6, Math.max(1, Math.ceil(dayInCycle / 7)));

    return {
      day: dayInCycle,
      week: weekInCycle,
    };
  }, [selectedDate, cycleStartDate]);

  const day = calculatedDay;
  const week = calculatedWeek;

  // Calculate weight statistics
  const weightStats = useMemo((): WeightStats => {
    const currentEntry = savedEntries[selectedDate];
    const currentWeight = currentEntry?.currentWeight;
    
    if (!currentWeight) {
      return { dailyChange: null, totalLoss: null };
    }

    // Calculate daily change (compare with previous day)
    const currentDate = new Date(selectedDate);
    const previousDate = new Date(currentDate);
    previousDate.setDate(previousDate.getDate() - 1);
    const previousDateStr = previousDate.toISOString().split('T')[0];
    const previousEntry = savedEntries[previousDateStr];
    const previousWeight = previousEntry?.currentWeight;
    
    const dailyChange = previousWeight ? currentWeight - previousWeight : null;
    
    // Calculate total loss (compare with starting weight)
    const totalLoss = startingWeight ? startingWeight - currentWeight : null;
    
    return { dailyChange, totalLoss };
  }, [selectedDate, savedEntries, startingWeight]);

  const saveEntry = (
    trackedFoods: TrackedFood[], 
    completedSupplements: string[], 
    completedHabits: string[], 
    macroTotals: MacroTotals, 
    currentWeight?: number,
    stepCount?: number,
    waterIntake?: number,
    energyLevel?: number
  ) => {
    const entry: DailyEntry = {
      date: selectedDate,
      day,
      week,
      trackedFoods,
      completedSupplements,
      completedHabits,
      macroTotals,
      currentWeight,
      stepCount,
      waterIntake,
      energyLevel,
    };

    const newEntries = { ...savedEntries, [selectedDate]: entry };
    setSavedEntries(newEntries);
    localStorage.setItem('teToioraDailyEntries', JSON.stringify(newEntries));
    setHasUnsavedChanges(false);
  };

  const loadEntry = (date: string) => {
    const entry = savedEntries[date] || null;
    return entry;
  };

  const markUnsavedChanges = () => {
    setHasUnsavedChanges(true);
  };

  const changeDate = (newDate: string) => {
    setSelectedDate(newDate);
    setHasUnsavedChanges(false);
  };

  const changeCycleStartDate = (newStartDate: string) => {
    setCycleStartDate(newStartDate);
  };

  const changeStartingWeight = (weight: number | null) => {
    setStartingWeight(weight);
  };

  return {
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
  };
};