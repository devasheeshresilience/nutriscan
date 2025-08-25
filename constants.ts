
import { MealType, Nutrients } from './types';

export const MEALS: MealType[] = [
  MealType.Breakfast,
  MealType.Lunch,
  MealType.Dinner,
  MealType.Snacks,
];

export const DAILY_GOALS: Nutrients = {
  calories: 2000,
  protein: 150,
  carbs: 250,
  fat: 65,
};
