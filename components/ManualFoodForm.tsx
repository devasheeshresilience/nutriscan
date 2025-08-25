
import React, { useState, useEffect } from 'react';
import { FoodItem, MealType, NutritionData } from '../types';
import { MEALS } from '../constants';

interface ManualFoodFormProps {
  initialData?: NutritionData | null;
  onAddFood: (item: Omit<FoodItem, 'id'>) => void;
  onCancel: () => void;
}

const ManualFoodForm: React.FC<ManualFoodFormProps> = ({ initialData, onAddFood, onCancel }) => {
  const [name, setName] = useState('');
  const [meal, setMeal] = useState<MealType>(MealType.Breakfast);
  const [calories, setCalories] = useState(initialData?.calories || 0);
  const [protein, setProtein] = useState(initialData?.protein || 0);
  const [carbs, setCarbs] = useState(initialData?.carbohydrates || 0);
  const [fat, setFat] = useState(initialData?.fat || 0);
  const [servingSize, setServingSize] = useState(initialData?.servingSize || '');

  useEffect(() => {
    if(initialData) {
        setCalories(initialData.calories);
        setProtein(initialData.protein);
        setCarbs(initialData.carbohydrates);
        setFat(initialData.fat);
        setServingSize(initialData.servingSize);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !servingSize.trim()) {
      alert("Please fill in the food name and serving size.");
      return;
    }
    onAddFood({ name, meal, calories, protein, carbs, fat, servingSize });
  };
  
  const FormInput: React.FC<{label: string, value: string | number, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, required?: boolean}> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <input {...props} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md space-y-4">
      {initialData && <p className="text-sm text-center text-indigo-600 bg-indigo-50 p-2 rounded-lg">Extracted from label. Please verify and add a name.</p>}

      <FormInput label="Food Name" value={name} onChange={(e) => setName(e.target.value)} required />
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Meal</label>
        <select value={meal} onChange={(e) => setMeal(e.target.value as MealType)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
          {MEALS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <FormInput label="Serving Size" value={servingSize} onChange={(e) => setServingSize(e.target.value)} required />
      <div className="grid grid-cols-2 gap-4">
        <FormInput label="Calories" type="number" value={calories} onChange={(e) => setCalories(parseFloat(e.target.value) || 0)} />
        <FormInput label="Protein (g)" type="number" value={protein} onChange={(e) => setProtein(parseFloat(e.target.value) || 0)} />
        <FormInput label="Carbs (g)" type="number" value={carbs} onChange={(e) => setCarbs(parseFloat(e.target.value) || 0)} />
        <FormInput label="Fat (g)" type="number" value={fat} onChange={(e) => setFat(parseFloat(e.target.value) || 0)} />
      </div>

      <div className="flex items-center justify-between pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
          Cancel
        </button>
        <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700">
          Add Food
        </button>
      </div>
    </form>
  );
};

export default ManualFoodForm;
