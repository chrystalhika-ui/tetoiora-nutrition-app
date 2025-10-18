import React from 'react';
import { CheckCircle, Target } from 'lucide-react';

interface DailyHabitsTrackerProps {
  completedHabits: string[];
  onToggleHabit: (habitId: string) => void;
}

export const DailyHabitsTracker: React.FC<DailyHabitsTrackerProps> = ({
  completedHabits,
  onToggleHabit,
}) => {
  const habits = [
    { id: 'weigh-morning', label: 'Weigh yourself every morning after going toilet', icon: '⚖️' },
    { id: 'add-weight', label: 'Add weight and previous days step count to template', icon: '📝' },
    { id: 'send-template', label: 'Send template and previous days kai journal to coach/chat', icon: '📤' },
    { id: 'listen-n21', label: 'Listen to daily to N21', icon: '🎧' },
    { id: 'fill-lll-nsv', label: 'Fill in LLL, NSV and Notes', icon: '✍️' },
    { id: 'walk-5000', label: 'Walk 5000 steps before breakfast', icon: '🚶' },
    { id: 'eat-within-hour', label: 'Eat within an hour of waking up', icon: '🍽️' },
    { id: 'no-hunger', label: "DON'T LET YOURSELF GET HUNGRY!", icon: '🚫' },
  ];

  const completedCount = habits.filter(habit => completedHabits.includes(habit.id)).length;
  const progressPercentage = (completedCount / habits.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Target size={20} className="text-blue-600" />
            Daily Habits
          </h2>
          <div className="text-sm text-gray-600">
            {completedCount}/{habits.length} completed
          </div>
        </div>
        <div className="mt-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
      <div className="p-4 space-y-3">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-colors duration-200 ${
              completedHabits.includes(habit.id)
                ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <button
              onClick={() => onToggleHabit(habit.id)}
              className={`flex-shrink-0 transition-colors duration-200 ${
                completedHabits.includes(habit.id)
                  ? 'text-green-600'
                  : 'text-gray-400 hover:text-green-500'
              }`}
            >
              <CheckCircle size={20} />
            </button>
            <span className="text-lg mr-2">{habit.icon}</span>
            <span
              className={`text-sm flex-1 ${
                completedHabits.includes(habit.id)
                  ? 'text-green-900 line-through'
                  : 'text-gray-900'
              }`}
            >
              {habit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};