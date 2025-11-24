import { MealPlanCard } from "../MealPlanCard";

export default function MealPlanCardExample() {
  const handleRefresh = (day: number, mealType: string) => {
    console.log(`Refresh ${mealType} for day ${day}`);
  };

  return (
    <div className="p-6">
      <MealPlanCard
        day={1}
        breakfast={{
          name: "Overnight Oats with Dried Berries",
          prepTime: "5 min",
          calories: 350,
          difficulty: "Easy",
        }}
        lunch={{
          name: "Trail Mix Wraps",
          prepTime: "10 min",
          calories: 450,
          difficulty: "Easy",
        }}
        dinner={{
          name: "One-Pot Pasta Primavera",
          prepTime: "20 min",
          calories: 600,
          difficulty: "Medium",
        }}
        snacks={{
          name: "Energy Balls & Jerky",
          prepTime: "0 min",
          calories: 200,
          difficulty: "Easy",
        }}
        onRefresh={handleRefresh}
      />
    </div>
  );
}
