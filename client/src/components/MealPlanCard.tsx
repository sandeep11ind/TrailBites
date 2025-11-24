import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Clock, Flame } from "lucide-react";

type Meal = {
  name: string;
  prepTime: string;
  calories: number;
  difficulty: "Easy" | "Medium" | "Hard";
};

type MealPlanCardProps = {
  day: number;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal;
  onRefresh?: (day: number, mealType: string) => void;
};

export function MealPlanCard({ day, breakfast, lunch, dinner, snacks, onRefresh }: MealPlanCardProps) {
  const meals = [
    { type: "Breakfast", meal: breakfast },
    { type: "Lunch", meal: lunch },
    { type: "Dinner", meal: dinner },
    { type: "Snacks", meal: snacks },
  ];

  const difficultyColors = {
    Easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100",
    Hard: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100",
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-xl">Day {day}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {meals.map(({ type, meal }) => (
          <div
            key={type}
            className="space-y-2 rounded-md border p-4 hover-elevate"
            data-testid={`meal-${type.toLowerCase()}-day-${day}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <h4 className="font-semibold">{type}</h4>
                <p className="text-sm text-muted-foreground">{meal.name}</p>
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onRefresh?.(day, type)}
                aria-label={`Refresh ${type} for day ${day}`}
                data-testid={`button-refresh-${type.toLowerCase()}-day-${day}`}
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>{meal.prepTime}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Flame className="h-3 w-3" aria-hidden="true" />
                <span>{meal.calories} cal</span>
              </div>
              <Badge
                variant="outline"
                className={difficultyColors[meal.difficulty]}
                data-testid={`badge-difficulty-${type.toLowerCase()}-day-${day}`}
              >
                {meal.difficulty}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
