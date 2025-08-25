
import React from 'react';
import { FoodItem, MealType } from '../types';
import { MEALS } from '../constants';
import { PlusIcon, TrashIcon } from './icons/Icons';

interface FoodLogProps {
  foodLog: FoodItem[];
  onRemove: (id: string) => void;
}

const FoodLog: React.FC<FoodLogProps> = ({ foodLog, onRemove }) => {
  const groupedByMeal = foodLog.reduce((acc, item) => {
    (acc[item.meal] = acc[item.meal] || []).push(item);
    return acc;
  }, {} as Record<MealType, FoodItem[]>);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Food Log</h2>
      {MEALS.map((meal) => {
        const items = groupedByMeal[meal] || [];
        return (
          <div key={meal} className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-800 border-b pb-2">{meal}</h3>
            {items.length > 0 ? (
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        {item.calories} kcal &bull; {item.servingSize}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                      aria-label={`Remove ${item.name}`}
                    >
                      <TrashIcon />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 italic">No food logged for {meal} yet.</p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FoodLog;
