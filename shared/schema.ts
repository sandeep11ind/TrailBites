import { z } from "zod";

export type Meal = {
  name: string;
  prepTime: string;
  calories: number;
  difficulty: "Easy" | "Medium" | "Hard";
};

export type DayMeals = {
  day: number;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal;
};

export type ShoppingItem = {
  id: string;
  name: string;
  quantity: string;
  category: string;
};

export type MealPlan = {
  id: string;
  tripConfig: {
    days: number;
    people: number;
    activityLevel: string;
    dietary: string[];
  };
  meals: DayMeals[];
  shoppingList: ShoppingItem[];
};

export const tripConfigSchema = z.object({
  days: z.number().int().min(1).max(30),
  people: z.number().int().min(1).max(20),
  activityLevel: z.enum(["Light", "Moderate", "Strenuous"]),
  dietary: z.array(z.string()),
});

export type TripConfig = z.infer<typeof tripConfigSchema>;

export const mealSchema = z.object({
  name: z.string(),
  prepTime: z.string(),
  calories: z.number(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
});

export const insertMealPlanSchema = z.object({
  tripConfig: tripConfigSchema,
});

export type InsertMealPlan = z.infer<typeof insertMealPlanSchema>;
