import React from 'react';
import { Calendar, Save, ChevronLeft, ChevronRight } from 'lucide-react';

interface DateCycleTrackerProps {
  selectedDate: string;
  day: number;
  week: number;
  cycleStartDate: string;
  onDateChange: (date: string) => void;
  onCycleStartDateChange: (startDate: string) => void;
  onSaveData: () => void;
  hasUnsavedChanges: boolean;
}

export const DateCycleTracker: React.FC<DateCycleTrackerProps> = ({
  selectedDate,
  day,
  week,
  cycleStartDate,
  onDateChange,
  onCycleStartDateChange,
  onSaveData,
  hasUnsavedChanges,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handlePreviousDay = () => {
    const currentDate = new Date(selectedDate);
    currentDate.setDate(currentDate.getDate() - 1);
    onDateChange(currentDate.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const currentDate = new Date(selectedDate);
    currentDate.setDate(currentDate.getDate() + 1);
    onDateChange(currentDate.toISOString().split('T')[0]);
  };

  const handleToday = () => {
    onDateChange(new Date().toISOString().split('T')[0]);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 mb-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 px-2 py-1 rounded-lg flex items-center gap-2">
            <span className="font-medium text-orange-800 text-xs">Cycle Start</span>
            <input
              type="date"
              value={cycleStartDate}
              onChange={(e) => onCycleStartDateChange(e.target.value)}
              className="px-2 py-0.5 text-xs border border-orange-200 rounded bg-white/80 focus:outline-none focus:ring-1 focus:ring-orange-400"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePreviousDay}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Previous day"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <div className="flex items-center gap-1">
              <Calendar size={16} className="text-purple-600" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => onDateChange(e.target.value)}
                className="px-2 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500 text-xs"
              />
            </div>
            <button
              onClick={handleNextDay}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Next day"
            >
              <ChevronRight size={20} className="text-gray-600" />
            </button>
            <button
              onClick={handleToday}
              className="px-2 py-1 text-xs font-medium text-purple-600 hover:bg-purple-50 rounded transition-colors"
              title="Go to today"
            >
              Today
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-xs">
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 px-2 py-1 rounded-lg flex items-center gap-1 opacity-75">
              <span className="font-medium text-blue-800 text-xs">Week</span>
              <span className="w-8 px-1 py-0.5 text-center text-xs bg-white/80 rounded border border-blue-200 font-medium text-blue-800">
                {week}
              </span>
            </div>
            <div className="bg-gradient-to-r from-pink-100 to-blue-100 px-2 py-1 rounded-lg flex items-center gap-1 opacity-75">
              <span className="font-medium text-pink-800 text-xs">Day</span>
              <span className="w-8 px-1 py-0.5 text-center text-xs bg-white/80 rounded border border-pink-200 font-medium text-pink-800">
                {day}
              </span>
            </div>
          </div>

          <button
            onClick={onSaveData}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
              hasUnsavedChanges
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!hasUnsavedChanges}
            title={hasUnsavedChanges ? 'Save all data for this day' : 'No changes to save'}
          >
            <Save size={16} />
            Save All Data
          </button>
        </div>
      </div>
    </div>
  );
};