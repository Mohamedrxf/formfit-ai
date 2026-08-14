import { Meal } from '@/types';

export const mockMeals: Meal[] = [
  {
    time: '07:30',
    type: 'Breakfast',
    name: 'Cinnamon protein oats',
    detail: 'Oats · whey · banana · almond butter',
    kcal: 612,
    protein: 41,
  },
  {
    time: '12:45',
    type: 'Lunch',
    name: 'Harissa chicken bowl',
    detail: 'Chicken thigh · couscous · greens · tahini',
    kcal: 784,
    protein: 54,
  },
  {
    time: '16:30',
    type: 'Snack',
    name: 'Skyr + berries',
    detail: 'Skyr · blueberries · cacao nibs',
    kcal: 248,
    protein: 24,
  },
  {
    time: '20:15',
    type: 'Dinner',
    name: 'Miso salmon noodles',
    detail: 'Salmon · soba · edamame · miso broth',
    kcal: 698,
    protein: 48,
  },
];
