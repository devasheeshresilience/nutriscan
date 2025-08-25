
import React from 'react';
import { Nutrients } from '../types';
import { DAILY_GOALS } from '../constants';

interface DashboardProps {
  totals: Nutrients;
}

const ProgressBar: React.FC<{ value: number; max: number; label: string; color: string }> = ({ value, max, label, color }) => {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm text-gray-500">{Math.round(value)} / {max}g</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className={`${color} h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ totals }) => {
  const caloriesLeft = DAILY_GOALS.calories - totals.calories;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-semibold text-gray-500">Calories</h2>
          <p className="text-4xl font-bold text-gray-900">{Math.round(totals.calories)}</p>
          <p className="text-gray-500">Goal: {DAILY_GOALS.calories}</p>
        </div>
        <div className="text-right">
            <p className="text-lg font-semibold text-green-600">{Math.round(caloriesLeft)}</p>
            <p className="text-gray-500">Remaining</p>
        </div>
      </div>
      <div className="mt-6 space-y-4">
        <ProgressBar value={totals.protein} max={DAILY_GOALS.protein} label="Protein" color="bg-sky-500" />
        <ProgressBar value={totals.carbs} max={DAILY_GOALS.carbs} label="Carbs" color="bg-orange-500" />
        <ProgressBar value={totals.fat} max={DAILY_GOALS.fat} label="Fat" color="bg-yellow-400" />
      </div>
    </div>
  );
};

export default Dashboard;
