
export enum MealType {
  Breakfast = 'Breakfast',
  Lunch = 'Lunch',
  Dinner = 'Dinner',
  Snacks = 'Snacks',
}

export interface Nutrients {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodItem extends Nutrients {
  id: string;
  name: string;
  servingSize: string;
  meal: MealType;
}

export interface NutritionData {
  calories: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  servingSize: string;
}
