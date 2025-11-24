import { type MealPlan, type InsertMealPlan } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createMealPlan(plan: InsertMealPlan): Promise<MealPlan>;
  getMealPlan(id: string): Promise<MealPlan | undefined>;
  getAllMealPlans(): Promise<MealPlan[]>;
}

export class MemStorage implements IStorage {
  private mealPlans: Map<string, MealPlan>;

  constructor() {
    this.mealPlans = new Map();
  }

  async createMealPlan(insertPlan: InsertMealPlan): Promise<MealPlan> {
    const id = randomUUID();
    const mealPlan: MealPlan = {
      id,
      tripConfig: insertPlan.tripConfig,
      meals: [],
      shoppingList: [],
    };
    this.mealPlans.set(id, mealPlan);
    return mealPlan;
  }

  async getMealPlan(id: string): Promise<MealPlan | undefined> {
    return this.mealPlans.get(id);
  }

  async getAllMealPlans(): Promise<MealPlan[]> {
    return Array.from(this.mealPlans.values());
  }

  updateMealPlan(id: string, mealPlan: MealPlan): void {
    this.mealPlans.set(id, mealPlan);
  }
}

export const storage = new MemStorage();
