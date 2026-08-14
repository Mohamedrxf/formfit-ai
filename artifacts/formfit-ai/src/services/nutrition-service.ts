import { Meal, NutritionPlan } from '@/types';
import { mockMeals } from '@/services/mock/nutrition-data';

class NutritionService {
  async getMeals(): Promise<Meal[]> {
    // TODO: Replace with actual API call
    // return request<Meal[]>('/nutrition/meals');
    return mockMeals;
  }

  async getNutritionPlan(userId: string): Promise<NutritionPlan> {
    // TODO: Replace with actual API call
    // return request<NutritionPlan>(`/nutrition/plan/${userId}`);
    return {
      userId,
      meals: mockMeals,
      dailyCalories: 2342,
      dailyProtein: 167,
    };
  }
}

export const nutritionService = new NutritionService();
