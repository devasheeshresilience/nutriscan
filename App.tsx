
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { FoodItem, MealType } from './types';
import Dashboard from './components/Dashboard';
import FoodLog from './components/FoodLog';
import AddFoodScreen from './components/AddFoodScreen';
import BottomNav from './components/BottomNav';

type View = 'dashboard' | 'add';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [foodLog, setFoodLog] = useState<FoodItem[]>(() => {
    try {
      const savedLog = localStorage.getItem('foodLog');
      return savedLog ? JSON.parse(savedLog) : [];
    } catch (error) {
      console.error("Could not parse food log from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('foodLog', JSON.stringify(foodLog));
  }, [foodLog]);

  const addFoodItem = useCallback((item: Omit<FoodItem, 'id'>) => {
    setFoodLog(prevLog => [...prevLog, { ...item, id: new Date().toISOString() }]);
    setCurrentView('dashboard');
  }, []);

  const removeFoodItem = useCallback((id: string) => {
    setFoodLog(prevLog => prevLog.filter(item => item.id !== id));
  }, []);

  const dailyTotals = useMemo(() => {
    return foodLog.reduce(
      (totals, item) => {
        totals.calories += item.calories;
        totals.protein += item.protein;
        totals.carbs += item.carbs;
        totals.fat += item.fat;
        return totals;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [foodLog]);

  return (
    <div className="min-h-screen font-sans bg-gray-50 text-gray-800">
      <div className="container mx-auto max-w-lg p-4 pb-24">
        {currentView === 'dashboard' ? (
          <>
            <header className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Today's Nutrition</h1>
              <p className="text-gray-500">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </header>
            <Dashboard totals={dailyTotals} />
            <FoodLog foodLog={foodLog} onRemove={removeFoodItem} />
          </>
        ) : (
          <AddFoodScreen onAddFood={addFoodItem} onCancel={() => setCurrentView('dashboard')} />
        )}
      </div>
      <BottomNav currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;
