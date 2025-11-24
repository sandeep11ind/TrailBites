import { useState } from "react";
import { Header } from "@/components/Header";
import { TripConfigForm } from "@/components/TripConfigForm";
import { MealPlanCard } from "@/components/MealPlanCard";
import { ShoppingList } from "@/components/ShoppingList";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/outdoor_camping_cooking_hero_image.png";

export default function Home() {
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = (config: any) => {
    console.log("Generating meal plan with config:", config);
    setShowResults(true);
  };

  const handleRefresh = (day: number, mealType: string) => {
    console.log(`Refreshing ${mealType} for day ${day}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-primary focus:text-primary-foreground">
        Skip to main content
      </a>

      <Header />

      <section
        className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-gradient-to-b from-primary/10 to-background"
        aria-labelledby="hero-title"
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          role="img"
          aria-label="Scenic outdoor camping scene with cooking equipment and mountain vista"
        />
        <div className="relative z-10 container mx-auto px-4 py-16 text-center">
          <h2
            id="hero-title"
            className="font-display text-4xl font-bold text-white sm:text-5xl md:text-6xl"
          >
            Plan Perfect Outdoor Meals
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            AI-powered meal planning for your next adventure. Lightweight, nutritious, and
            tailored to your dietary needs.
          </p>
          <Button
            size="lg"
            className="mt-8 bg-white text-primary hover:bg-white/90"
            onClick={() => {
              document.getElementById("main-content")?.scrollIntoView({ behavior: "smooth" });
            }}
            data-testid="button-get-started"
          >
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <main id="main-content" className="container mx-auto px-4 py-12">
        {!showResults ? (
          <div className="mx-auto max-w-2xl">
            <TripConfigForm onGenerate={handleGenerate} />
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl font-bold">Your Meal Plan</h2>
                <Button
                  variant="outline"
                  onClick={() => setShowResults(false)}
                  data-testid="button-edit-trip"
                >
                  Edit Trip Details
                </Button>
              </div>

              <div className="space-y-4">
                <MealPlanCard
                  day={1}
                  breakfast={{
                    name: "Overnight Oats with Dried Berries",
                    prepTime: "5 min",
                    calories: 350,
                    difficulty: "Easy",
                  }}
                  lunch={{
                    name: "Trail Mix Wraps with Hummus",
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
                    name: "Energy Balls & Beef Jerky",
                    prepTime: "0 min",
                    calories: 200,
                    difficulty: "Easy",
                  }}
                  onRefresh={handleRefresh}
                />

                <MealPlanCard
                  day={2}
                  breakfast={{
                    name: "Instant Grits with Cheese",
                    prepTime: "8 min",
                    calories: 320,
                    difficulty: "Easy",
                  }}
                  lunch={{
                    name: "Tuna Salad on Crackers",
                    prepTime: "5 min",
                    calories: 400,
                    difficulty: "Easy",
                  }}
                  dinner={{
                    name: "Campfire Chili",
                    prepTime: "25 min",
                    calories: 550,
                    difficulty: "Medium",
                  }}
                  snacks={{
                    name: "Mixed Nuts & Dried Fruit",
                    prepTime: "0 min",
                    calories: 180,
                    difficulty: "Easy",
                  }}
                  onRefresh={handleRefresh}
                />

                <MealPlanCard
                  day={3}
                  breakfast={{
                    name: "Granola with Powdered Milk",
                    prepTime: "3 min",
                    calories: 380,
                    difficulty: "Easy",
                  }}
                  lunch={{
                    name: "Peanut Butter & Banana Wraps",
                    prepTime: "5 min",
                    calories: 420,
                    difficulty: "Easy",
                  }}
                  dinner={{
                    name: "Dehydrated Curry with Rice",
                    prepTime: "15 min",
                    calories: 580,
                    difficulty: "Easy",
                  }}
                  snacks={{
                    name: "Dark Chocolate & Trail Mix",
                    prepTime: "0 min",
                    calories: 220,
                    difficulty: "Easy",
                  }}
                  onRefresh={handleRefresh}
                />
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <ShoppingList
                  items={[
                    { id: "1", name: "Rolled Oats", quantity: "2 cups", category: "Grains" },
                    { id: "2", name: "Dried Berries", quantity: "1 cup", category: "Snacks" },
                    { id: "3", name: "Instant Grits", quantity: "1 box", category: "Grains" },
                    { id: "4", name: "Whole Wheat Tortillas", quantity: "1 pack", category: "Grains" },
                    { id: "5", name: "Hummus Powder", quantity: "4 oz", category: "Condiments" },
                    { id: "6", name: "Pasta", quantity: "1 lb", category: "Grains" },
                    { id: "7", name: "Dehydrated Vegetables", quantity: "2 cups", category: "Produce" },
                    { id: "8", name: "Canned Tuna", quantity: "4 cans", category: "Proteins" },
                    { id: "9", name: "Beef Jerky", quantity: "8 oz", category: "Proteins" },
                    { id: "10", name: "Cheese Powder", quantity: "6 oz", category: "Proteins" },
                    { id: "11", name: "Peanut Butter", quantity: "1 jar", category: "Condiments" },
                    { id: "12", name: "Olive Oil", quantity: "8 oz", category: "Condiments" },
                    { id: "13", name: "Trail Mix", quantity: "2 lbs", category: "Snacks" },
                    { id: "14", name: "Energy Balls", quantity: "12 pack", category: "Snacks" },
                    { id: "15", name: "Granola", quantity: "1 bag", category: "Grains" },
                    { id: "16", name: "Powdered Milk", quantity: "1 box", category: "Proteins" },
                    { id: "17", name: "Rice", quantity: "2 lbs", category: "Grains" },
                    { id: "18", name: "Curry Powder", quantity: "2 oz", category: "Condiments" },
                    { id: "19", name: "Dark Chocolate", quantity: "4 oz", category: "Snacks" },
                    { id: "20", name: "Crackers", quantity: "1 box", category: "Grains" },
                  ]}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Trail Chef. Built with accessibility in mind for all outdoor adventurers.</p>
        </div>
      </footer>
    </div>
  );
}
